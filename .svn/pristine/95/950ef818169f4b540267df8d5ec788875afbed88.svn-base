<template>
    <LayoutWeb>
        <div class="page">
			<div class="page-title">{{ pageTitle }}</div>

            <div class="ecpay" v-if="paymentMethod == 'ecpay'">
                <!-- <iframe :src="ecpayIframeSrc"></iframe> -->
                信用卡付款交易確認中...
                <form id="ecpay-form" v-bind:action="ecpayServerUrl" method="POST" enctype="application/x-www-form-urlencoded">
                    <input v-for="(value, key) in ecpayForm" :key="key" type="hidden" :name="key" :value="value" />
                </form>
            </div>

            <div class="linepay" v-if="paymentMethod == 'linepay'">
                使用 LINE Pay 交易確認中...
            </div>

            <div class="linepay" v-if="paymentMethod == 'icashpay'">
                使用 iCash Pay 交易確認中...
            </div>
        </div>
    </LayoutWeb>
</template>

<script setup>
import { inject, ref, onMounted, watch } from 'vue';

import LayoutWeb from "@/components/LayoutWeb.vue";
import { useRoute } from 'vue-router';
import axios from 'axios';
import $ from 'jquery'
import { getDevicePlatform } from '@/assets/js/common.js';

const isNetworkError = inject('isNetworkError');
const token = inject('token');
const router = inject('router');
const showErrorMessage = inject("showErrorMessage");
const route = useRoute();
const paymentMethod = ref('');
const orderNo = ref('');
const pageTitle = ref('');
// const ecpayIframeSrc = ref('');
const ecpayServerUrl = ref('');
const ecpayForm = ref(null);

onMounted(() => {
	paymentMethod.value = route.params.paymentMethod;
    orderNo.value = route.params.orderNo;
    if ((paymentMethod.value == 'ecpay')) {
        pageTitle.value = '信用卡付款';
        // getEcpayToken();
        getEcpayCheckOut();
    } else if (paymentMethod.value == 'linepay') {
        pageTitle.value = 'LINE Pay';
        linePayRequest();
    } else if (paymentMethod.value == 'icashpay') {
        pageTitle.value = 'iCash Pay';
        iCashPayCreateOrder();
    } else {
        goHome();
    }
});

const goHome = ()=>{
    router.push({name:"main"});
};

// 站內付2.0
// const getEcpayToken = () => {
//     axios.post("/api/public/ecpay/get-token", {
//         apiToken: token,
//         orderNo: orderNo.value,
//         device: getDevicePlatform()
//     }).then((response)=>{
//         if (response.status==200) {
//             var res = response.data;
//             switch (res.code) {
//             case 0:
//                 ecpayIframeSrc.value = "ecpay.html?token=" + encodeURIComponent(res.token) + "&orderNo=" + orderNo.value + "&merchantTradeNo=" + res.merchantTradeNo;
//                 window.showErrorMessage = showErrorMessage;
//                 window.showErrorMessageThenToDetail = (message) => {
//                     showErrorMessage(message, () => {}, () => {
//                         router.push({name:"orderDetail", query: { orderNo: orderNo.value}});
//                     });
//                 };
//                 window.reloadEcpay = () => {
//                     getEcpayToken();
//                 };
//                 break;
//             case -1:
//             case -2:
//             case -3:
//             case -4:
//                 goHome();
//                 break;
//             case -9:
//                 showErrorMessage("信用卡付款功能初始化失敗，請於訂單明細頁面重新付款", () => {}, () => {
//                     router.push({name:"orderDetail", query: { orderNo: orderNo.value}});
//                 });
//                 break;
//             default:
//             }
//         }
//     }).catch(function (error) {
//         if (!isNetworkError(error)) {
//             console.log("fail");
//             console.log(error);
//         }
//     });
// }
const getEcpayCheckOut = () => {
    var device = getDevicePlatform();
    if ('ios' === device.toLowerCase() || 'android' === device.toLowerCase()) {
        axios.post("/api/public/ecpay/aio/encrypt", {
            apiToken: token,
            orderNo: orderNo.value,
            device: device
        }).then((response)=>{
            var res = response.data;
            if (res.code == 0) {
                let url = location.protocol + "//" + location.hostname;
                if (location.port) {
                    url += ":" + location.port;
                }
                url += "/app/aio-ecpay.html?val=" + encodeURIComponent(res.value);
                if ('ios' === device.toLowerCase()) {
                    window.webkit.messageHandlers.reqDevOpenLinePay.postMessage(url);
                } else {
                    window.armyECApp.reqDevOpenLinePay(url);
                }
                window.history.go(-1);
                // location.href = "aio-ecpay.html?val=" + encodeURIComponent(res.value);
                // window.history.go(-1);
            }
        }).catch(function (error) {
            if (!isNetworkError(error)) {
                console.log("fail");
                console.log(error);
            }
        });
    } else {
        axios.post("/api/public/ecpay/aio/check-out", {
            apiToken: token,
            orderNo: orderNo.value,
            device: device
        }).then((response)=>{
            var res = response.data;
            if (res.code == 0) {
                ecpayServerUrl.value = res.serverUrl;
                ecpayForm.value = res.parameters;
            }
        }).catch(function (error) {
            if (!isNetworkError(error)) {
                console.log("fail");
                console.log(error);
            }
        });
    }
};

// eslint-disable-next-line no-unused-vars
watch(ecpayForm, (newForm, oldForm) => {
    //console.log("QQQQ", newForm);
    if (newForm) {
        console.log("submit", $);
        setTimeout(() => {
            $("#ecpay-form").submit();
        }, 500);
    }
})

const linePayRequest = () => {
    var verifyDevice = getDevicePlatform();
    axios.post("/api/public/linepay/create-order", {
        apiToken: token,
        orderNo: orderNo.value,
        verifyDevice: verifyDevice
    }).then((response)=>{
        if (response.status==200) {
            var res = response.data;
            switch (res.code) {
            case 0:
                console.log('create line pay order success');
                console.log('paymentWebUrl:' + res.paymentWebUrl);
                console.log('paymentAppUrl:' + res.paymentAppUrl);

                 // 接Sandbox只能用web的url，換成正式環境要註解
                var url = res.paymentWebUrl;
                console.log('verifyDevice: ' + verifyDevice);
                if (verifyDevice == "android") {
                    url = res.paymentAppUrl;
                }
    
                console.log('use url is: ' + url);
                if (verifyDevice == "android" && window.armyECApp != null) {
                    window.armyECApp.reqDevOpenLinePay(url);
                    window.history.go(-1);
                    break;
                } else if (verifyDevice == "ios" && window.webkit != null) {
                    window.webkit.messageHandlers.reqDevOpenLinePay.postMessage(url);
                    window.history.go(-1);
                    break;
                }
                
                // 在父頁面中打開子頁面
                var childWindow = window.open(url);

                // 在接收到子頁面的訊息後執行導頁和子頁面關閉操作
                window.addEventListener('message', function(event) {
                    if (event.origin !== window.location.origin)
                        return;

                    if (event.data.redirectUrl) {
                        console.log('Received message from child page.');
                        // 執行導頁操作
                        window.location.href = event.data.redirectUrl;

                        // 關閉子頁面
                        childWindow.close();
                    }
                });

                break;
            case -1:
            case -2:
            case -3:
            case -4:
                goHome();
                break;
            case -9:
                showErrorMessage(res.message);
                break;
            default:
            }
        }
    }).catch(function (error) {
        if (!isNetworkError(error)) {
            console.log("fail");
            console.log(error);
        }
    });
}

// const iCashPayCreateOrder = () => {
//     var verifyDevice = getDevicePlatform();
//     axios.post("/api/public/icashpay/create-order", {
//         apiToken: token,
//         orderNo: orderNo.value,
//         verifyDevice: verifyDevice
//     }).then((response)=>{
//         if (response.status==200) {
//             var res = response.data;
//             switch (res.code) {
//             case 0:
//                 console.log('create iCashPay order success');
//                 console.log('iCashWebUrl:' + res.iCashWebUrl);
//                 console.log('iCashAppUrl:' + res.iCashAppUrl);

//                  // 接Sandbox只能用web的url，換成正式環境要註解
//                 var url = res.iCashWebUrl;
//                 console.log('verifyDevice: ' + verifyDevice);
//                 if (verifyDevice == "android") {
//                     url = res.iCashAppUrl;
//                 }
    
//                 console.log('use url is: ' + url);
//                 if (verifyDevice == "android" && window.armyECApp != null) {
//                     window.armyECApp.reqDevOpenLinePay(url);
//                     window.history.go(-1);
//                     break;
//                 } else if (verifyDevice == "ios" && window.webkit != null) {
//                     window.webkit.messageHandlers.reqDevOpenLinePay.postMessage(url);
//                     window.history.go(-1);
//                     break;
//                 }
                
//                 // 在父頁面中打開子頁面
//                 var childWindow = window.open(url);

//                 // 在接收到子頁面的訊息後執行導頁和子頁面關閉操作
//                 window.addEventListener('message', function(event) {
//                     if (event.origin !== window.location.origin)
//                         return;

//                     if (event.data.redirectUrl) {
//                         console.log('Received message from child page.');
//                         // 執行導頁操作
//                         window.location.href = event.data.redirectUrl;

//                         // 關閉子頁面
//                         childWindow.close();
//                     }
//                 });

//                 break;
//             case -1:
//             case -2:
//             case -3:
//             case -4:
//                 goHome();
//                 break;
//             case -9:
//                 showErrorMessage(res.message);
//                 break;
//             default:
//             }
//         }
//     }).catch(function (error) {
//         if (!isNetworkError(error)) {
//             console.log("fail:", error);
//         }
//     });
// }

const iCashPayCreateOrder = () => {
    var verifyDevice = getDevicePlatform();
    if ('ios' === verifyDevice.toLowerCase() || 'android' === verifyDevice.toLowerCase()) {
        axios.post("/api/public/icashpay/exec-encrypt", {
            apiToken: token,
            orderNo: orderNo.value,
            verifyDevice: verifyDevice
        }).then((response)=>{
            var res = response.data;
            if (res.code == 0) {
                let url = location.protocol + "//" + location.hostname;
                if (location.port) {
                    url += ":" + location.port;
                }
                url += "/app/pay-with-icash.html?val=" + encodeURIComponent(res.value);
                if ('ios' === verifyDevice.toLowerCase()) {
                    window.webkit.messageHandlers.reqDevOpenLinePay.postMessage(url);
                } else {
                    window.armyECApp.reqDevOpenLinePay(url);
                }
                window.history.go(-1);
            }
        }).catch(function (error) {
            if (!isNetworkError(error)) {
                console.log("fail");
                console.log(error);
            }
        });
    } else {
        axios.post("/api/public/icashpay/create-order", {
            apiToken: token,
            orderNo: orderNo.value,
            verifyDevice: verifyDevice
        }).then((response)=>{
            if (response.status==200) {
                var res = response.data;
                switch (res.code) {
                case 0:
                    console.log('create iCashPay order success');
                    var url = res.iCashWebUrl;
                    var childWindow = window.open(url);
                    // 在接收到子頁面的訊息後執行導頁和子頁面關閉操作
                    window.addEventListener('message', function(event) {
                        if (event.origin !== window.location.origin)
                            return;
                        if (event.data.redirectUrl) {
                            console.log('Received message from child page.');
                            window.location.href = event.data.redirectUrl;  // 執行導頁操作
                            childWindow.close();    // 關閉子頁面
                        }
                    });
                    break;
                case -1:
                case -2:
                case -3:
                case -4:
                    goHome();
                    break;
                case -9:
                    showErrorMessage(res.message);
                    break;
                default:
                }
            }
        }).catch(function (error) {
            if (!isNetworkError(error)) {
                console.log("fail:", error);
            }
        });
    }
}
</script>

<style scoped>
.ecpay {
    background-color: #ffffff;
    padding: 1.5rem 1rem;
}
.ecpay iframe {
    width: 100%;
    height: calc(100vh - 325px);
}
.linepay {
    display: flex;
    justify-content: center;
    align-items: center;
    height: calc(100vh - 325px);
    font-size: 20px;
}
</style>