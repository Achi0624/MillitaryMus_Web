<template>
     <LayoutWeb :active="4" pageTitle="修改電子信箱" :showGoBack="true">
        <div class="container bg-white mt-2 py-2">
            <div class="row mx-0 col-12 pe-0">
                <div class="col-8 fs-5">電子信箱</div>
                <div class="col-8">
                    <input type="text" class="bg-light py-2" style="width: 100%;" v-model="email" placeholder="請輸入您的電子信箱" maxlength="30">
                </div>
                <div class="col-4 px-0">
                    <button type="button" class="w-100 py-2 btn btn-primary" @click="sendResetAuthCode" :disabled="shouldDisableButtonBySendVC">
                        {{sendOrResend}}
                        <div v-if="shouldDisableButtonBySendVC">{{ formattedTimeBySendVC }}</div>
                    </button>
                </div>
                <div class="col-8 fs-5 mt-3">電子信箱驗證碼</div>
                <div class="col-8">
                    <input type="text" class="bg-light py-2" style="width: 100%;" v-model="SMSVerificationCode" placeholder="請輸入驗證碼" maxlength="6">
                </div>
                <div class="col-4 px-0">
                    <button type="button" class="w-100 py-2 btn btn-primary" @click="verify">確認</button>
                </div>
            </div>
        </div>
     </LayoutWeb>
</template>

<script setup>
import { inject, ref, onMounted } from 'vue';
import LayoutWeb from "@/components/LayoutWeb.vue";

const showErrorMessage = inject('showErrorMessage');
const showSuccessMessage = inject('showInfoMessage');
const token = inject('token');
const axios = inject('axios');
const shared = inject('shared');
const isNetworkError = inject('isNetworkError');
const isRun =ref(false);

const userInfo = ref({});
//取得會員資料
const getInfo = async() => {
	userInfo.value = shared.userInfo;
}

const email = ref("");
const SMSVerificationCode = ref("");//電子郵件驗證碼
const sendOrResend = ref("發送驗證碼");//發送驗證碼的按鈕文字
const shouldDisableButtonBySendVC = ref(false)//發送驗證碼按鈕的停用

const sendResetAuthCode = async()=>{
    try{
        if(emailRegex.test(email.value)){
            const response = await axios.post('/api/public/member/militaryfamilyChangeEmailVerificationCodeByEmail?MilitaryNumber='+ userInfo.value.militaryNumber +'&Email='+email.value)
            const message = response.data.message;
            if (response.data.success) {
                showSuccessMessage(message);
                sendOrResend.value = "重新發送";//改按鈕上文字
                shouldDisableButtonBySendVC.value = true;//停用寄送驗證碼的按鈕
                timerBySendVC = setInterval(countDownBySendVC,1000);//計時2分鐘
            }else{
                showErrorMessage(message);
            }
            // timer = setInterval(countDown,1000);
        }else {
            showErrorMessage('Mail 格式錯誤');
        }
    }catch(error){
        if (!isNetworkError(error)) {
            console.log("API請求失敗",error)
        }
    }
}

//驗證碼確認
const verify = async()=>{  
    try{
        const response = await axios.get('/api/public/member/checkVerificationCode?user='+userInfo.value.militaryNumber+'&code='+SMSVerificationCode.value+'&type=7')
        const message = response.data.message;
        if (response.data.success) {
            changeMail();
        } else {
            showErrorMessage(message);
        }
    }
    catch(error){
        if (!isNetworkError(error)) {
        console.log("API請求失敗",error)
        }
    }
}

const emailRegex = /^([a-zA-Z\d._%-]+@[a-zA-Z\d.-]+\.[a-zA-Z]{2,6})*$/;
const changeMail = async() => {
    if(isRun.value){
        return;
    }
    isRun.value=true;
    try {
        if (emailRegex.test(email.value)){
            const response = await axios.post('/api/public/member/user/edit', {
                "apiToken": token,
                "nickName": userInfo.value.nickName,
                "email": email.value,
                "phoneNumber": userInfo.value.phoneNumber,
                "telephone": userInfo.value.telephone,
                "mobileCarrier":  userInfo.value.commonMobileCarrier 
            });
            showSuccessMessage(response.data.message);
            if (response.data.success) {
                email.value = "";
                getInfo();
            }
        } else {
            showErrorMessage('Mail 格式錯誤');
        }
    } catch (error) {
        if (!isNetworkError(error)) {
        console.log('changeMail API error', error)
        }
    }
    isRun.value=false;
}

//驗證按鈕到計時2分鐘
let timerBySendVC;//計時2分鐘的計時器
let countdownTimeBySendVC = 120; //計時2分鐘
const formattedTimeBySendVC = ref([]);//顯示在畫面的時間
const countDownBySendVC = ()=>{
    const minutes = Math.floor(countdownTimeBySendVC / 60);
    const seconds = countdownTimeBySendVC % 60;
    formattedTimeBySendVC.value = `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
    countdownTimeBySendVC--;
    if (countdownTimeBySendVC < 0) {
        shouldDisableButtonBySendVC.value = false;
        clearInterval(timerBySendVC); 
        sendOrResend.value = "發送驗證碼";
    }
}

onMounted(() => {
    getInfo();
});
</script>