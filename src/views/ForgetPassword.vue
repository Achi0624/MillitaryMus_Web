<template>
    <layout-web>
        <div class="row align-items-center m-0">  
            <div class="col-2">
                <img class="img-fluid text-start" src="@/assets/img/icon/Back3.png" style="cursor: pointer; width: 24px; height: 35px;" @click="returnPage()">
            </div>
            <div class="col-8 py-3 text-center" style="font-size: 1.5rem;">{{title}}</div>
        </div>
        <!-- step1 -->
        <div class="container h-100 colorPick px-0">
            <div v-if="showContent" class="row mt-4 bg-white mx-0">
                <ul class="nav nav-tabs text-center font-size-16pt px-0">
                    <li class="col nav-item">
                        <a class="nav-link active" data-bs-toggle="tab" @click="phoneOpen()">
                            <img src="@/assets/img/icon/circle-check.svg" class="icon-check" v-if="isPhoneOpen"/>
                            手機號碼
                        </a>
                    </li>
                    <li class="col nav-item">                        
                        <a class="nav-link" data-bs-toggle="tab" @click="emailOpen()">
                            <img src="@/assets/img/icon/circle-check.svg" class="icon-check" v-if="isEmailOpen"/>
                            電子信箱
                        </a>
                    </li>
                </ul>

                <div v-if="isPhoneOpen" class="tab-pane container">
                    <div class="row mt-4 justify-content-center">
                        <div class="fa col-10 p-0">請輸入您的手機號碼，我們將會發送手機驗證碼，請於10分鐘內容完成驗證</div>
                    </div>
                    <div>
                        <div class="row mt-4 justify-content-center">
                            <div class="fa col-10 p-0">手機號碼</div>
                        </div>
                        <div class="row justify-content-center mt-2">
                            <input type="text" class="col-10" id="phoneNumber" autocomplete="off" placeholder="請輸入您的手機號碼" v-model="phoneNumber" style="background-color: rgb(234, 235, 235);">
                        </div>
                        <div class="row justify-content-center mt-4 mb-3">
                            <button type="button" class="col-10 btn btn-primary py-3" id="sendResetAuthCode" @click="sendResetAuthCode" :disabled="shouldDisableButtonBySendVC">{{sendOrResend}}<div v-if="shouldDisableButtonBySendVC">{{ formattedTimeBySendVC }}</div></button>
                        </div>
                    </div>
                </div>
                <div v-if="isEmailOpen" class="tab-pane container">
                    <div class="row mt-4 justify-content-center">
                        <div class="fa col-10 p-0">請輸入您的電子信箱，我們將會發送電子信箱驗證碼，請於10分鐘內容完成驗證</div>
                    </div>
                    <div>
                        <div class="row mt-4 justify-content-center">
                            <div class="fa col-10 p-0">電子信箱</div>
                        </div>
                        <div class="row justify-content-center mt-2">
                            <input type="text" class="col-10" id="email" autocomplete="off" placeholder="請輸入您的電子信箱" v-model="email" style="background-color: rgb(234, 235, 235);">
                        </div>
                        <div class="row justify-content-center mt-4 mb-3">
                            <button type="button" class="col-10 btn btn-primary py-3" id="sendResetAuthCodeByEmail" @click="sendResetAuthCodeByEmail" :disabled="shouldDisableButtonBySendVC">{{sendOrResend}}<div v-if="shouldDisableButtonBySendVC">{{ formattedTimeBySendVC }}</div></button>
                        </div>
                    </div>
                </div>
            </div>

            <!-- step2 -->
            <div v-if="showVcode" class="container mt-3 mb-3 bg-white">
                <div class="row justify-content-center">
                    <div class="col-12 text-center" style="font-size:1.5rem">
                        識別碼&nbsp;:&nbsp;{{ checkCode }}
                    </div>
                    <div class="col-12 text-center mt-3">
                        驗證碼認證有效時間<span style="color:orange" id="countdown">{{ formattedTime }}</span>
                    </div>
                    <div class="row justify-content-center mt-3">
                        <input type="text" class="col-10 colorPick" id="vCode" autocomplete="off" placeholder="輸入驗證碼" v-model="vCode">
                    </div>
                    <div class="row justify-content-center mt-3 mb-5">
                        <button type="button" class="btn btn-primary col-10 py-3" @click="verify">確認送出</button>
                    </div>
                </div>
            </div>

            <!-- step3 -->
            <div v-if="changePassword" class="mt-3 py-3 bg-white">
                <div class="container">
                    <div class="row mt-3 justify-content-center">
                        <div for="phoneNumber" class="fa col-10 p-0">新密碼</div>
                    </div>
                    <div class="row justify-content-center mt-3 row-pw">
                        <input :type="isPasswordVisible ? 'text' : 'password'" class="col-10 colorPick" autocomplete="off" placeholder="請輸入12-20位數字" v-model="newPassword" maxlength="20">
                        <span class="toggle-pw" role="button">
                        <img v-if="isPasswordVisible" src="@/assets/img/navy/openPassword.png" @click="isPasswordVisible = false" alt="Toggle Password" />
                        <img v-else src="@/assets/img/navy/hidePassword.png" @click="isPasswordVisible = true" alt="Toggle Password" />
                    </span>       
                    </div>
                    <div class="row justify-content-center mt-3 row-pw">
                        <input :type="isPasswordVisible2 ? 'text' : 'password'" class="col-10 colorPick" autocomplete="off" placeholder="請再次輸入您的密碼" v-model="newPasswordCheck" maxlength="20">
                        <span class="toggle-pw" role="button">
                        <img v-if="isPasswordVisible2" src="@/assets/img/navy/openPassword.png" @click="isPasswordVisible2 = false" alt="Toggle Password" />
                        <img v-else src="@/assets/img/navy/hidePassword.png" @click="isPasswordVisible2 = true" alt="Toggle Password" />
                    </span>      
                    </div>
                    <div class="row justify-content-center mt-4 mb-5">
                        <button type="button" class="btn btn-primary col-10 py-3" @click="confirmChanges">確認變更</button>
                    </div>
                </div>
            </div>
        </div>
    </layout-web>
</template>


<script setup>
import LayoutWeb from '@/components/LayoutWeb.vue';
import {ref,inject, onMounted, onBeforeUnmount} from 'vue';
import axios from 'axios'; 
import router from '@/router';
import { getDevicePlatform } from '@/assets/js/common.js';

const showErrorMessage = inject('showErrorMessage');
const showSuccessMessage = inject('showInfoMessage');
const isNetworkError = inject('isNetworkError');
const encrypt = inject('encrypt');
const decrypt = inject('decrypt');
const phoneNumber = ref("");
const email = ref("");
const showContent= ref(true);
const showVcode = ref(false);
const changePassword= ref(false);
const isRun = ref(false);
const vCode = ref("");
let title = '忘記密碼';
let timer;//計時10分鐘
const nowPage = ref("");//現在頁面返回鍵用
const checkCode = ref('');
const stepValue = ref(1);
//發送驗證碼
const sendOrResend = ref("寄送驗證碼");//發送驗證碼的按鈕文字
const shouldDisableButtonBySendVC = ref(false)//發送驗證碼按鈕的停用

const sendResetAuthCode = async()=>{
    if(phoneNumber.value == ""){
        showErrorMessage("請輸入手機號碼");
        return;
    }
    var mobileReg = /^09[0-8]{1}[0-9]{1}[0-9]{1}\d{5}$/;
    if(!mobileReg.test(phoneNumber.value)){
        showErrorMessage("手機號碼格式錯誤");
        return;
    }
    try{
        const response = await axios.get('/api/public/member/forgetPasswordVerificationCode?phoneNumber='+phoneNumber.value)
        const message = response.data.message;
        if (response.data.success) {
            checkCode.value = response.data.checkCode;
            showContent.value = false;
            showSuccessMessage(message);
            showVcode.value = true;
            nowPage.value = "showVcode";
            $("#phoneNumber").attr("disabled",true);
            $("#sendResetAuthCode").attr("disabled",true);
            sendOrResend.value = "重新發送";//改按鈕上文字
            shouldDisableButtonBySendVC.value = true;//停用寄送驗證碼的按鈕
            timerBySendVC = setInterval(countDownBySendVC,1000);//計時2分鐘
            timer = setInterval(countDown,1000);//計時10分鐘
            stepValue.value = 2;

            window.localStorage.setItem('showContent', showContent.value);
            window.localStorage.setItem('showVcode', showVcode.value);
            window.localStorage.setItem('isPhoneOpen', isPhoneOpen.value);
            window.localStorage.setItem('pTempValue', encrypt(phoneNumber.value));
            window.localStorage.setItem('stepValue', stepValue.value);
            window.localStorage.setItem('checkCode', checkCode.value);

        }else{
            showErrorMessage(message);
        }
    } catch(error) {if (!isNetworkError(error)) {
        console.log("API請求失敗"+error)
        }
    }
}

const sendResetAuthCodeByEmail = async()=>{
    if(email.value == ""){
        showErrorMessage("請輸入電子信箱");
        return;
    }
    const emailRegex = /^([a-zA-Z\d._%-]+@[a-zA-Z\d.-]+\.[a-zA-Z]{2,6})*$/;
    if(!emailRegex.test(email.value)){
        showErrorMessage("電子信箱格式錯誤");
        return;
    }
    try{
        const response = await axios.get('/api/public/member/forgetPasswordVerificationCodeByEmail?Email='+email.value)
        const message = response.data.message;
        if (response.data.success) {
            checkCode.value = response.data.checkCode;
            showContent.value = false;
            showSuccessMessage(message);
            showVcode.value = true;
            nowPage.value = "showVcode";
            $("#email").attr("disabled",true);
            $("#sendResetAuthCodeByEmail").attr("disabled",true);
            sendOrResend.value = "重新發送";//改按鈕上文字
            shouldDisableButtonBySendVC.value = true;//停用寄送驗證碼的按鈕
            timerBySendVC = setInterval(countDownBySendVC,1000);//計時2分鐘
            timer = setInterval(countDown,1000);//計時10分鐘
            stepValue.value = 2;

            window.localStorage.setItem('showContent', showContent.value);
            window.localStorage.setItem('showVcode', showVcode.value);
            window.localStorage.setItem('isPhoneOpen', isPhoneOpen.value);
            window.localStorage.setItem('eTempValue', encrypt(email.value));
            window.localStorage.setItem('stepValue', stepValue.value);
            window.localStorage.setItem('checkCode', checkCode.value);
        }else{
            showErrorMessage(message);
        }
    } catch(error) {if (!isNetworkError(error)) {
            console.log("API請求失敗"+error)
        }
    }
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
        sendOrResend.value = "寄送驗證碼";
    }
}

let countdownTime = 600; 
const formattedTime = ref([]);
const countDown = ()=>{
    const minutes = Math.floor(countdownTime / 60);
    const seconds = countdownTime % 60;
    formattedTime.value = `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
    countdownTime--;
    if (countdownTime < 0) {
        clearInterval(timer); 
        
    }
}

const verify = async()=>{
    title = '變更密碼';
    try{
        var userCode = isPhoneOpen.value ? phoneNumber.value : email.value;
        const response = await axios.get('/api/public/member/checkVerificationCode?user='+userCode+'&code='+vCode.value+'&type=2')
        const message = response.data.message;
        if (response.data.success){
            showSuccessMessage(message);
            showVcode.value = false;
            showContent.value = false;
            changePassword.value = true;
            nowPage.value = "changePassword";
            stepValue.value = 3;
            window.localStorage.setItem('stepValue', stepValue.value);
        } else {
            showErrorMessage(message);
        }
    }
    catch(error){if (!isNetworkError(error)) {
        console.log("API請求失敗",error)}
    }
}

const newPassword = ref("");
const newPasswordCheck = ref("");
const confirmChanges = async()=>{
    let err = "";
    if(newPassword.value == "" || newPasswordCheck.value == "")err += "請輸入密碼\n";
    if(newPassword.value != newPasswordCheck.value) err += "輸入的密碼不同\n";
    if(err.length>0){
        showErrorMessage(err);
        return
    }
    if(isRun.value){
        return;
    }
    isRun.value=true;
    try{
        const response = await axios.post("/api/public/member/changeForgetHash",{
            user:isPhoneOpen.value === true ? phoneNumber.value : email.value,
            pa:newPassword.value,
            checkPa:newPasswordCheck.value
        })
        const message = response.data.message;
        console.log("message:" + message);
        if(response.data.success){
            window.localStorage.removeItem('showContent');
            window.localStorage.removeItem('showVcode');
            window.localStorage.removeItem('isPhoneOpen');
            window.localStorage.removeItem('stepValue');
            window.localStorage.removeItem('pTempValue');
            window.localStorage.removeItem('eTempValue');
            window.localStorage.removeItem('checkCode');
            requestDevCleanFastLogin(message);
        } else {
            showErrorMessage(message);
        }
    } catch(error) {
        if (!isNetworkError(error)) {
            console.log("API請求失敗",error)
        }
    }
    isRun.value=false;
}

const isPhoneOpen = ref(true);
const isEmailOpen = ref(false);

const phoneOpen = () => {
    isPhoneOpen.value = true;
    isEmailOpen.value = false;
}

const emailOpen = () => {
    isPhoneOpen.value = false;
    isEmailOpen.value = true;
}

/**
 * 向設備發出清除快速登入請求
 */
const requestDevCleanFastLogin = (msg) => {
    let routeUrl = router.resolve({
        path: "/login",
    });
    window.open(routeUrl.href, '_self');
    nowPage.value = "confirmChanges";
    var checkDeviceResult = getDevicePlatform();
    console.log("-- checkDeviceResult: " + checkDeviceResult);
    if (checkDeviceResult == "android") {
        if (window.armyECApp != null) {
            window.armyECApp.reqDevCleanFastLogin();
        } else {
            showSuccessMessage(msg);
            //window.location.reload();
        }
    } else if (checkDeviceResult == "ios") {
        if (window.webkit != null) {
            window.webkit.messageHandlers.reqDevCleanFastLogin.postMessage("forgetPassword.reqDevCleanFastLogin");
        } else {
            showSuccessMessage(msg);
            //window.location.reload();
        }
    } else {
        showSuccessMessage(msg);
        //window.location.reload();
    }
}

/**
 * 收到設備確認是否已註冊過生物辨識回應
 */
window.responseDevCleanFastLogin = (msg) => {
    showSuccessMessage(msg);
}

const step = () => {
    if (stepValue.value == 1) {
        title = '忘記密碼';
        showContent.value = true;
        showVcode.value = false;
        changePassword.value = false;
        phoneOpen();
    } else if (stepValue.value == 2) {
        title = '忘記密碼';
        showContent.value = false;
        showVcode.value = true;
        changePassword.value = false;
        timerBySendVC = setInterval(countDownBySendVC,1000);//計時2分鐘
        timer = setInterval(countDown,1000);//計時10分鐘
    } else {
        title = '變更密碼';
        showVcode.value = false;
        showContent.value = false;
        changePassword.value = true;
    }
}

onMounted(() => {
    var _showContent = window.localStorage.getItem('showContent');
    if (_showContent != null && _showContent !== 'undefined'){
        showContent.value = _showContent == 'true' ? true : false;
    }
    var _showVcode = window.localStorage.getItem('showVcode');
    if (_showVcode != null && _showVcode !== 'undefined'){
        showVcode.value = _showVcode == 'true' ? true : false;
    }
    var _isPhoneOpen = window.localStorage.getItem('isPhoneOpen');
    if (_isPhoneOpen != null && _isPhoneOpen !== 'undefined'){
        isPhoneOpen.value = _isPhoneOpen == 'true' ? true : false;
    }
    var _stepValue = window.localStorage.getItem('stepValue');
    if (_stepValue != null && _stepValue !== 'undefined'){
        stepValue.value = _stepValue;
    }
    var _checkCode = window.localStorage.getItem('checkCode');
    if (_checkCode != null && _checkCode !== 'undefined'){
        checkCode.value = _checkCode;
    }
    var _pTempValue = window.localStorage.getItem('pTempValue');
    if (_pTempValue != null && _pTempValue !== 'undefined'){
        _pTempValue = decrypt(_pTempValue);
        phoneNumber.value = _pTempValue;
    }
    var _eTempValue = window.localStorage.getItem('eTempValue');
    if (_eTempValue != null && _eTempValue !== 'undefined'){
        _eTempValue = decrypt(_eTempValue);
        email.value = _eTempValue;
    }
    step();
})

onBeforeUnmount(() => {
    clearInterval(timer);
})

const returnPage = ()=>{
    if(stepValue.value == 1){
        window.history.back();
        window.localStorage.removeItem('showContent');
        window.localStorage.removeItem('showVcode');
        window.localStorage.removeItem('isPhoneOpen');
        window.localStorage.removeItem('stepValue');
        window.localStorage.removeItem('pTempValue');
        window.localStorage.removeItem('eTempValue');
        window.localStorage.removeItem('checkCode');
    }
    if(stepValue.value == 2){
        stepValue.value = 1;
        window.localStorage.setItem('stepValue', stepValue.value);
        step();
        nowPage.value = ""
    }
    if(nowPage.value == "changePassword"){
        stepValue.value = 2;
        window.localStorage.setItem('stepValue', stepValue.value);
        step();
        nowPage.value = "showVcode"
    }
}

const isPasswordVisible = ref(false);
const isPasswordVisible2 = ref(false);
</script>

<style scoped>
.colorPick{
    background-color: rgb(234, 235, 235);
}
.row-pw {
    position: relative;
}
.toggle-pw {
    position: absolute;
    width: 25px;
    height: 25px;
    top: 4px;
    right: 60px;
    padding: 0;
    background-color: transparent;
}
.toggle-pw img {
    max-height: 25px;
    max-width: 20px;
}
.nav-link {
    --bs-nav-link-color: #2B897B;
    --bs-nav-link-hover-color: #2B897B;
}
.nav-tabs .nav-item.show .nav-link, .nav-tabs .nav-link.active {
    --bs-nav-tabs-link-active-color: #FFFFFF;
    --bs-nav-tabs-link-active-bg: #2B897B;
}

.icon-check {
    width: 20px;
    margin-bottom: 5px;
}
</style>