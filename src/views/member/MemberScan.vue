<template>
	<LayoutWeb :active="4" pageTitle="掃描QR Code" :showGoBack="true">
		<div class="container-fluid px-3 py-3">
			<div class="alert alert-info small" v-if="showPlaceholder">
				QR Code 掃描功能 (MemberScan)。<br>
				點擊下方按鈕即可開啟裝置的 QR Code 掃描器，掃描後結果會顯示在此頁面上。<br>
				此功能不需要登入即可使用。
			</div>

			<div class="camera-section" v-if="isCameraSupported">
				<div v-if="!streaming" class="text-center my-4">
					<button class="btn btn-primary btn-sm" @click="startCamera">開啟相機</button>
				</div>
				<div v-else class="video-wrapper">
					<video ref="video" playsinline autoplay muted></video>
					<!-- 隱藏 canvas 可供後續擷取影像做辨識使用 -->
					<canvas ref="canvas" class="d-none"></canvas>
					<div class="overlay">影像擷取中 (尚未解析 QR)</div>
				</div>
			</div>
			<div v-else class="text-muted small">此瀏覽器不支援相機存取 (MediaDevices.getUserMedia)。</div>

			<div v-if="scanResult" class="mt-3">
				<h6 class="fw-bold">掃描結果 (示意)</h6>
				<code class="d-block bg-light p-2">{{ scanResult }}</code>
			</div>

			<!-- QR Code 掃描按鈕 -->
			<div class="text-center mt-4">
				<button class="btn btn-success btn-sm" @click="requestDevScanQRCode(1)">
					<i class="fas fa-qrcode me-2"></i>開始掃描 QR Code
				</button>
			</div>
		</div>
	</LayoutWeb>
</template>

<script setup>
// 占位元件：提供後續導入 QR 掃描功能的骨架
import { ref, onBeforeUnmount, inject } from 'vue'
import LayoutWeb from '@/components/LayoutWeb.vue'
import { getDevicePlatform } from '@/assets/js/common.js'

const showPlaceholder = true
const video = ref(null)
const canvas = ref(null)
const streaming = ref(false)
const scanResult = ref('') // 之後可放解析結果
let streamHandle = null

// 注入需要的函數和變數
const showErrorMessage = inject('showErrorMessage')
const showSuccessMessage = inject('showInfoMessage')

// 代理人相關變數（不需要登入版本）
const tempAddAgent = ref({
    memberDataAuthorization: "",
    sort: 0
})

/**
     * 向設備發送掃描QR Code請求 (不需要登入版本)
     */
    const requestDevScanQRCode = (sortValue) => {
        console.log('requestDevScanQRCode called with sortValue:', sortValue);
        
        tempAddAgent.value.sort = sortValue;
        
        console.log('tempAddAgent after setting:', tempAddAgent.value);
        
        var checkDeviceResult = getDevicePlatform();
        console.log('Device platform:', checkDeviceResult);
        
        if (checkDeviceResult == "android") {
            if (window.armyECApp != null) {
                console.log('Calling Android QR scanner');
                window.armyECApp.reqDevScanQRCode();
            } else {
                showErrorMessage("此功能僅限手機或平板使用");
                clearTempAddAgentDate();
            }
        } else if (checkDeviceResult == "ios") {
            console.log("device is ios");
            if (window.webkit != null) {
                console.log('Calling iOS QR scanner');
                window.webkit.messageHandlers.reqDevScanQRCode.postMessage("userAgent.devScanQRCode");
            } else {
                showErrorMessage("此功能僅限手機或平板使用");
                clearTempAddAgentDate();
            }
        } else {
            console.log('Non-mobile platform detected');
            showErrorMessage("此功能僅限手機或平板使用");
            clearTempAddAgentDate();
        }
    }

	/**
     * 收到設備掃描QR Code結果回應 (不需要登入版本)
     */
    window.responseDevScanResult = async (qrCodeValue) => {
        console.log("---------------- qrCodeValue:" + qrCodeValue);
        console.log("---------------- tempAddAgent.sort:" + tempAddAgent.value.sort);
        
        tempAddAgent.value.memberDataAuthorization = qrCodeValue;
        
        // 將掃描結果顯示在頁面上
        scanResult.value = qrCodeValue;
        
        // 顯示成功訊息
        showSuccessMessage("QR Code 掃描成功！掃描結果：" + qrCodeValue, function(){
            // 可以在這裡添加其他處理邏輯
            console.log("QR Code scan completed");
        });
        
        clearTempAddAgentDate();
    }

// 清除臨時代理人資料
const clearTempAddAgentDate = () => {
    tempAddAgent.value.memberDataAuthorization = "";
    tempAddAgent.value.sort = 0;
}

const isCameraSupported = !!(navigator.mediaDevices && navigator.mediaDevices.getUserMedia)

const startCamera = async () => {
	if (!isCameraSupported || streaming.value) return
	try {
		streamHandle = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' } })
		if (video.value) {
			video.value.srcObject = streamHandle
			streaming.value = true
		}
	} catch (err) {
		console.error('無法啟動相機', err)
	}
}

onBeforeUnmount(() => {
	if (streamHandle) {
		streamHandle.getTracks().forEach(t => t.stop())
	}
})
</script>

<style scoped>
.video-wrapper {
	position: relative;
	width: 100%;
	max-width: 480px;
	margin: 0 auto;
	border: 2px solid #222;
	border-radius: 8px;
	overflow: hidden;
	background: #000;
}
video {
	width: 100%;
	display: block;
}
.overlay {
	position: absolute;
	left: 0; right: 0; bottom: 0;
	background: rgba(0,0,0,0.5);
	color: #fff;
	padding: 4px 8px;
	font-size: 0.8rem;
	text-align: center;
}
</style>
