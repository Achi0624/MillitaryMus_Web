<template>
    <layout-web :active="4" pageTitle="變更密碼" :showGoBack="true">
        <div class="container h-100">
            <div class="row">
                <div class="py-3 bg-white">
					<div class="row justify-content-center m-0">
						<div class="col-10 p-0">
							<b>密碼規則：登入密碼需12-20個字，須包含大小寫英文、數字、特殊符號。</b>
						</div>
                    </div>
                    <div class="row justify-content-center m-0">
                        <div class="col-10 p-0 text-start mt-3" style="font-size:1.2rem;">
                            舊密碼
                        </div>
                    </div>
                    <div class="row justify-content-center m-0 row-pw">
                        <input :type="isPasswordVisible1 ? 'text' : 'password'" class="col-10" v-model="changePwForm.pa" placeholder="請輸入舊密碼" maxlength="20"/>
						<span class="toggle-pw" style="cursor: pointer;">
							<img v-if="isPasswordVisible1" src="@/assets/img/navy/openPassword.png" alt="Toggle Password"  @click="togglePassword1()">
							<img v-if="!isPasswordVisible1" src="@/assets/img/navy/hidePassword.png" alt="Toggle Password"  @click="togglePassword1()">
						</span>
                    </div>
                    <div class="row justify-content-center m-0">
                        <div class="col-10 p-0 text-start mt-3" style="font-size:1.2rem;">
                            新密碼
                        </div>
                    </div>
                    <div class="row justify-content-center m-0 row-pw">
                        <input :type="isPasswordVisible2 ? 'text' : 'password'" class="col-10" v-model="changePwForm.newPa" placeholder="請輸入新密碼" maxlength="20"/>
						<span class="toggle-pw" style="cursor: pointer;">
							<img v-if="isPasswordVisible2" src="@/assets/img/navy/openPassword.png" alt="Toggle Password"  @click="togglePassword2()">
							<img v-if="!isPasswordVisible2" src="@/assets/img/navy/hidePassword.png" alt="Toggle Password"  @click="togglePassword2()">
						</span>
                    </div>
                    <div class="row justify-content-center m-0">
                        <div class="col-10 p-0 text-start mt-3" style="font-size:1.2rem;">
                            新密碼確認
                        </div>
                    </div>
                    <div class="row justify-content-center m-0 row-pw">
                        <input :type="isPasswordVisible3 ? 'text' : 'password'" class="col-10"  v-model="changePwCheck" placeholder="請再次輸入新密碼" maxlength="20"/>
						<span class="toggle-pw" style="cursor: pointer;">
							<img v-if="isPasswordVisible3" src="@/assets/img/navy/openPassword.png" alt="Toggle Password"  @click="togglePassword3()">
							<img v-if="!isPasswordVisible3" src="@/assets/img/navy/hidePassword.png" alt="Toggle Password"  @click="togglePassword3()">
						</span>
                    </div>
                    <div class="mt-4 text-center">
                        <button type="button" class="col-10 mx-2 btn btn-primary py-3" @click="changePw()">確認變更</button>
                    </div>
                </div>
            </div>
        </div>
    </layout-web>
</template>

<script setup>
import LayoutWeb from '@/components/LayoutWeb.vue';
import {ref, inject} from 'vue';
import { getDevicePlatform } from '@/assets/js/common.js';

const apiToken = inject('token');
const axios = inject('axios');
const showErrorMessage = inject('showErrorMessage');
const showSuccessMessage = inject('showInfoMessage');
const isNetworkError = inject('isNetworkError');
const isRun = ref(false);

//返回上一頁
const returnPage = ()=>{
    window.history.back(); 
}

//變更密碼
const changePwCheck = ref("");
const changePwForm = ref({
    pa:'',
    newPa:'',
	apiToken:''
});

const isPasswordVisible1 = ref(false);
const isPasswordVisible2 = ref(false);
const isPasswordVisible3 = ref(false);
const togglePassword1 = () => {
    isPasswordVisible1.value = !isPasswordVisible1.value;
};
const togglePassword2 = () => {
    isPasswordVisible2.value = !isPasswordVisible2.value;
};
const togglePassword3 = () => {
    isPasswordVisible3.value = !isPasswordVisible3.value;
};

const changePw = ()=> {
	let msg = "";
    
    console.log(changePwForm.value.pa);
    console.log(changePwForm.value.newPa);
	if(isRun.value){
			return;
		}
	if (changePwForm.value.pa == "") {
		if (msg != "") msg+="\n";
		msg += "請輸入舊密碼"
	}
	if (changePwForm.value.newPa == "") {
		if (msg != "") msg+="\n";
		msg += "請輸入新密碼"
	}
    if (changePwForm.value.newPa.length < 12) {
		if (msg != "") msg+="\n";
		msg += "密碼不可少於12位數"
	}
	if (changePwForm.value.newPa.length > 20) {
		if (msg != "") msg+="\n";
		msg += "密碼不可大於20位數"
	}
	if(changePwForm.value.newPa != changePwCheck.value){
		if (msg != "") msg+="\n";
		msg += "兩次輸入密碼不相同"
	}
	if (msg!="") {
		showErrorMessage(msg);
	} else {
		changePwForm.value.apiToken = apiToken;
        console.log(changePwForm.value.apiToken);
		
		isRun.value=true;
		axios.post('/api/public/member/changeHash', changePwForm.value).then(res =>  {
            if (res.data.success) {
                showSuccessMessage(res.data.message);
                var tempJson = JSON.stringify(res.data);
                console.log("tempJson:" + tempJson);
                storeEncryptedInfoToMobile(tempJson);
                requestDevHasBiometric();
            } else {
				showErrorMessage(res.data.message);
			}
        }).catch(function (error) {
			if (!isNetworkError(error)) {
            console.log(error);
			}
        }).finally(function () {
			isRun.value=false;
        });
	}
}

function getCookie(name) {
    const cookies = document.cookie.split('; ');
    for (let i = 0; i < cookies.length; i++) {
        const cookie = cookies[i];
        const [cookieName, cookieValue] = cookie.split('=');
        if (cookieName === name) {
            return decodeURIComponent(cookieValue);
        }
    }
    return null;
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

/**
 * 向設備發送是否具備生物辨識請求
 */
const requestDevHasBiometric = () =>{
	var checkDeviceResult = getDevicePlatform();
	if (checkDeviceResult == "android") {
		if (window.armyECApp != null) {
			window.armyECApp.reqDevHasBiometric();
		} else {
            returnPage();
        }
	} else if (checkDeviceResult == "ios") {
		if (window.webkit != null) {
			window.webkit.messageHandlers.reqDevHasBiometric.postMessage("pdEdit.devHasBiometric");
        } else {
            returnPage();
		}
	} else {
        returnPage();
	}
}

/**
 * 收到設備確認是否具備生物辨識回應
 */
window.responseDevHasBiometric = (hasBiometric) => {
    var result = Number(hasBiometric);
	console.log("result:" + result);
	if (result != "NaN" && result == 0) {
        requestDevHasRegistered();
	} else {
        requestDevHasKeySecy();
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
        } else {
            returnPage();
		}
	} else if (checkDeviceResult == "ios") {
		if (window.webkit != null) {
			window.webkit.messageHandlers.reqDevHasRegistered.postMessage("pdEdit.devHasRegistered");
        } else {
            returnPage();
		}
	} else {
		console.log("requestDevHasRegistered Nothing");
        returnPage();
	}
}

/**
 * 收到設備確認是否已註冊過生物辨識回應
 */
window.responseDevHasRegistered = (hasRegister) => {
    console.log("responseDevHasRegistered:" + hasRegister);
    var result = (hasRegister === 'true');
    if (result) {
        requestDeviceUpdateBiometric();
    } else {
		//console.log("設備尚未註冊生物辨識");
        requestDevHasKeySecy();
	}
}

/**
 * 向設備發送生物辨識註冊請求
 */
const requestDeviceUpdateBiometric = () => {
	var checkDeviceResult = getDevicePlatform();
	try {
		var token = getCookie("cookie_token");
		console.log("token:" + token);
		if (token == "" || token == undefined) {
			showErrorMessage("生物辨識註冊失敗，無法取得執行金鑰");
		} else {
			if (checkDeviceResult == "android") {
				if (window.armyECApp != null) {
					window.armyECApp.reqDevUpdateBiometric(token);
                } else {
                    returnPage();
				}
			} else if (checkDeviceResult == "ios") {
				if (window.webkit != null) {
					window.webkit.messageHandlers.reqDevUpdateBiometric.postMessage(token);
                } else {
                    returnPage();
				}
			} else {
                returnPage();
			}
		}
	} catch(error) {
		if (!isNetworkError(error)) {
		console.log(error);
		}
        returnPage();
	}
}

/**
 * 收到設備生物辨識註冊狀態變化回應
 */
window.responseDevChangeBio = () => {
	//console.log("update bio finish");
    returnPage();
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
            returnPage();
        }
	} else if (checkDeviceResult == "ios") {
		if (window.webkit != null) {
            window.webkit.messageHandlers.reqDevHasKeySecy.postMessage("pdEdit.devHasKeySecy");
		} else {
            returnPage();
        }
	} else {
		console.log("requestDevHasBiometric Nothing");
        returnPage();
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
		console.log("圖形辨識註冊失敗，設備尚未開啟其相關功能");
        returnPage();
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
		} else {
            returnPage();
        }
	} else if (checkDeviceResult == "ios") {
		if (window.webkit != null) {
			window.webkit.messageHandlers.reqDevHasKeySecyReg.postMessage("pdEdit.devHasKeySecyReg");
		} else {
            returnPage();
        }
	} else {
		console.log("requestDevHasBiometric Nothing");
        returnPage();
	}
}

/**
 * 收到設備確認是否已註冊過圖形辨識回應
 */
window.responseDevHasKeySecyReg = (hasKeySecyReg) => {
	var result = (hasKeySecyReg === 'true');
	console.log("hasKeySecyReg:" + result);
    if (result) {
        requestDeviceUpdateKeySec();
    } else {
		//console.log("設備尚未註冊圖形辨識");
        returnPage();
	}
} 

/**
 * 向設備發送圖形辨識註冊請求
 */
const requestDeviceUpdateKeySec = () => {
	var checkDeviceResult = getDevicePlatform();
	try {
		var token = getCookie("cookie_token");
		console.log("token:" + token);
		if (token == "" || token == undefined) {
			showErrorMessage("圖形辨識註冊失敗，無法取得執行金鑰");
		} else {
			if (checkDeviceResult == "android") {
				if (window.armyECApp != null) {
					window.armyECApp.reqDevUpdateKeySecy(token);
                } else {
                    returnPage();
				}
			} else if (checkDeviceResult == "ios") {
				if (window.webkit != null) {
					window.webkit.messageHandlers.reqDevKeySecyRegister.postMessage(token);
                } else {
                    returnPage();
				}
			} else {
				console.log("executeRegister Nothing");
                returnPage();
			}
		}
	} catch(error) {
		if (!isNetworkError(error)) {
		console.log(error);
		}
        returnPage();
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
	}
} 

/**
 * 收到設備生物辨識註冊狀態變化回應
 */
window.responseDevChangeKeySecy = () => {
	//console.log("update bio finish");
    returnPage();
} 

</script>
<style scoped>
.container,input{
    background-color:rgb(234,235,235);
}
.row-pw {
    position: relative;
}
.toggle-pw {
    position: absolute;
    width: 25px;
    height: 25px;
    right: 2.5rem;
    padding: 0;
    background-color: transparent;
}
.toggle-pw img {
    max-height: 25px;
    max-width: 20px;
}
</style>