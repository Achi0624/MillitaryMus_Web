<template>
    <div>
        <div v-if="showLogin" class="fullscreen-popup">
            <div id="bg"></div>
            <div id="content">
                <div id="logo" class="container">
                    <div class="image-item" @click="$router.push({ name: 'main' })" role="button">
                        <img src="@/assets/img/logo-white.svg" @error="logoError" alt="Logo" />
                    </div>
                </div>
                <div class="popup-content">
                    <div id="form" class="container">
                        <div class="mb-3">
                            <div class="row-pw">
                                <input :type="isAccountVisible ? 'text' : 'password'" id="account" class="form-control" maxlength="40" v-model.trim="userForm.Account" placeholder="請輸入您的個人代碼/手機/電子信箱" autocomplete="off" />
                                <span class="toggle-pw" role="button">
                                    <img v-if="isAccountVisible" src="@/assets/img/navy/openPassword.png" @click="isAccountVisible = false" />
                                    <img v-else src="@/assets/img/navy/hidePassword.png" @click="isAccountVisible = true" />
                                </span>
                            </div>
                        </div>
                        <div class="mb-3">
                            <div class="row-pw">
                                <input :type="isPasswordVisible ? 'text' : 'password'" id="hash" class="form-control" maxlength="20" v-model.trim="userForm.Hash" placeholder="請輸入您的密碼" autocomplete="off" />
                                <span class="toggle-pw" role="button">
                                    <img v-if="isPasswordVisible" src="@/assets/img/navy/openPassword.png" @click="isPasswordVisible = false" />
                                    <img v-else src="@/assets/img/navy/hidePassword.png" @click="isPasswordVisible = true" />
                                </span>
                            </div>
                        </div>
                        <div class="mb-3">
                            <div class="mb-0 form-check remember-me">
                                <label><input type="checkbox" class="form-check-input" v-model.trim="checkMe" @change="accountSetCookie" />記住我的帳號</label>
                            </div>
                        </div>
                        <div class="mb-3">
                            <div class="input-group">
                                <input :type="isCheckCodeVisible ? 'text' : 'password'" class="form-control" maxlength="6" v-model.trim="userForm.checkCode" placeholder="請輸入圖形驗證碼" alt="請輸入圖形驗證碼" title="請輸入圖形驗證碼" autocomplete="off" />
                                <span class="toggle-pw-checkcode" style="cursor: pointer;">
                                    <img v-if="isCheckCodeVisible" src="@/assets/img/navy/openPassword.png" @click="isCheckCodeVisible = false" />
                                    <img v-else src="@/assets/img/navy/hidePassword.png" @click="isCheckCodeVisible = true" />
                                </span>
                                <img class="captchaImage" :src="'/captcha/img/' + userForm.sessId" />
                                <button type="button" class="btn btn-primary btn-re-vcode" @click="reloadCaptcha" alt="重新取得驗證碼" title="重新取得驗證碼"><i class="anticon anticon-reload"><svg viewBox="64 64 896 896" class="" data-icon="reload" width="1em" height="1em" fill="currentColor" aria-hidden="true" focusable="false"><path d="M909.1 209.3l-56.4 44.1C775.8 155.1 656.2 92 521.9 92 290 92 102.3 279.5 102 511.5 101.7 743.7 289.8 932 521.9 932c181.3 0 335.8-115 394.6-276.1 1.5-4.2-.7-8.9-4.9-10.3l-56.7-19.5a8 8 0 0 0-10.1 4.8c-1.8 5-3.8 10-5.9 14.9-17.3 41-42.1 77.8-73.7 109.4A344.77 344.77 0 0 1 655.9 829c-42.3 17.9-87.4 27-133.8 27-46.5 0-91.5-9.1-133.8-27A341.5 341.5 0 0 1 279 755.2a342.16 342.16 0 0 1-73.7-109.4c-17.9-42.4-27-87.4-27-133.9s9.1-91.5 27-133.9c17.3-41 42.1-77.8 73.7-109.4 31.6-31.6 68.4-56.4 109.3-73.8 42.3-17.9 87.4-27 133.8-27 46.5 0 91.5 9.1 133.8 27a341.5 341.5 0 0 1 109.3 73.8c9.9 9.9 19.2 20.4 27.8 31.4l-60.2 47a8 8 0 0 0 3 14.1l175.6 43c5 1.2 9.9-2.6 9.9-7.7l.8-180.9c-.1-6.6-7.8-10.3-13-6.2z"></path></svg></i></button>
                            </div>
                        </div>
                        <div class="mb-3">
                            <div class="d-flex align-items-center">
                                <div class="me-3 flex-grow-1">
                                    <input type="text" class="form-control" v-model.trim="loginVCode" placeholder="請輸入簡訊認證碼" />
                                </div>
                                <div>
                                    <button type="button" class="btn btn-primary btn-vcode" @click="sendLoginVerificationCode(null, null)" :disabled="shouldDisableButtonBySendVC">{{ sendOrResend }}<div v-if="shouldDisableButtonBySendVC">{{ formattedTime }}</div></button>
                                </div>
                            </div>
                        </div>
                        <div class="mb-3">
                            <button type="button" class="w-100 btn btn-primary btn-login" @click="shouldDisableButton ? null : loginByWeb(null, null)" :disabled="shouldDisableButton">登入</button>
                        </div>
                        <div class="mb-3">
                            <button type="button" class="w-100 btn btn-primary btn-login" @click="requestDevHasBiometric" :disabled="shouldDisableButton">指紋/臉部辨識登入</button>
                        </div>
                        <div>
                            <button type="button" class="w-100 btn btn-primary btn-login" @click="requestDevHasKeySecy" :disabled="shouldDisableButton">圖形認證登入</button>
                        </div>
                    </div>
                    <div id="member" class="container">
                        <div class="d-flex">
                            <div class="col text-center" @click="$router.push({ name: 'forgetPassword' })" role="button">忘記密碼</div>
                            <div class="col text-center" @click="getModal('registerGuideModal').show();" role="button">註冊帳號</div>
                        </div>
                    </div>
                    <div class="my-3">
                        <div class="text-center fs-8">
                            <p class="mb-1">若您使用APP，即表示同意陸軍服裝供售站APP之使用規範</p>
                            <p class="mb-0">若您有註冊或登入問題，請撥打本站服務熱線：02-2391-6421</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
        <!--Modal-->
        <BootstrapModal id="registerGuideModal" title="訊息" dialogClass="modal-lg" headerClass="bg-primary text-white">
            <!--Body-->
            <template v-slot:body>
                <h4 class="mb-3 text-center fw-bold">註冊會員方法說明</h4>
                <p>如您已取得個人代碼及核配密碼，請依以下程序操作。</p>
                <ol class="mb-0">
                    <li>請點選「會員中心」→「註冊成為會員」。</li>
                    <li>輸入個人代碼及密碼。</li>
                    <li>填寫個人基本資料時，請確實填寫表單上的欄位。</li>
                    <li>仔細閱讀「會員權益」規範，確實理解會員相關權利義務說明，確認後打勾點選「同意」後送出即可成為會員。</li>
                </ol>
            </template>
            <!--Footer-->
            <template v-slot:footer>
                <button type="button" class="w-100 btn btn-primary" data-bs-dismiss="modal" @click="$router.push({ name: 'SignUp' })">我瞭解了</button>
            </template>
        </BootstrapModal>
    </div>
</template>

<script setup>
import { ref, inject, onMounted } from 'vue';
import { getModal, getDevicePlatform } from '@/assets/js/common.js';
import BootstrapModal from '@/components/BootstrapModal.vue';

const shared = inject('shared');
const encrypt = inject('encrypt');
const decrypt = inject('decrypt');
const showSuccessMessage = inject('showInfoMessage');
const showErrorMessage = inject('showErrorMessage');
const isNetworkError = inject('isNetworkError');
const axios = inject('axios');

const userForm = ref({
    "Account":"",
    "Hash":"",
    "IsApp":"",
    "sessId":"",
    "checkCode":""
});

const isAccountVisible = ref(false);
const isPasswordVisible = ref(false);
const isCheckCodeVisible = ref(false);

const checkMe = ref(false);
const sendOrResend = ref('發送驗證碼'); //發送驗證碼的按鈕文字

const shouldDisableButton = ref(false); //是否禁用登入按鈕
const shouldDisableButtonBySendVC = ref(false); //發送驗證碼按鈕的停用

const regex = /^[0-9A-Za-z@.-_]*$/;
const showLogin = ref(true);

const checklogoError = ref(true);
const logoError = (e) => {
    if (checklogoError.value) {
        let img = e.srcElement;
        img.src = require('@/assets/img/logo-white.svg');
        checklogoError.value = false;
    }
};

//登入前的驗證碼按鈕
const sendLoginVerificationCode = async(account, hash)=>{
    if(account != null){
        userForm.value.Account = account;
    }
    if(hash != null){
        userForm.value.Hash = hash;
    }
    var err = "";
    if(userForm.value.Account == ""){
        err += "請輸入帳號\n";
    } else {
        userForm.value.Account = userForm.value.Account.trim();
    }
    
    if(userForm.value.Hash == "") err += "請輸入密碼\n";
    if(userForm.value.checkCode == "") err += "請輸入圖形驗證碼\n";
    if(!regex.test(userForm.value.Account)) err += "帳號格式有誤\n";
    if(err.length > 0){
        showErrorMessage(err);
        return;
    }
    if(window.armyECApp != null || window.webkit != null){
        userForm.value.IsApp = true;
    }
    try {
        const formData = new FormData();
        formData.append('Account', userForm.value.Account);
        formData.append('Hash', userForm.value.Hash);
        formData.append('SessId', userForm.value.sessId);
        formData.append('CheckCode', userForm.value.checkCode);
        const response = await axios.post('/api/public/member/LoginVerificationCode', formData);
        const message = response.data.message;
        if (response.data.success) {
            showSuccessMessage(message);
            //正式之後再用
            // shouldDisableButton.value = false;
            shouldDisableButtonBySendVC.value = true;//停用寄送驗證碼的按鈕
            countdownTime = 120;
            timer = setInterval(countDown,1000);//計時2分鐘

            // var tempValue = btoa(userForm.value.Account) + "(split)" + btoa(userForm.value.Hash) + "(split)" + btoa(userForm.value.checkCode);
            window.localStorage.setItem('loginFormInfo', encrypt(userForm.value));
            loginVCode.value = "9999"
        } else {
            showErrorMessage(message);
        }
        sendOrResend.value = "重新發送";//改按鈕上文字
    } catch(error) {
        if (!isNetworkError(error)) {
            console.log("api請求失敗",error)
        }
    }
}

//驗證按鈕到計時2分鐘
let timer;//計時2分鐘的計時器
let countdownTime = 120; //計時2分鐘
const formattedTime = ref([]);//顯示在畫面的時間
const countDown = ()=>{
    const minutes = Math.floor(countdownTime / 60);
    const seconds = countdownTime % 60;
    formattedTime.value = `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
    countdownTime--;
    if (countdownTime < 0) {
        shouldDisableButtonBySendVC.value = false;
        clearInterval(timer);
        sendOrResend.value = "發送驗證碼";
    }
}

//登入方法app用
const mobileLogin = (account, hash)=>{
    var err = "";
    if(account == "" || account == undefined) {
         err += "請輸入帳號\n";
    }
    if(hash == "" || hash == undefined) { 
        err += "請輸入密碼\n";
    }
    if(err.length > 0){
            showErrorMessage(err);
            return;
        }
        var isApp = false;
        if(window.armyECApp != null || window.webkit != null){
            isApp = true;
        }
        axios.post('/api/public/member/apiLogin', {
            Account: account,
            Hash: hash,
            IsApp: isApp
        }).then(res => res.data).then(json => {   
            if(json.success){
                setCookie("cookie_token",json.apiToken);
                var tempJson = JSON.stringify(json);
                //console.log("tempJson:" + tempJson);
                storeEncryptedInfoToMobile(tempJson);
                requestDevToMainPage();
                return;
            } else {
                showErrorMessage(json.message);
            }            
        }).catch(function (error) {
            if (!isNetworkError(error)) {
                console.log(error);
            }
        }).finally(function () {
        });
}

//登入方法Web用
const loginVCode = ref("");
const loginByWeb = async(account, hash)=>{
    console.log("--- loginByWeb");
    if(account != null){
        userForm.value.Account = account;
    }
    if(hash != null){
        userForm.value.Hash = hash;
    }
    var err = "";
    if(userForm.value.Account == "") err += "請輸入帳號\n";
    if(userForm.value.Hash == "") err += "請輸入密碼\n";
    if(loginVCode.value == "")err += "請輸入驗證碼\n";
    if(err.length > 0){
        showErrorMessage(err);
        return;
    }
    if(window.armyECApp != null || window.webkit != null){
        userForm.value.IsApp = true;
    }
    try {
        const response = await axios.post('/api/public/member/checkLoginVerificationCode',{
            account:userForm.value.Account,
            hash:userForm.value.Hash,
            isApp:false,
            rememberMe:checkMe.value,
            code:loginVCode.value
        });
        const message = response.data.message;
        console.log("response.data.success:");
        if (response.data.success) {
            //登入後移除暫存資料
            window.localStorage.removeItem('loginFormInfo');

            //登入成功後的設定
            setCookie("cookie_token", response.data.apiToken);
            shared.loginInfo.login = true;
            showLogin.value = false;
            
            var tempJson = JSON.stringify(response.data);
            //console.log("tempJson:" + tempJson);
            storeEncryptedInfoToMobile(tempJson);
            requestDevToMainPage();
        }else{
            showErrorMessage(message);
        }
    } catch(error) {
        if (!isNetworkError(error)) {
            console.log("api請求失敗",error)
        }
    }
}

const accountSetCookie = ()=>{
    if(checkMe.value){
        setCookie("cookie_account",userForm.value.Account);
    }else{
        setCookie("cookie_account"," ");
    }
}

const setCookie = (key, value)=>{
    document.cookie = key+"=" + value;
}

const getCookieByAccount = ()=>{
    let name = "cookie_account" + "=";
    let decodedCookie = decodeURIComponent(document.cookie);
    let ca = decodedCookie.split(';');
    for(let i = 0; i <ca.length; i++) {
        let c = ca[i];
        //console.log("----- cookie:" + c);
        while (c.charAt(0) == ' ') {
           
        c = c.substring(1);
        
        }
        if (c.indexOf(name) == 0) {
            var account = c.substring(name.length, c.length);
            userForm.value.Account = account;
            if(account == ""){
                checkMe.value = false;
                return;
            }
            checkMe.value = true;
        }
    }
}

onMounted(() => {
    window.login = mobileLogin;
    getCookieByAccount();
    reloadCaptcha();
    clearLocalStorage();

    requestDevDoNotRefreshWebView();    //Android 不重整畫面
    var _uInfo = window.localStorage.getItem('loginFormInfo');
    if (_uInfo != null && _uInfo !== 'undefined'){
        _uInfo = decrypt(_uInfo, true);
        userForm.value = _uInfo;
    }
});

const reloadCaptcha = () => {
    axios.get('/captcha/gen/login').then(res => {   
        if(res.data.success) {
            userForm.value.sessId = res.data.sessId;
        }           
    }).catch(function (error) {
        if (!isNetworkError(error)) {
            console.log(error);
        }
    }).finally(function () {
    });
}

/**
 * 向設備發送是否具備生物辨識請求
 */
const requestDevHasBiometric = () => {
    var checkDeviceResult = getDevicePlatform();
    console.log("requestDevHasBiometric checkDeviceResult: " + checkDeviceResult);
    if (checkDeviceResult == "android") {
        if (window.armyECApp != null) {
            window.armyECApp.reqDevHasBiometric();
        } else {
            showErrorMessage("設備無生物辨識相關硬體或功能，請使用一般登入方式登入");
        }
	} else if (checkDeviceResult == "ios") {
        console.log("device is ios");
        if (window.webkit != null) {
            window.webkit.messageHandlers.reqDevHasBiometric.postMessage("login.devHasBiometric");
        } else {
            showErrorMessage("設備無生物辨識相關硬體或功能，請使用一般登入方式登入");
        }
	} else {
        showErrorMessage("設備無生物辨識相關硬體或功能，請使用一般登入方式登入");
    }
}

/**
 * 收到設備確認是否具備生物辨識回應
 */
window.responseDevHasBiometric = (hasBiometric) => {
    var result = Number(hasBiometric);
	if (result != "NaN") {
		switch (result) {
			case 0:
                requestDevHasRegistered();
				break;
			case -1:
				showErrorMessage("設備尚未註冊任何生物辨識資訊，請使用一般登入方式登入");
				break;
			case -2:
				showErrorMessage("生物辨識硬體暫不可使用，請稍後再試");
				break;
			default:
				showErrorMessage("設備無生物辨識相關硬體或功能，請使用一般登入方式登入");
				break;
		}
    } else {
		showErrorMessage("設備無生物辨識相關硬體或功能，請使用一般登入方式登入");
	}
} 

/**
 * 向設備發送是否已註冊過生物辨識請求
 */
const requestDevHasRegistered = () => {
    var checkDeviceResult = getDevicePlatform();
    if (checkDeviceResult == "android") {
        if (window.armyECApp != null) {
            window.armyECApp.reqDevHasRegistered();
        }
	} else if (checkDeviceResult == "ios") {
        if (window.webkit != null) {
            window.webkit.messageHandlers.reqDevHasRegistered.postMessage("login.devHasRegistered");
        }
	}
}

/**
 * 收到設備確認是否已註冊過生物辨識回應
 */
window.responseDevHasRegistered = (hasRegister) => {
    console.log("---------------- hasRegister:" + hasRegister);
    var result = (hasRegister === 'true');
    if (result) {
        console.log("----- Device Registied");
        requestDevLogin();
    } else {
        console.log("----- Device doesn't Register");
        showErrorMessage("您尚未綁定生物辨識功能，或您曾使用過忘記密碼功能，因此目前無法使用生物辨識快速登入。\n\n為確保使用安全請先透過一般登入，登入後再前往會員中心，設定生物辨識快速登入。");
    }
}

/**
 * 向設備發送使用生物辨識登入請求
 */
const requestDevLogin = () => {
    var checkDeviceResult = getDevicePlatform();
    console.log("--- requestDevLogin device type:" + checkDeviceResult);
    if (checkDeviceResult == "android") {
        if (window.armyECApp != null) {
            try {
                window.armyECApp.reqDevLogin();
            } catch(e) {
                showErrorMessage("生物辨識登入無法使用");
            }
        }
	} else if (checkDeviceResult == "ios") {
        if (window.webkit != null) {
            window.webkit.messageHandlers.reqDevLogin.postMessage("login.devLogin");
        }
	}
}

/**
 * 向設備發送是否具備圖形辨識請求
 */
 const requestDevHasKeySecy = () =>{
	var checkDeviceResult = getDevicePlatform();
	if (checkDeviceResult == "android") {
		if (window.armyECApp != null) {
			window.armyECApp.reqDevHasKeySecy();
        } else {
            showErrorMessage("設備無圖形辨識相關硬體或功能，請使用一般登入方式登入");
		} 
	} else if (checkDeviceResult == "ios") {
		if (window.webkit != null) {
            window.webkit.messageHandlers.reqDevHasKeySecy.postMessage("login.devHasKeySecy");
        } else {
            showErrorMessage("設備無圖形辨識相關硬體或功能，請使用一般登入方式登入");
		}
	} else {
        showErrorMessage("設備無圖形辨識相關硬體或功能，請使用一般登入方式登入");
	}
}

/**
 * 收到設備確認是否具備圖形辨識回應
 */
window.responseDevHasKeySecy = (hasKeySecy) => {
	var result = (hasKeySecy === 'true');
	console.log("hasKeySecy:" + result);
	if (result) {
		requestDevHasKeySecyReg();
	} else {
		showErrorMessage("圖形辨識註冊失敗，設備尚未開啟其相關功能");
	}
} 


/**
 * 向設備發送是否已註冊過圖形辨識請求
 */
const requestDevHasKeySecyReg = () =>{
	var checkDeviceResult = getDevicePlatform();
	console.log("checkDeviceResult:" + checkDeviceResult);
	if (checkDeviceResult == "android") {
		if (window.armyECApp != null) {
			window.armyECApp.reqDevHasKeySecyReg();
		}
	} else if (checkDeviceResult == "ios") {
		if (window.webkit != null) {
			window.webkit.messageHandlers.reqDevHasKeySecyReg.postMessage("login.devHasKeySecyReg");
		}
	}
}

/**
 * 收到設備確認是否已註冊過圖形辨識回應
 */
window.responseDevHasKeySecyReg = (hasKeySecyReg) => {
	console.log("---------------- hasKeySecyReg:" + hasKeySecyReg);
	var result = (hasKeySecyReg === 'true');
    if (result) {
        console.log("----- Device Registied");
        requestDevKeySecyLogin();
    } else {
        console.log("----- Device doesn't Register");
        showErrorMessage("您尚未綁定圖形辨識功能，或您曾使用過忘記密碼功能，因此目前無法使用圖形辨識快速登入。\n\n為確保使用安全請先透過一般登入，登入後再前往會員中心，設定圖形辨識快速登入。");
    }
} 

/**
 * 向設備發送使用圖形辨識登入請求
 */
 const requestDevKeySecyLogin = () => {
    var checkDeviceResult = getDevicePlatform();
    console.log("--- requestDevLogin device type:" + checkDeviceResult);
    if (checkDeviceResult == "android") {
        if (window.armyECApp != null) {
            try {
                window.armyECApp.reqDevKeySecyLogin();
            } catch(e) {
                showErrorMessage("圖形辨識登入無法使用");
            }
        }
	} else if (checkDeviceResult == "ios") {
        if (window.webkit != null) {
			window.webkit.messageHandlers.reqDevKeySecyLogin.postMessage("login.devKeySecyLogin");
        }
	}
}

/**
 * 收到設備圖形辨識(OLD)註冊狀態變化回應
 */
window.responseDevKeySecyVerifyResult = (requestCode, resultCode) => {
	console.log("requestCode:" + requestCode + ", resultCode:" + resultCode);
	var checkDeviceResult = getDevicePlatform();
	if (checkDeviceResult == "android") {
		if (window.armyECApp != null) {
			window.armyECApp.reqDevKeySecyOldVerifyResult(requestCode, resultCode);
		}
	} else if (checkDeviceResult == "ios") {
		if (window.webkit != null) {
			console.log("TODO");
			//window.webkit.messageHandlers.storeEncrypted.postMessage(encryptStr);
		}
	} else {
		console.log("Nothing");
	}
} 

/**
 * 向設備發送使用者資訊請求
 */
const storeEncryptedInfoToMobile = (info) => {
    var checkDeviceResult = getDevicePlatform();
    if (checkDeviceResult == "android") {
        if (window.armyECApp != null) {
            window.armyECApp.reqDevStoreUserInfo(info);
        }
	} else if (checkDeviceResult == "ios") {
        if (window.webkit != null) {
            window.webkit.messageHandlers.reqDevStoreUserInfo.postMessage(info);
        }
	}
}

const requestDevToMainPage = () => {
    var lastModalOpenDate = window.localStorage.getItem('lastModalOpenDate');
	if (lastModalOpenDate != null || lastModalOpenDate !== undefined) {
		console.log("removeItem");
		window.localStorage.removeItem('lastModalOpenDate');
	}

    console.log("---- requestDevToMainPage");
    var checkDeviceResult = getDevicePlatform();
    //console.log("checkDeviceResult:" + checkDeviceResult);
    if (checkDeviceResult == "android") {
        if (window.armyECApp != null) {
            //window.armyECApp.reqDevToMainPage();
            window.armyECApp.reqDevReload();
        } else {
            location.reload();
        }
	} else if (checkDeviceResult == "ios") {
        location.reload();
	} else {
        location.reload();
    }
}

/**
 * 向設備發送不重整畫面資訊
 */
const requestDevDoNotRefreshWebView = () => {
    var checkDeviceResult = getDevicePlatform();
    console.log("--- requestDevLogin device type:" + checkDeviceResult);
    if (checkDeviceResult == "android") {
        if (window.armyECApp != null) {
            window.armyECApp.reqDevDoNotRefreshWebView();
        }
    }
}

const clearLocalStorage = () => {
    window.localStorage.removeItem('registerStep3');
    window.localStorage.removeItem('militaryNumber');
    window.localStorage.removeItem('userName');
    window.localStorage.removeItem('sex');
    window.localStorage.removeItem('birthday');
    window.localStorage.removeItem('email');
    window.localStorage.removeItem('password');
    window.localStorage.removeItem('checkPassword');
    window.localStorage.removeItem('phoneNumber');
    window.localStorage.removeItem('city');
    window.localStorage.removeItem('district');
    window.localStorage.removeItem('address');
    window.localStorage.removeItem('memberType');
    window.localStorage.removeItem('userIdentity');
    window.localStorage.removeItem('maskedId');
    window.localStorage.removeItem('uFormInfo');
    window.localStorage.removeItem('sFormInfo');
    window.localStorage.removeItem('eFormInfo');
    window.localStorage.removeItem('shouldDisableButtonStep3');
    window.localStorage.removeItem('shouldDisableButtonStep3EmailDependents');
    window.localStorage.removeItem('shouldDisableButtonStep3SMSDependents');
    window.localStorage.removeItem('militaryMemberTypeList');
}
</script>

<style scoped>
input.form-control {
    --bs-border-radius: 1.5rem;
    --bs-border-color: #D9D9D9;

    padding: 0.6875rem 1rem;
}

input.form-control::placeholder {
    /* Firefox */
    opacity: 1;
    font-size: smaller;
    color: gray;
}

input.form-control::-ms-input-placeholder {
    /* Edge 12 -18 */
    font-size: smaller;
    color: gray;
}

#content {
    max-width: 26.875rem;
    width: 100%;
}

#bg,
#logo {
    max-height: 18.75rem;
    min-height: 4.375rem;
    height: calc(100vh - 37.5rem);
}

#bg {
    z-index: 0;
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    background: center / cover no-repeat url('@/assets/img/bg/login.png');
}

#logo {
    display: flex;
    justify-content: center;
    align-items: center;
}

#logo .image-item>img {
    width: 17.625rem;
}

#member {
    background: #454545;
    font-size: 0.875rem;
    color: var(--bs-white);
}

#registerGuideModal ::marker {
    font-weight: bold;
}

:deep(#registerGuideModal .modal-title),
:deep(#registerGuideModal .btn-close) {
    font-size: 1.5rem;
}

:deep(#registerGuideModal .modal-title) {
    font-weight: 700;
}

:deep(#registerGuideModal .modal-body) {
    font-size: 1.25rem;
}

:deep(#registerGuideModal .modal-footer) {
    --bs-modal-padding: 0;
    --bs-modal-footer-gap: 0;
}

:deep(#registerGuideModal .btn-primary) {
	--bs-btn-padding-x: var(--bs-modal-header-padding);
	--bs-btn-padding-y: var(--bs-modal-header-padding);
	--bs-btn-border-width: 0;
	--bs-border-radius: 0;
    --bs-btn-font-size: 1.5rem;
}

/*-----original-----*/
.fullscreen-popup {
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    display: flex;
    justify-content: center;
    z-index: 100;
}

.popup-content {
    overflow: hidden;
    min-height: 34.375rem;
}

.popup-content .container {
    padding-top: calc(var(--bs-gutter-x) * .5);
    padding-bottom: calc(var(--bs-gutter-x) * .5);
    font-weight: 500;
}

.row-pw {
    position: relative;
}

.toggle-pw {
    position: absolute;
    width: 25px;
    height: 25px;
    top: 20%;
    right: 3%;
    padding: 0;
    background-color: transparent;
}

.toggle-pw-checkcode {
    position: absolute;
    width: 25px;
    height: 25px;
    top: 20%;
    right: 50%;
    padding: 0;
    background-color: transparent;
}

.toggle-pw img {
    max-height: 25px;
    max-width: 20px;
}

.toggle-pw-checkcode img {
    max-height: 25px;
    max-width: 20px;
}

.remember-me label {
    font-size: smaller;
}

.btn-re-vcode,
.btn-vcode,
.btn-login {
    --bs-btn-padding-x: 1rem;
    --bs-border-radius: 1.5rem;
}

.btn-vcode {
    --bs-btn-padding-y: 0.6875rem;
}

.btn-login {
    --bs-btn-padding-y: 0.594rem;
    --bs-btn-font-size: 1.125rem;
}
</style>