<template>
    <LayoutWeb :active="4" pageTitle="訊息列表" :showGoBack="true">
        <div class="container-fluid px-3">
            <!-- Notification List -->
            <div class="notification-list">
                <!-- Display Sample Notifications + API Notifications -->
                <div v-for="(notification, index) in displayNotifications" :key="'notification-' + index" 
                     class="notification-item mb-3" 
                     @click="markAsRead(notification)">
                    <div class="notification-date">
                        {{ formatDate(notification.createDate) }}
                    </div>
                    <div class="notification-content" :class="{ 'notification-read': notification.isRead }">
                        <div class="d-flex align-items-start">
                            <div v-if="!notification.isRead" class="notification-dot me-2"></div>
                            <div class="notification-text">
                                {{ notification.title }}
                            </div>
                        </div>
                    </div>
                </div>
                
                <!-- Empty State -->
                <div v-if="displayNotifications.length === 0" class="text-center py-5">
                    <p class="text-muted">目前沒有訊息</p>
                </div>
            </div>
        </div>
    </LayoutWeb>
</template>

<script setup>
import { ref, onMounted, inject, computed } from 'vue';

//const showErrorMessage = inject('showErrorMessage');
// const axios = inject('axios');
const shared = inject('shared');
// const token = inject('token');
// const isNetworkError = inject('isNetworkError');

//取得會員資料
const userInfo = ref({
    userId: "",
    memberType: "",
    sex: "",
    militaryNumber: "",
    userName: "",
    birthday: "",
    idNumber: "",
    email: "",
    phoneNumber: "",
    telephone: "",
    defaultUserAddress: "",
    availableMilitaryPoints: ""
});

const form = ref({
    userId: null
});

const userId = ref(null);
const eventList = ref([]);
const memberList = ref([]);
const orderList = ref([]);

const eventReadCount = ref(0);
const memberReadCount = ref(0);
const orderReadCount = ref(0);

// Sample notifications for display purpose
const sampleNotifications = ref([
    {
        id: 'sample-1',
        title: '請填寫基本資料後免費門票一張',
        createDate: '2025-08-25',
        isRead: false,
        type: 1,
        isSample: true
    },
    {
        id: 'sample-2', 
        title: '節能減碳ESG，以APP購票可享8折優惠',
        createDate: '2025-08-25',
        isRead: false,
        type: 1,
        isSample: true
    },
    {
        id: 'sample-3',
        title: '歡慶軍博開幕，獨家優惠搶先看',
        createDate: '2025-08-20',
        isRead: false,
        type: 1,
        isSample: true
    }
]);

// Computed property to combine sample notifications with API notifications
const allNotifications = computed(() => {
    const combined = [
        ...eventList.value,
        ...memberList.value,
        ...orderList.value
    ];
    
    // Sort by date (newest first)
    return combined.sort((a, b) => new Date(b.createDate) - new Date(a.createDate));
});

// Display notifications: always show sample notifications + API notifications
const displayNotifications = computed(() => {
    const combined = [
        ...sampleNotifications.value,
        ...allNotifications.value
    ];
    
    // Sort by date (newest first)
    return combined.sort((a, b) => new Date(b.createDate) - new Date(a.createDate));
});

const getInfo = () => {
    userInfo.value = shared.userInfo;
    userId.value = userInfo.value.userId;
    let f = form.value;
    f.userId = userId.value;
    //getNotificationList();
}

const formatDate = (dateString) => {
    if (!dateString) return '';
    
    const date = new Date(dateString);
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    
    return `${year}.${month}.${day}`;
}

const markAsRead = (notification) => {
    if (!notification.isRead) {
        // Mark notification as read
        notification.isRead = true;
        
        // Check if all sample notifications are now read
        const allSampleNotificationsRead = sampleNotifications.value.every(n => n.isRead);
        const allApiNotificationsRead = allNotifications.value.every(n => n.isRead);
        
        // If all notifications (both sample and API) are read, update localStorage
        if (allSampleNotificationsRead && (allNotifications.value.length === 0 || allApiNotificationsRead)) {
            localStorage.setItem('allNotificationsRead', 'true');
            console.log('All notifications have been read - updating localStorage');
            
            // 觸發自定義事件通知其他組件
            window.dispatchEvent(new CustomEvent('notificationStatusChanged'));
        }
        
        // Update read counts (only for real notifications, not samples)
        if (!notification.isSample) {
            if (notification.type == 1) {
                eventReadCount.value = Math.max(0, eventReadCount.value - 1);
            } else if (notification.type == 2) {
                memberReadCount.value = Math.max(0, memberReadCount.value - 1);
            } else if (notification.type == 3) {
                orderReadCount.value = Math.max(0, orderReadCount.value - 1);
            }
            
            // Only send API call for real notifications
            //markNotificationAsRead(notification.id || notification.notificationId);
        }
    }
}

// const markNotificationAsRead = (notificationId) => {
//     // API call to mark notification as read on server
//     axios.post('/api/public/member/markNotificationAsRead', {
//         apiToken: token,
//         notificationId: notificationId
//     }).then(res => {
//         if (!res.data.success) {
//             console.error('Failed to mark notification as read:', res.data.message);
//         }
//     }).catch(error => {
//         if (!isNetworkError(error)) {
//             console.error('Error marking notification as read:', error);
//         }
//     });
// }

// Reset all notifications to unread (for testing)
const resetAllNotifications = () => {
    sampleNotifications.value.forEach(notification => {
        notification.isRead = false;
    });
    localStorage.removeItem('allNotificationsRead');
    console.log('All notifications reset to unread state');
    
    // 觸發自定義事件通知其他組件
    window.dispatchEvent(new CustomEvent('notificationStatusChanged'));
};

onMounted(() => {
    window.localStorage.removeItem('anchorProductId');
    getInfo();
    window.currentLoginInfo = shared.loginInfo;
    
    // Check if all notifications have been marked as read
    const allNotificationsRead = localStorage.getItem('allNotificationsRead');
    if (allNotificationsRead === 'true') {
        // Mark all sample notifications as read
        sampleNotifications.value.forEach(notification => {
            notification.isRead = true;
        });
    }
    
    // Provide testing method
    window.resetAllNotifications = resetAllNotifications;
});
</script>

<style scoped>
.notification-list {
    padding-top: 1rem;
    max-height: calc(100vh - 200px);
    overflow-y: auto;
}

.notification-item {
    cursor: pointer;
    transition: background-color 0.2s ease;
    padding: 0.5rem 0;
    border-bottom: 1px solid #f0f0f0;
}

.notification-item:hover {
    background-color: #f8f9fa;
}

.notification-date {
    font-size: 0.875rem;
    color: #B8860B;
    font-weight: 500;
    margin-bottom: 0.25rem;
}

.notification-content {
    color: #333;
    font-weight: 500;
    line-height: 1.4;
}

.notification-text {
    flex: 1;
}

.notification-read {
    color: #C3C3C3 !important;
}

.notification-read .notification-date {
    color: #C3C3C3 !important;
}

.notification-dot {
    width: 8px;
    height: 8px;
    background-color: #ff5d2b;
    border-radius: 50%;
    margin-top: 0.25rem;
    flex-shrink: 0;
}

/* Empty state styling */
.text-center.py-5 {
    margin-top: 2rem;
}

/* Custom scrollbar for notification list */
.notification-list::-webkit-scrollbar {
    width: 4px;
}

.notification-list::-webkit-scrollbar-track {
    background: #f1f1f1;
    border-radius: 2px;
}

.notification-list::-webkit-scrollbar-thumb {
    background: #c1c1c1;
    border-radius: 2px;
}

.notification-list::-webkit-scrollbar-thumb:hover {
    background: #a8a8a8;
}
</style>