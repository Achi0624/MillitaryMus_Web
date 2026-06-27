<template>
  <LayoutWeb :active="4" :showGoBack="false" >
    <div class="container">
      <div class="member-service-content">
        <!-- 會員服務標題區域 -->
        <div class="service-title">
          <img :src="verticalLineSvg" alt="會員服務垂直分隔線" class="vertical-line" />
          <h2 class="service-name">會員服務</h2>
        </div>
        
        <!-- 標籤頁 -->
        <div class="nav-tabs mb-4">
          <button 
            class="nav-tab" 
            :class="{ active: activeTab === 'memberInfo' }"
            @click="activeTab = 'memberInfo'"
          >
            會員資料
          </button>
          <button 
            class="nav-tab" 
            :class="{ active: activeTab === 'collections' }"
            @click="activeTab = 'collections'"
          >
            收藏展品
          </button>
        </div>

        <!-- 會員資料表單 -->
        <div v-if="activeTab === 'memberInfo'" class="member-form">
          <form>
            <!-- 手機號碼 -->
            <div class="form-group">
              <label class="required">手機號碼</label>
              <div class="phone-input-group">
                <span class="country-code">+886</span>
                <input 
                  type="tel" 
                  v-model="form.phoneNumber"
                  placeholder="0955***113"
                  class="form-control phone-input"
                  required
                />
              </div>
            </div>

            <!-- 電子信箱 -->
            <div class="form-group">
              <label class="required">電子信箱</label>
              <input 
                type="email" 
                v-model="form.email"
                placeholder="abcxxx@gmail.com"
                class="form-control"
                required
              />
            </div>

            <!-- 身份證字號 -->
            <div class="form-group">
              <label>身份證字號</label>
              <input 
                type="text" 
                v-model="form.idNumber"
                placeholder="請輸入您的證號"
                class="form-control"
              />
            </div>

            <!-- 暱稱 -->
            <div class="form-group">
              <label>暱稱</label>
              <input 
                type="text" 
                v-model="form.nickname"
                placeholder="小張"
                class="form-control"
              />
            </div>

            <!-- 性別 -->
            <div class="form-group">
              <label>性別</label>
              <select v-model="form.gender" class="form-control">
                <option value="">請選擇性別</option>
                <option value="male">男性</option>
                <option value="female">女性</option>
                <option value="other">其他</option>
              </select>
            </div>

            <!-- 居住區域 -->
            <div class="form-group">
              <label>居住區域</label>
              <div class="location-group">
                <select v-model="form.city" class="form-control location-select" @change="onCityChange">
                  <option value="">請選擇縣市</option>
                  <option v-for="city in cities" :key="city.value" :value="city.value">
                    {{ city.label }}
                  </option>
                </select>
                <select v-model="form.district" class="form-control location-select">
                  <option value="">請選擇鄉鎮市區</option>
                  <option v-for="district in availableDistricts" :key="district.value" :value="district.value">
                    {{ district.label }}
                  </option>
                </select>
              </div>
            </div>

            <!-- 年齡層 -->
            <div class="form-group">
              <label>年齡層</label>
              <select v-model="form.ageGroup" class="form-control">
                <option value="">請選擇年齡層</option>
                <option value="under-18">18歲以下</option>
                <option value="18-25">18-25歲</option>
                <option value="26-35">26-35歲</option>
                <option value="36-45">36-45歲</option>
                <option value="46-55">46-55歲</option>
                <option value="56-65">56-65歲</option>
                <option value="over-65">65歲以上</option>
              </select>
            </div>

            <!-- 役別 -->
            <div class="form-group">
              <label>役別</label>
              <select v-model="form.militaryService" class="form-control">
                <option value="">請選擇役別</option>
                <option value="army">陸軍</option>
                <option value="navy">海軍</option>
                <option value="air-force">空軍</option>
                <option value="marine">海軍陸戰隊</option>
                <option value="military-police">憲兵</option>
                <option value="alternative">替代役</option>
                <option value="exempt">免役</option>
                <option value="other">其他</option>
              </select>
            </div>

            <!-- 提交按鈕 -->
            <div class="form-actions">
              <img 
                :src="logoutButtonSvg" 
                class="btn logout-button" 
                @click="handleLogout"
                alt="登出"
              />
              <!-- <button type="submit" class="btn confirm-button-wrapper" style="border: none; background: none; padding: 0;"> -->
                <img 
                  :src="confirmButtonSvg" 
                  class="btn confirm-button" 
                  @click="handleSubmit"
                  alt="儲存變更"
                />
              <!-- </button> -->
            </div>
          </form>
        </div>

        <!-- 收藏展品 -->
        <div v-if="activeTab === 'collections'" class="collections-content">
          <p>收藏展品內容區域</p>
        </div>
      </div>
    </div>
  </LayoutWeb>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import logoutButtonSvg from '@/assets/img/memberServiceLogoutButton.svg'
import confirmButtonSvg from '@/assets/img/memberServiceConfirmButton.svg'
import verticalLineSvg from '@/assets/img/memberServiceVerticalLine.svg'

// 使用 Vue Router
const router = useRouter()

// 響應式資料
const activeTab = ref('memberInfo')

const form = ref({
  phoneNumber: '',
  email: '',
  idNumber: '',
  nickname: '',
  gender: '',
  city: '',
  district: '',
  ageGroup: '',
  militaryService: ''
})

const cities = ref([
  { value: 'taipei', label: '台北市' },
  { value: 'new-taipei', label: '新北市' },
  { value: 'taoyuan', label: '桃園市' },
  { value: 'taichung', label: '台中市' },
  { value: 'tainan', label: '台南市' },
  { value: 'kaohsiung', label: '高雄市' },
  { value: 'keelung', label: '基隆市' },
  { value: 'hsinchu-city', label: '新竹市' },
  { value: 'chiayi-city', label: '嘉義市' },
  { value: 'hsinchu', label: '新竹縣' },
  { value: 'miaoli', label: '苗栗縣' },
  { value: 'changhua', label: '彰化縣' },
  { value: 'nantou', label: '南投縣' },
  { value: 'yunlin', label: '雲林縣' },
  { value: 'chiayi', label: '嘉義縣' },
  { value: 'pingtung', label: '屏東縣' },
  { value: 'yilan', label: '宜蘭縣' },
  { value: 'hualien', label: '花蓮縣' },
  { value: 'taitung', label: '台東縣' },
  { value: 'penghu', label: '澎湖縣' },
  { value: 'kinmen', label: '金門縣' },
  { value: 'lienchiang', label: '連江縣' }
])

const districts = ref({
  'taipei': [
    { value: 'zhongzheng', label: '中正區' },
    { value: 'datong', label: '大同區' },
    { value: 'zhongshan', label: '中山區' },
    { value: 'songshan', label: '松山區' },
    { value: 'daan', label: '大安區' },
    { value: 'wanhua', label: '萬華區' },
    { value: 'xinyi', label: '信義區' },
    { value: 'shilin', label: '士林區' },
    { value: 'beitou', label: '北投區' },
    { value: 'neihu', label: '內湖區' },
    { value: 'nangang', label: '南港區' },
    { value: 'wenshan', label: '文山區' }
  ],
  'new-taipei': [
    { value: 'banqiao', label: '板橋區' },
    { value: 'sanchong', label: '三重區' },
    { value: 'zhonghe', label: '中和區' },
    { value: 'yonghe', label: '永和區' },
    { value: 'xinzhuang', label: '新莊區' },
    { value: 'xinstore', label: '新店區' },
    { value: 'tucheng', label: '土城區' },
    { value: 'luzhou', label: '蘆洲區' },
    { value: 'shulin', label: '樹林區' },
    { value: 'yingge', label: '鶯歌區' }
  ]
  // 可以根據需要添加更多縣市的區域資料
})

// 計算屬性
const availableDistricts = computed(() => {
  return districts.value[form.value.city] || []
})

// 方法
const handleSubmit = () => {
  console.log('handleSubmit 函數被呼叫了！')
  
  // 驗證必填欄位
  if (!form.value.phoneNumber || !form.value.email) {
    alert('請填寫必填欄位：手機號碼和電子信箱')
    return
  }
  
  // 驗證電子郵件格式
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  if (!emailRegex.test(form.value.email)) {
    alert('請輸入有效的電子信箱格式')
    return
  }
  
  // 驗證手機號碼格式（台灣手機號碼）
  const phoneRegex = /^09\d{8}$/
  if (!phoneRegex.test(form.value.phoneNumber)) {
    alert('請輸入有效的手機號碼格式（例：0912345678）')
    return
  }
  
  // 提交表單資料
  try {
    // 將表單資料儲存到 localStorage
    const memberData = {
      ...form.value,
      updateTime: new Date().toISOString(),
      version: '1.0'
    }
    
    localStorage.setItem('memberServiceData', JSON.stringify(memberData))
    console.log('表單提交:', form.value)
    console.log('已儲存到 localStorage:', memberData)
    alert('資料更新成功！')
  } catch (error) {
    console.error('儲存資料時發生錯誤:', error)
    alert('儲存資料時發生錯誤，請稍後再試')
  }
}

// 載入儲存的資料
const loadMemberData = () => {
  try {
    const savedData = localStorage.getItem('memberServiceData')
    if (savedData) {
      const memberData = JSON.parse(savedData)
      // 移除版本和更新時間，只載入表單欄位
      // eslint-disable-next-line no-unused-vars
      const { updateTime, version, ...formData } = memberData
      form.value = { ...form.value, ...formData }
      console.log('已從 localStorage 載入會員資料:', formData)
    }
  } catch (error) {
    console.error('載入會員資料時發生錯誤:', error)
  }
}

const handleLogout = () => {
  if (confirm('確定要登出嗎？')) {
    // 執行登出邏輯
    console.log('使用者登出')
    // 可以在這裡清除登入狀態、跳轉到登入頁面等
    router.push('/login')
  }
}

const onCityChange = () => {
  // 當縣市改變時，清空區域選擇
  form.value.district = ''
}

// 組件載入時執行
onMounted(() => {
  loadMemberData()
})
</script>

<style scoped>
.member-service-content {
  max-width: 600px;
  margin: 0 auto;
  padding: 20px;
}

.service-title {
  display: flex;
  align-items: center;
  margin-bottom: 24px;
  gap: 8px;
}

.vertical-line {
  height: 24px;
  width: 12px;
}

.service-name {
  font-size: 1.5rem;
  font-weight: bold;
  color: #333;
  margin: 0;
}

.nav-tabs {
  display: flex;
  border-bottom: 2px solid #e0e0e0;
}

.nav-tab {
  background: none;
  border: none;
  padding: 12px 24px;
  cursor: pointer;
  font-size: 16px;
  color: #666;
  border-bottom: 3px solid transparent;
  transition: all 0.3s ease;
}

.nav-tab.active {
  color: #d4a574;
  border-bottom-color: #d4a574;
  font-weight: bold;
}

.nav-tab:hover {
  color: #d4a574;
}

.member-form {
  margin-top: 30px;
  margin-bottom: 60px;
}

.form-group {
  margin-bottom: 8px;
}

.form-group label {
  display: block;
  /* margin-bottom: 8px; */
  font-weight: 500;
  color: #333;
}

.form-group label.required::after {
  content: '*';
  color: #e74c3c;
  margin-left: 4px;
}

.form-control {
  width: 100%;
  padding: 12px 16px;
  border: 1px solid #ddd;
  border-radius: 6px;
  font-size: 16px;
  transition: border-color 0.3s ease;
  box-sizing: border-box;
}

.form-control:focus {
  outline: none;
  border-color: #d4a574;
  box-shadow: 0 0 0 2px rgba(212, 165, 116, 0.2);
}

.phone-input-group {
  display: flex;
  align-items: center;
}

.country-code {
  background: #f5f5f5;
  border: 1px solid #ddd;
  border-right: none;
  padding: 12px 16px;
  border-radius: 6px 0 0 6px;
  font-size: 16px;
  color: #666;
}

.phone-input {
  border-radius: 0 6px 6px 0;
  flex: 1;
}

.location-group {
  display: flex;
  gap: 12px;
}

.location-select {
  flex: 1;
}

.form-actions {
  display: flex;
  gap: 16px;
  justify-content: center;
  margin-top: 40px;
}

.form-actions .btn,
.form-actions .logout-button,
.form-actions .confirm-button {
  flex: 1;
  max-width: 200px;
  height: 48px;
  width: 100%;
  object-fit: contain;
  border-radius: 6px;
  cursor: pointer;
  transition: opacity 0.3s ease, transform 0.2s ease;
}

.btn {
  border: none;
  padding: 0 0;
  /* border-radius: 6px;
  font-size: 16px;
  cursor: pointer;
  transition: all 0.3s ease;
  min-width: 120px; */
}

.btn-secondary {
  background: #f8f8f8;
  color: #666;
  border: 1px solid #ddd;
}

.btn-secondary:hover {
  background: #e8e8e8;
}

.btn-primary {
  background: #d4a574;
  color: white;
}

.btn-primary:hover {
  background: #c29660;
}

.confirm-button-wrapper {
  cursor: pointer;
  transition: opacity 0.3s ease, transform 0.2s ease;
}

.confirm-button-wrapper:hover {
  opacity: 0.8;
  transform: scale(1.05);
}

.confirm-button-wrapper:active {
  transform: scale(0.95);
}

.logout-button:hover,
.confirm-button:hover {
  opacity: 0.8;
  transform: scale(1.05);
}

.logout-button:active,
.confirm-button:active {
  transform: scale(0.95);
}

.collections-content {
  margin-top: 30px;
  padding: 40px 20px;
  text-align: center;
  color: #666;
  background: #f9f9f9;
  border-radius: 6px;
}

/* 響應式設計 */
@media (max-width: 768px) {
  .member-service-content {
    padding: 15px;
  }
  
  .location-group {
    /* flex-direction: column; */
    gap: 16px;
  }
  
  .form-actions {
    /* flex-direction: column; */
    align-items: center;
  }
  
  .btn {
    width: 100%;
    max-width: 280px;
  }
}
</style>