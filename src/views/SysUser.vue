<template>
	<LayoutWeb :active="4" pageTitle="會員專區" :showGoBack="true" :goBackRoute="{ name: 'main' }">
		<div class="mb-3 container-fluid">
			<div class="d-flex">
				<div class="me-3 flex-grow-1">
					<div class="mb-3">
						<div class="font-size-14 fw-semibold">
							個人代碼
							<img src="@/assets/img/icon/eye-fill.svg" class="icon-eye" alt="" v-if="isView" @click="changeIsView">
							<img src="@/assets/img/icon/eye-slash-fill.svg" class="icon-eye" alt="" v-else @click="changeIsView">
						</div>
						<div class="font-size-18">{{ isView ? userInfo.militaryNumber : maskCode(userInfo.militaryNumber) }}</div>
					</div>
					<div class="mb-3">
						<div class="font-size-14 fw-semibold">{{ 3 === userInfo.memberTypeCode ? '姓名' : '暱稱' }}</div>
						<div class="font-size-18">{{ 3 === userInfo.memberTypeCode ? userInfo.userName : userInfo.nickName }}</div>
					</div>
				</div>
				<div id="memberQRCode" class="text-center">
					<div class="image-item" @click="ProductionQRCode" role="button">
						<img src="@/assets/img/icon/qr-code.svg" alt="QRCode" />
						<div class="font-size-14 fw-semibold">點擊顯示條碼</div>
					</div>
				</div>
			</div>
		</div>
		<div id="discount" class="mb-3 container-fluid">
			<div class="h-100 g-2 row row-cols-4 align-items-center">
				<div class="text-center">
					<div class="image-item" @click="$router.push({ name: 'userPoint' })" role="button">
						<img src="@/assets/img/icon/points.svg" class="mb-2" alt="核配點數" />
						<div class="mb-2 font-size-14 fw-semibold">核配點數</div>
						<div class="font-size-24 fw-semibold text-primary">{{ userInfo.availableMilitaryPoints ?? 0 }}</div>
					</div>
				</div>
				<div class="text-center">
					<div class="image-item" @click="$router.push({ name: 'userVoucher' })" role="button">
						<img src="@/assets/img/icon/voucher.svg" class="mb-2" alt="購物金" />
						<div class="mb-2 font-size-14 fw-semibold">購物金</div>
						<div class="font-size-24 fw-semibold text-primary">{{ userInfo.availableVoucher ?? 0 }}</div>
					</div>
				</div>
				<div class="text-center">
					<div class="image-item" @click="$router.push({ name: 'userBonus' })" role="button">
						<img src="@/assets/img/icon/reward-points.svg" class="mb-2" alt="紅利點數" />
						<div class="mb-2 font-size-14 fw-semibold">紅利點數</div>
						<div class="font-size-24 fw-semibold text-primary">{{ userInfo.availableBonus ?? 0 }}</div>
					</div>
				</div>
				<div class="text-center">
					<div class="image-item">
						<img src="@/assets/img/icon/coupon.svg" class="mb-2" alt="優惠券" />
						<div class="mb-2 font-size-14 fw-semibold">優惠券</div>
						<div class="font-size-24 fw-semibold text-primary">0</div>
					</div>
				</div>
			</div>
		</div>
		<div id="feature" class="mb-3 container-fluid">
			<div class="gx-2 gy-3 row row-cols-4">
				<div class="text-center">
					<div class="image-item" @click="$router.push({ name: 'orderList' })" role="button">
						<img src="@/assets/img/navy/newLIST.png" alt="訂單查詢" />
					</div>
				</div>
				<div class="text-center">
					<div class="image-item" @click="$router.push({ name: 'FavoritesList' })" role="button">
						<img src="@/assets/img/navy/newFavoriteProduct.png" alt="追蹤商品" />
					</div>
				</div>
				<div class="text-center">
					<div class="image-item" @click="$router.push({ name: 'userAgent' })" role="button">
						<img src="@/assets/img/navy/newAgent.png" alt="常用代領人" />
					</div>
				</div>
				<div class="text-center">
					<div class="image-item" @click="$router.push({ name: 'memberNotification' })" role="button">
						<img src="@/assets/img/navy/newNotification.png" alt="訊息" />
					</div>
				</div>
				<div class="text-center">
					<div class="image-item" @click="$router.push({ name: 'userInfo' })" role="button">
						<img src="@/assets/img/navy/newUserdata.png" alt="會員資料" />
					</div>
				</div>
				<div class="text-center">
					<div class="image-item" @click="$router.push({ name: 'userClothingSize' })" role="button">
						<img src="@/assets/img/navy/newBodydata.png" alt="身型資料" />
					</div>
				</div>
				<div class="text-center">
					<div class="image-item" @click="$router.push({ name: 'StoreList' })" role="button">
						<img src="@/assets/img/navy/newLocation.png" alt="服務據點" />
					</div>
				</div>
				<div class="text-center">
					<div class="image-item" @click="$router.push({ name: 'caseRecord' })" role="button">
						<img src="@/assets/img/navy/newService.png" alt="聯繫客服" />
					</div>
				</div>
				<div class="text-center">
					<div v-if="3 !== userInfo.memberTypeCode && 1 == DependentSettings" class="image-item" @click="$router.push({ name: 'userFamily' })" role="button">
						<img src="@/assets/img/navy/newFamily.png" alt="眷屬設定" />
					</div>
				</div>
				<div class="text-center">
					<div class="image-item" @click="$router.push({ name: 'appScoreAdd' })" role="button">
						<img src="@/assets/img/navy/newAPPexperience.png" alt="APP體驗" />
					</div>
				</div>
				<div class="text-center">
					<div class="image-item" @click="$router.push({ name: 'locationScoreAdd' })" role="button">
						<img src="@/assets/img/navy/newLocationexperience.png" alt="門市體驗" />
					</div>
				</div>
				<div class="text-center">
					<div class="image-item" @click="$router.push({ name: 'productWish' })" role="button">
						<img src="@/assets/img/navy/newWish.png" alt="心願商品" />
					</div>
				</div>
			</div>
		</div>
		<div id="quickLogin" class="container-fluid">
			<div class="mb-3 pb-2 border-bottom border-2 font-size-14 fw-semibold">快速登入</div>
			<div class="g-2 row row-cols-4">
				<div class="text-center">
					<div class="image-item" :class="{ 'active': checkDeviceIsRegistied }" @click="checkDeviceIsRegistied ? requestDevUnregister : requestDevHasBiometric" role="button">
						<img src="@/assets/img/icon/face-id.svg" alt="Biometric" />
						<div>{{ checkDeviceIsRegistied ? '已' : '未' }}啟用</div>
					</div>
				</div>
				<div class="text-center">
					<div class="image-item" :class="{ 'active': checkDeviceKeySecyRegistied }" @click="checkDeviceKeySecyRegistied ? requestDevKeySecyUnregister : requestDevHasKeySecy" role="button">
						<img src="@/assets/img/icon/vaptcha.svg" alt="Pattern" />
						<div>{{ checkDeviceKeySecyRegistied ? '已' : '未' }}啟用</div>
					</div>
				</div>
			</div>
		</div>
		<!--登入彈出式視窗 -->
		<div v-if="isShowLogin">
			<LoginView>
			</LoginView>
		</div>
		<!--Modal-->
		<div id="memberQRCodeModal" class="modal fade" data-bs-keyboard="false" tabindex="-1">
			<div class="modal-dialog modal-dialog-centered" data-bs-dismiss="modal">
				<div class="modal-content">
					<div class="modal-header justify-content-center bg-primary">
						<h5 class="modal-title text-white">會員條碼</h5>
					</div>
					<div class="modal-body">
						<div class="text-center">
							<QrcodeVue class="mw-100" :value="QRCodeValue" :size="300" level="H" />
							<div>此條碼&nbsp;{{ formattedTime }}&nbsp;內有效</div>
						</div>
					</div>
				</div>
			</div>
		</div>
	</LayoutWeb>
</template>

<script setup>
import LayoutWeb from "@/components/LayoutWeb.vue";
import {ref,inject, onMounted, onBeforeUnmount} from 'vue';
import QrcodeVue from 'qrcode.vue'
import { getModal, getDevicePlatform } from '@/assets/js/common.js';

const showErrorMessage = inject('showErrorMessage');
const axios = inject('axios');
const shared = inject('shared');
const token = inject('token');
const isNetworkError = inject('isNetworkError');
const isRun = ref(false);
const isView = ref(false);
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
    availableMilitaryPoints: "",
	availableBonus: "",
});

//取得會員資料
const getInfo = async() => {
	userInfo.value = shared.userInfo;
}

const maskCode = (value)=> {
	if (value === undefined || value == null) {
		return "";
	} else {
		let prefix = value.substring(0, 3);
		let profix = value.substring(value.length-3, value.length);
		let mask = '';
		for(let i = 0; i < value.length-6; i++){
			mask = mask + '*';
		}

		return prefix + mask + profix;
	}
}

const QRCodeValue = ref("");//QRCode的值
let countDownTime = ref();//QRCode有效時間
let timer;//驗證碼的到計時
const ProductionQRCode = async()=>{
	if(isRun.value){
		return;
	}
	isRun.value=true;
	try{
		const response = await axios.post("/api/public/member/user/authorizationNo",{apiToken: token});
		QRCodeValue.value = response.data.AuthNo;
		const countDownEndTime = response.data.expiredTime;
		// console.log(QRCodeValue);
		countDownTime = new Date(countDownEndTime);
		timer = setInterval(countDown,1000);
	}catch(error){
		if (!isNetworkError(error)) {
		console.log('API 請求失敗', error);
		}
	}
	isRun.value=false;
	getModal('memberQRCodeModal').show();
}

//QRCode倒數計時
const formattedTime = ref([]);
const countDown = ()=>{
	const now = new Date();
	const timeDiff = countDownTime - now;
	const minutes = Math.floor(timeDiff / 1000 / 60);
	const seconds = Math.floor((timeDiff / 1000) % 60);
    formattedTime.value = `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
    if (timeDiff < 0) {
		getModal('memberQRCodeModal').hide();
    }
}

onBeforeUnmount(() => {
    clearInterval(timer);
})

const isShowLogin = ref(true);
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

onMounted(() => {
	window.localStorage.removeItem('anchorProductId');
	//強制判斷要加入會員
	const cookieToken = getCookie("cookie_token");
	//console.log(cookieToken);
	if(cookieToken != null){
		isShowLogin.value = false;
	}
	
	getInfo();
	window.currentLoginInfo = shared.loginInfo;
	requestDevHasRegistered();
	requestDevHasKeySecyReg();
	getDependentSettings();

	document.getElementById('memberQRCodeModal').addEventListener('hidden.bs.modal', () => {
		clearInterval(timer);
	});
});

//是否開啟眷屬設定
const DependentSettings = ref(0);

const getDependentSettings = async()=>{
	try{
		const response = await axios.post("/api/public/member/getDependentSettings" );
		// console.log(response.data);
		if(response != null && response.data.success){
			DependentSettings.value = response.data.data.value;
		}else{
			showErrorMessage(response.data.message);
		}
	}catch(error){
        if (!isNetworkError(error)) {
        console.log("api請求失敗", error)
        }
    }
}

const checkDeviceIsRegistied = ref(false);		// 判斷設備是否已註冊過生物辨識
const checkDeviceKeySecyRegistied = ref(false);		// 判斷設備是否已註冊過圖形辨識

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
			window.webkit.messageHandlers.reqDevHasRegistered.postMessage("sysUser.devHasRegistered");
		}
	}
}

/**
 * 收到設備確認是否已註冊過生物辨識回應
 */
window.responseDevHasRegistered = (hasRegister) => {
    var result = (hasRegister === 'true');
	checkDeviceIsRegistied.value = result;
}

/**
 * 向設備發送是否具備生物辨識請求
 */
const requestDevHasBiometric = () =>{
	var checkDeviceResult = getDevicePlatform();
	if (checkDeviceResult == "android") {
		if (window.armyECApp != null) {
			window.armyECApp.reqDevHasBiometric();
		}
	} else if (checkDeviceResult == "ios") {
		if (window.webkit != null) {
			window.webkit.messageHandlers.reqDevHasBiometric.postMessage("sysUser.devHasBiometric");
		}
	}
}

/**
 * 收到設備確認是否具備生物辨識回應
 */
window.responseDevHasBiometric = (hasBiometric) => {
	var result = Number(hasBiometric);
	console.log("result:" + result);
	if (result != "NaN") {
		switch (result) {
			case 0:
				requestDevRegister();
				break;
			case -1:
				showErrorMessage("生物辨識註冊失敗，設備尚未註冊任何生物辨識資訊");
				break;
			case -2:
				showErrorMessage("生物辨識註冊失敗，生物辨識硬體暫不可使用，請稍後再試");
				break;
			default:
				showErrorMessage("生物辨識註冊失敗，設備無生物辨識相關硬體或功能");
				break;
		}
    } else {
		showErrorMessage("生物辨識註冊失敗，設備無生物辨識相關硬體或功能");
	}
} 

/**
 * 向設備發送生物辨識註冊請求
 */
const requestDevRegister = () => {
	var checkDeviceResult = getDevicePlatform();
	try {
		var token = getCookie("cookie_token");
		console.log("token:" + token);
		if (token == "" || token == undefined) {
			showErrorMessage("生物辨識註冊失敗，無法取得執行金鑰");
		} else {
			if (checkDeviceResult == "android") {
				if (window.armyECApp != null) {
					window.armyECApp.reqDevRegister(token);
				}
			} else if (checkDeviceResult == "ios") {
				if (window.webkit != null) {
					window.webkit.messageHandlers.reqDevRegister.postMessage(token);
				}
			}
		}
	} catch(error) {
		if (!isNetworkError(error)) {
		console.log(error)
		}
	}
}

/**
 * 向設備發送生物辨識註銷請求
 */
const requestDevUnregister = () => {
	var checkDeviceResult = getDevicePlatform();
	if (checkDeviceResult == "android") {
		if (window.armyECApp != null) {
			window.armyECApp.reqDevUnregister();
		}
	} else if (checkDeviceResult == "ios") {
		if (window.webkit != null) {
			window.webkit.messageHandlers.reqDevUnregister.postMessage("sysUser.devUnregister");
		}
	}
}

/**
 * 收到設備生物辨識註冊狀態變化回應
 */
window.responseDevChangeBio = () => {
	requestDevHasRegistered();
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
			window.webkit.messageHandlers.reqDevHasKeySecyReg.postMessage("sysUser.devHasKeySecyReg");
		}
	}
}

/**
 * 收到設備確認是否已註冊過圖形辨識回應
 */
window.responseDevHasKeySecyReg = (hasKeySecyReg) => {
	var result = (hasKeySecyReg === 'true');
	console.log("hasKeySecyReg:" + result);
	checkDeviceKeySecyRegistied.value = result;
} 

/**
 * 向設備發送是否具備圖形辨識請求
 */
const requestDevHasKeySecy = () =>{
	var checkDeviceResult = getDevicePlatform();
	if (checkDeviceResult == "android") {
		if (window.armyECApp != null) {
			window.armyECApp.reqDevHasKeySecy();
		}
	} else if (checkDeviceResult == "ios") {
		if (window.webkit != null) {
            window.webkit.messageHandlers.reqDevHasKeySecy.postMessage("sysUser.devHasKeySecy");
		}
	}
}

/**
 * 收到設備確認是否具備圖形辨識回應
 */
window.responseDevHasKeySecy = (hasKeySecy) => {
	var result = (hasKeySecy === 'true');
	console.log("hasKeySecy:" + result);
	if (result) {
		requestDevKeySecyRegister();
	} else {
		showErrorMessage("圖形辨識註冊失敗，設備尚未開啟其相關功能");
	}
} 

/**
 * 向設備發送圖形辨識註冊請求
 */
const requestDevKeySecyRegister = () => {
	var checkDeviceResult = getDevicePlatform();
	try {
		var token = getCookie("cookie_token");
		console.log("token:" + token);
		if (token == "" || token == undefined) {
			showErrorMessage("生物辨識註冊失敗，無法取得執行金鑰");
		} else {
			if (checkDeviceResult == "android") {
				if (window.armyECApp != null) {
					window.armyECApp.reqDevKeySecyRegister(token);
				}
			} else if (checkDeviceResult == "ios") {
				if (window.webkit != null) {
					window.webkit.messageHandlers.reqDevKeySecyRegister.postMessage(token);
				}
			} else {
				console.log("executeRegister Nothing");
			}
		}
	} catch(error) {
		if (!isNetworkError(error)) {
			console.log(error)
		}
	}
}

/**
 * 向設備發送生物辨識註銷請求
 */
const requestDevKeySecyUnregister = () => {
	var checkDeviceResult = getDevicePlatform();
	if (checkDeviceResult == "android") {
		if (window.armyECApp != null) {
			window.armyECApp.reqDevKeySecyUnregister();
		}
	} else if (checkDeviceResult == "ios") {
		if (window.webkit != null) {
			window.webkit.messageHandlers.reqDevKeySecyUnregister.postMessage("sysUser.devKeySecyUnregister");
		}
	} else {
		console.log("Nothing");
	}
}

/**
 * 收到設備圖形辨識註冊狀態變化回應
 */
window.responseDevChangeKeySecy = () => {
	requestDevHasKeySecyReg();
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

function changeIsView() {
    isView.value = !isView.value;
}
</script>

<style scoped>
#memberQRCode .image-item {
	color: #AAAAAA;
}

#discount {
	height: 9.375rem;
	background: #F9F9F9;
}

#feature .image-item {
	width: 4.75rem;
	border-radius: var(--bs-border-radius);
	box-shadow: 0 0 0.25rem #00000026;
}

#quickLogin .image-item {
	width: 4rem;
	font-size: 0.75rem;
	color: #C4C4C4;
}

#quickLogin .image-item.active {
	color: var(--bs-primary);
}

#quickLogin .image-item.active>img {
	filter: invert(42%) sepia(66%) saturate(378%) hue-rotate(121deg) brightness(95%) contrast(95%);
}
.icon-eye {
    width: 16px;
    margin-bottom: 5px;
}
</style>