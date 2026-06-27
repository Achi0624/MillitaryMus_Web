<template>
  <div class="achievement-container">
    <!-- Close button -->
    <div class="close-button" @click="closeAchievement">
      <span class="close-icon">&times;</span>
    </div>
    
    <!-- Background SVG -->
    <div class="achievement-background">
      <img src="@/assets/img/achievementBadgeBackground.svg" alt="achievement background" class="background-svg" />
    </div>
    
    <!-- Content area for future Chinese text and badge icon -->
    <div class="achievement-content">
      <!-- 恭喜您獲得忠勤勳章 text -->
      <div class="congratulations-text">
        恭喜您獲得忠勤勳章
      </div>
      
      <!-- Subtitle text -->
      <div class="subtitle-text">
        仍有5枚勳章等待您尋找！加油！
      </div>
      
      <!-- Badge icon placeholder -->
      <div class="badge-container">
        <!-- Badge icon will be added here -->
         <img src="@/assets/img/achievementBadgeRoyalty.svg" alt="badgeRoyalty"/>
      </div>
    </div>
    
    <!-- Confirm button -->
    <div class="confirm-button-container">
      <button class="confirm-button" @click="$router.push({ name: 'achievementBadgeCollection' })" role="button">確定</button>
    </div>
    
    <!-- Footer -->
    <div class="footer">
      <div class="footer-item" @click="$router.push({ name: 'main' })">
        <img src="@/assets/img/icon/home-icon-white.svg" alt="首頁" />
        <!-- <span>首頁</span> -->
      </div>
      <div class="footer-item" @click="$router.push({ name: '' })">
        <img src="@/assets/img/icon/visitor-count-white.svg" alt="展廳人流" />
        <!-- <span>團體人數</span> -->
      </div>
      <div class="footer-item" @click="$router.push({ name: '' })">
        <img src="@/assets/img/icon/exhibition-surrounds-white.svg" alt="軍博環境" />
      </div>
      <div class="footer-item" @click="$router.push({ name: 'memberService' })">
        <img src="@/assets/img/icon/member-service-white.svg" alt="會員服務" />
        <!-- <span>會員專區</span> -->
      </div>
    </div>
  </div>
</template>

<script>
import { inject } from 'vue';

export default {
  name: 'AchievementBadgeReceived',
  setup() {
    const router = inject('router');
    
    const closeAchievement = () => {
      // Navigate back to the previous page or main page
      router.push({ name: 'main' });
    };

    return {
      closeAchievement
    };
  },
  mounted() {
    // Prevent scrolling on the body when this component is mounted
    document.body.style.overflow = 'hidden';
  },
  beforeUnmount() {
    // Restore scrolling when component is unmounted
    document.body.style.overflow = 'auto';
  }
}
</script>

<style scoped>
.achievement-container {
  display: flex;
  flex-direction: column;
  height: 100vh;
  height: 100dvh; /* Dynamic viewport height for better mobile support */
  width: 100vw;
  position: fixed;
  top: 0;
  left: 0;
  overflow: hidden;
  z-index: 9999;
}

.close-button {
  position: absolute;
  top: 20px;
  right: 20px;
  z-index: 10;
  width: 40px;
  height: 40px;
  background-color: rgba(0, 0, 0, 0.5);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: background-color 0.3s ease, transform 0.2s ease;
}

.close-button:hover {
  background-color: rgba(0, 0, 0, 0.7);
  transform: scale(1.1);
}

.close-icon {
  color: white;
  font-size: 24px;
  font-weight: bold;
  line-height: 1;
  user-select: none;
}

.achievement-background {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  z-index: 1;
}

.background-svg {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center;
}

.achievement-content {
  flex: 1;
  position: relative;
  z-index: 2;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: flex-start;
  padding: 20px;
  padding-top: 80px;
  text-align: center;
}

.congratulations-text {
  background-color: #FF5555;
  color: white;
  font-size: 18px;
  font-weight: bold;
  padding: 12px 24px;
  border-radius: 8px;
  margin-bottom: 20px;
  font-family: 'Noto Sans CJK', 'Microsoft JhengHei', sans-serif;
}

.subtitle-text {
  color: #333;
  font-size: 16px;
  font-weight: 500;
  margin-bottom: 60px;
  font-family: 'Noto Sans CJK', 'Microsoft JhengHei', sans-serif;
}

.badge-container {
  width: 120px;
  /* height: 120px; */
  /* background: linear-gradient(135deg, #FFD700, #FFA500); */
  /* border-radius: 50%; */
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 32px;
  margin-top: 80px;
  /* box-shadow: 0 8px 24px rgba(0, 0, 0, 0.2); */
  position: relative;
  background: transparent;
  border: none;
  box-shadow: none;
}

/* .badge-container::before {
  content: "🏆";
  font-size: 60px;
} */

.confirm-button-container {
  position: relative;
  z-index: 2;
  padding: 20px;
  display: flex;
  justify-content: center;
  margin-bottom: 80px;
}

.confirm-button {
  background-color: #B8A082;
  color: white;
  border: none;
  border-radius: 25px;
  padding: 12px 40px;
  font-size: 16px;
  font-weight: bold;
  cursor: pointer;
  transition: background-color 0.3s ease;
  font-family: 'Noto Sans CJK', 'Microsoft JhengHei', sans-serif;
}

.confirm-button:hover {
  background-color: #A08F73;
}

.footer {
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  background-color: white;
  display: flex;
  justify-content: space-around;
  align-items: center;
  padding: 10px 0;
  border-top: 1px solid #e0e0e0;
  z-index: 3;
}

.footer-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  font-size: 12px;
  color: #666;
  cursor: pointer;
  transition: color 0.2s ease;
}

.footer-item:hover {
  color: #B8A082;
}

.footer-item i {
  font-size: 20px;
  margin-bottom: 4px;
}

/* Icon placeholders - replace with actual icons */
.icon-home::before { content: "🏠"; }
.icon-group::before { content: "👥"; }
.icon-building::before { content: "🏛️"; }
.icon-user::before { content: "👤"; }

/* Responsive adjustments */
@media (max-width: 480px) {
  /* .achievement-content {
    padding-top: 60px;
  } */
  
  .close-button {
    top: 15px;
    right: 15px;
    width: 36px;
    height: 36px;
  }
  
  .close-icon {
    font-size: 20px;
  }
  
  .congratulations-text {
    font-size: 16px;
    padding: 10px 20px;
    margin-bottom: 16px;
  }
  
  .subtitle-text {
    font-size: 14px;
    margin-bottom: 50px;
  }
  
  .badge-container {
    width: 100px;
    background: transparent;
    border: none;
    box-shadow: none;
    border-radius: 0;
    /* height: 100px;
    margin-top: 60px; */
  }
  
  .badge-container::before {
    font-size: 48px;
  }
  
  .confirm-button {
    font-size: 30px;
    padding: 10px 32px;
  }
}
</style>