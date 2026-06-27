# MemberNotification.vue API Integration Guide

Comprehensive patterns for implementing API calls in `MemberNotification.vue` using:

```js
const rep = await axios.post('URL', payload)
```

All examples assume Vue 3 `<script setup>` style (but easily adaptable) and **do not modify existing project files**—they are reference templates.

---
## Table of Contents
1. Quick Start (Minimal Fetch)
2. State Structure Recommendation
3. Load List (Basic)
4. Pagination / Infinite Scroll
5. Mark Single Notification Read
6. Bulk Mark Read (Sequential vs Parallel)
7. Refresh / Reset Flow
8. Promise Style (Non‑`async/await` Chain)
9. Cancellable Requests (AbortController)
10. Simple Retry Strategy
11. Unified Error Handling Helper
12. Template Wiring Patterns
13. When to Use `async/await` vs `.then()`
14. Composable Pattern (`useNotificationApi`)
15. Testing / Validation Checklist
16. Optional Enhancements / Next Steps

> 中文使用者可直接參考英文註解—多數段落語意直觀；需要再補中文版本可加開議題。

---
## 1. Quick Start (Minimal Fetch)
```js
import { ref, onMounted, inject } from 'vue'
import axios from 'axios'

const loading = ref(false)
const notifications = ref([])
const showErrorMessage = inject('showErrorMessage')
const token = inject('token') // 如果此頁允許未登入，可移除

const loadNotifications = async () => {
  loading.value = true
  try {
    const rep = await axios.post('/api/public/member/notification/list', {
      apiToken: token,
      page: 1,
      size: 20
    })
    if (rep.data.success) {
      notifications.value = rep.data.list
    } else {
      showErrorMessage(rep.data.message || '取得通知失敗')
    }
  } catch (err) {
    showErrorMessage('系統忙線，請稍後再試')
    console.error('loadNotifications error:', err)
  } finally {
    loading.value = false
  }
}

onMounted(loadNotifications)
```

---
## 2. Recommended Reactive State
| Field | Type | Purpose |
|-------|------|---------|
| `notifications` | `Array` | Notification records |
| `loading` | `Boolean` | Initial / generic load state |
| `appending` | `Boolean` | Paging append in progress |
| `page` | `Number` | Current page index (1‑based) |
| `pageSize` | `Number` | Page size constant |
| `hasMore` | `Boolean` | More pages available flag |
| `isAllRead` | `Computed` | All notifications read |
| `errorMessage` | `String|null` | Last surfaced error |

Computed example:
```js
import { computed } from 'vue'
const isAllRead = computed(() => notifications.value.length > 0 && notifications.value.every(n => n.read))
```

---
## 3. Basic Load (Idempotent)
```js
const load = async () => {
  if (loading.value) return
  loading.value = true
  try {
    const rep = await axios.post('/api/public/member/notification/list', { apiToken: token, page: 1, size: pageSize })
    if (rep.data.success) notifications.value = rep.data.list || []
  } finally { loading.value = false }
}
```

---
## 4. Pagination / Infinite Scroll
```js
const page = ref(1)
const pageSize = 20
const hasMore = ref(true)
const appending = ref(false)

const appendPage = async () => {
  if (appending.value || !hasMore.value) return
  appending.value = true
  try {
    const rep = await axios.post('/api/public/member/notification/list', { apiToken: token, page: page.value, size: pageSize })
    if (rep.data.success) {
      const rows = rep.data.list || []
      notifications.value.push(...rows)
      if (rows.length < pageSize) hasMore.value = false
      else page.value += 1
    }
  } finally { appending.value = false }
}
```

---
## 5. Mark Single Notification as Read
```js
const markAsRead = async (row) => {
  if (row.read) return
  try {
    const rep = await axios.post('/api/public/member/notification/read', { apiToken: token, notificationId: row.id })
    if (rep.data.success) row.read = true
  } catch (e) { console.warn('markAsRead failed', e) }
}
```

---
## 6. Bulk Mark Read
### Sequential (Controlled / Can Break Early)
```js
const markAllSequential = async () => {
  for (const n of notifications.value) {
    if (!n.read) {
      try {
        const rep = await axios.post('/api/public/member/notification/read', { apiToken: token, notificationId: n.id })
        if (rep.data.success) n.read = true
      } catch (e) { console.log('skip failed id', n.id) }
    }
  }
}
```
### Parallel (Faster / Higher Burst)
```js
const markAllParallel = async () => {
  const targets = notifications.value.filter(n => !n.read).map(n => n.id)
  const results = await Promise.all(targets.map(id =>
    axios.post('/api/public/member/notification/read', { apiToken: token, notificationId: id })
      .then(r => ({ id, ok: r.data.success }))
      .catch(err => ({ id, ok: false, err }))
  ))
  results.forEach(r => { if (r.ok) { const n = notifications.value.find(x => x.id === r.id); if (n) n.read = true } })
}
```

---
## 7. Refresh (Soft Reset)
```js
const refresh = async () => {
  page.value = 1
  hasMore.value = true
  notifications.value = []
  await appendPage()
}
```

---
## 8. Promise Chain Style Alternative
```js
const loadWithPromise = () =>
  axios.post('/api/public/member/notification/list', { apiToken: token, page: 1, size: 20 })
    .then(rep => {
      if (rep.data.success) notifications.value = rep.data.list
    })
    .catch(err => console.error('loadWithPromise error', err))
```

---
## 9. Cancellable Requests (AbortController)
```js
let controller = null
const loadCancelable = async () => {
  if (controller) controller.abort()
  controller = new AbortController()
  try {
    const rep = await axios.post('/api/public/member/notification/list', { apiToken: token, page: 1, size: 20 }, { signal: controller.signal })
    if (rep.data.success) notifications.value = rep.data.list
  } catch (e) {
    if (e.name !== 'CanceledError') console.error('loadCancelable failed', e)
  } finally { controller = null }
}
```

---
## 10. Simple Retry (Transient Resilience)
```js
const postWithRetry = async (url, data, retry = 2, delayMs = 400) => {
  for (let i = 0; i <= retry; i++) {
    try { return await axios.post(url, data) }
    catch (e) { if (i === retry) throw e; await new Promise(r => setTimeout(r, delayMs)) }
  }
}
```

---
## 11. Unified Error Handling Helper
```js
const handleApiError = (err, fallback = '系統忙線，請稍後再試') => {
  if (err.response) console.warn('API response error', err.response)
  console.error(err)
  showErrorMessage(err.response?.data?.message || fallback)
}
```

---
## 12. Template Binding Patterns (Illustrative)
```html
<div v-if="loading" class="text-center py-3">
  <span class="spinner-border spinner-border-sm"></span> 載入中…
</div>
<ul v-else>
  <li v-for="n in notifications" :key="n.id" @click="markAsRead(n)">
    <span v-if="!n.read" class="badge bg-danger me-1">NEW</span>{{ n.title }}
  </li>
</ul>
<button v-if="hasMore && !appending" @click="appendPage">載入更多</button>
<button v-else-if="appending" disabled>載入中…</button>
```

---
## 13. Choosing `async/await` vs `.then()`
| Scenario | Prefer |
|----------|-------|
| Linear business logic | `async/await` |
| Batch parallel fan‑out | `Promise.all` + `async/await` |
| Stream / transform chains | `.then()` |
| Composition / Higher‑order wrappers | Promises |

---
## 14. Composable Pattern (`useNotificationApi`)
```js
export const useNotificationApi = () => {
  const list = ref([])
  const loading = ref(false)
  const hasMore = ref(true)
  const page = ref(1)
  const size = 20

  const fetchPage = async () => {
    if (loading.value || !hasMore.value) return
    loading.value = true
    try {
      const rep = await axios.post('/api/public/member/notification/list', { apiToken: token, page: page.value, size })
      if (rep.data.success) {
        const rows = rep.data.list || []
        list.value.push(...rows)
        if (rows.length < size) hasMore.value = false
        else page.value += 1
      }
    } finally { loading.value = false }
  }

  const reset = () => { list.value = []; page.value = 1; hasMore.value = true }

  return { list, loading, hasMore, fetchPage, reset }
}
```

---
## 15. Testing / Validation Checklist
| Case | Verify |
|------|--------|
| Initial load | Spinner appears, list populates |
| Network error | Graceful message + no crash |
| Empty list | UI shows empty state (add design) |
| Pagination end | `hasMore = false` when short page returned |
| Mark single read | Visual style updates immediately |
| Bulk mark | All items become read even if some fail (log) |
| Cancel request | No stray console errors |
| Retry logic | Temporary failure recovers |

---
## 16. Optional Enhancements / Next Steps
| Feature | Benefit | Hint |
|---------|---------|------|
| WebSocket / SSE push | Real-time notifications | Fallback to polling every X sec |
| Unread counter badge | Faster user feedback | `computed` over list or server count |
| Optimistic UI on mark read | Snappy feel | Revert if API fails |
| Local cache (sessionStorage) | Faster revisit | Serialize list + timestamp |
| Accessibility focus mgmt | Better UX | Move focus to first new item after load |

---
## Quick Copy Reference Block
```js
const rep = await axios.post('/api/public/member/notification/list', { apiToken: token, page: 1, size: 20 })
if (rep.data.success) { /* use rep.data.list */ }
```

---
### Notes
1. If page is **public** (no login), remove `apiToken` entirely.
2. Consolidate repetitive error UX via a small `handleApiError` helper.
3. For very large lists, consider cursor pagination instead of page/size.

---
_End of Guide_
