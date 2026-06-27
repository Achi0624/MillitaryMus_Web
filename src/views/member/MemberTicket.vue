<template>
  <LayoutWeb :active="4" :showGoBack="true" pageTitle="票券">
    <div class="container-fluid">
      <!-- 票券狀態提示 -->
      <div class="alert alert-info text-center mb-4">
        <h5 class="mb-2">您的票券已經開立</h5>
        <p class="mb-0">請再次點擊上方票券圖示按鈕，顯示QR Code後掃描進入展區/戲劇表演廳</p>
      </div>

      <!-- 票券列表 -->
      <div class="row">
        <div class="col-12 col-md-6 mb-3" v-for="ticket in tickets" :key="ticket.id">
          <div class="card ticket-card" @click="showQRCode(ticket)">
            <div class="card-body">
              <h6 class="card-title">{{ ticket.title }}</h6>
              <p class="card-text text-muted">{{ ticket.description }}</p>
              <div class="d-flex justify-content-between align-items-center">
                <small class="text-muted">{{ ticket.date }}</small>
                <span class="badge bg-success">已開立</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- QR Code Modal -->
    <div v-if="showModal" class="modal-background" @click="closeModal">
      <div class="modal-content" @click.stop>
        <div class="modal-header">
          <h5 class="modal-title">{{ selectedTicket?.title }}</h5>
          <button type="button" class="btn-close" @click="closeModal"></button>
        </div>
        <div class="modal-body text-center">
          <div class="qr-code-container">
            <div class="qr-code-frame">
              <div class="qr-code" v-html="qrCodeHtml"></div>
            </div>
          </div>
          <p class="mt-3">請將QR Code對準掃描器入場</p>
        </div>
      </div>
    </div>
  </LayoutWeb>
</template>

<script setup>
import { ref, computed } from 'vue';
import LayoutWeb from '@/components/LayoutWeb.vue';

const showModal = ref(false);
const selectedTicket = ref(null);

// 模擬票券資料
const tickets = ref([
  {
    id: 1,
    title: '國家軍事博物館入場券',
    description: '一般參觀票券',
    date: '2025-01-15',
    qrData: 'TICKET-001-2025011501'
  },
  {
    id: 2,
    title: '特展參觀券',
    description: '特殊展覽參觀票券',
    date: '2025-01-20',
    qrData: 'TICKET-002-2025012001'
  }
]);

// 生成簡單的QR Code HTML (你可以用 qrcode.vue 套件替代)
const qrCodeHtml = computed(() => {
  if (!selectedTicket.value) return '';
  // 這裡只是示意，實際應該用真正的QR Code生成套件
  return `<div class="qr-placeholder">
    <div class="qr-squares">
      <div class="qr-row">
        <div class="qr-square filled"></div>
        <div class="qr-square"></div>
        <div class="qr-square filled"></div>
        <div class="qr-square filled"></div>
        <div class="qr-square"></div>
      </div>
      <div class="qr-row">
        <div class="qr-square"></div>
        <div class="qr-square filled"></div>
        <div class="qr-square"></div>
        <div class="qr-square filled"></div>
        <div class="qr-square filled"></div>
      </div>
      <div class="qr-row">
        <div class="qr-square filled"></div>
        <div class="qr-square filled"></div>
        <div class="qr-square filled"></div>
        <div class="qr-square"></div>
        <div class="qr-square filled"></div>
      </div>
    </div>
    <p class="qr-data">${selectedTicket.value.qrData}</p>
  </div>`;
});

const showQRCode = (ticket) => {
  selectedTicket.value = ticket;
  showModal.value = true;
};

const closeModal = () => {
  showModal.value = false;
  selectedTicket.value = null;
};
</script>

<style scoped>
.ticket-card {
  cursor: pointer;
  transition: transform 0.2s;
}

.ticket-card:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 8px rgba(0,0,0,0.1);
}

.modal-background {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0,0,0,0.5);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1050;
}

.modal-content {
  background: white;
  border-radius: 8px;
  width: 90%;
  max-width: 400px;
  max-height: 90vh;
  overflow: auto;
}

.modal-header {
  padding: 1rem;
  border-bottom: 1px solid #dee2e6;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.modal-body {
  padding: 2rem 1rem;
}

.qr-code-container {
  display: flex;
  justify-content: center;
}

.qr-code-frame {
  width: 200px;
  height: 200px;
  border: 2px solid #000;
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: white;
}

.qr-code {
  width: 180px;
  height: 180px;
}

/* 簡單的QR Code樣式 (示意用) */
.qr-placeholder {
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
}

.qr-squares {
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.qr-row {
  display: flex;
  gap: 2px;
}

.qr-square {
  width: 8px;
  height: 8px;
  background: white;
  border: 1px solid #ddd;
}

.qr-square.filled {
  background: black;
}

.qr-data {
  font-size: 0.7rem;
  margin-top: 0.5rem;
  color: #666;
}

.btn-close {
  background: none;
  border: none;
  font-size: 1.2rem;
  cursor: pointer;
}
</style>