<template>
	<LayoutWeb :active="3" pageTitle="結帳" :showGoBack="true">
		<div class="page">
			<div class="info-block">
				<div class="block-title">發票資訊</div>
				<div v-if="paymentInfo.result == 0" class="block-content">
					<div class="row mb-3">
						<label class="col-12 form-check-label form-font text-nowrap">
							(本訂單無須開立發票)
						</label>
					</div>
				</div>
				<div v-if="paymentInfo.result != 0" class="block-content">
					<div class="row mb-3">
						<label class="col-4 form-check-label form-font text-nowrap">
							<input class="form-check-input" type="radio" name="invoiceType" value="1" v-model="orderForm.invoiceType" :disabled="paymentInfo.result == 0" />
							個人發票
						</label>
						<!-- <label class="col-4 form-check-label form-font text-nowrap">
							<input class="form-check-input" type="radio" name="invoiceType" value="1" v-model="orderForm.invoiceType" :disabled="paymentInfo.result == 0" />
							會員載具
						</label> -->
					</div>

					<div class="row mb-1">
						<label class="col form-font">
							<input class="form-check-input" type="radio" name="invoiceType" value="3" v-model="orderForm.invoiceType" :disabled="paymentInfo.result == 0" />
							手機載具
						</label>
					</div>
					<div class="row mb-3">
						<div class="col" style="padding-left: 35px;">
							<input type="text" class="form-control form-control-checkout" aria-label="請輸入載具條碼" v-model="orderForm.invoiceMobileCarrierNumber" 
								@change="orderForm.invoiceMobileCarrierNumber = orderForm.invoiceMobileCarrierNumber.toUpperCase().trim()" :disabled="orderForm.invoiceType != 3">
						</div>
					</div>

					<div class="row mb-1">
						<label class="col form-font">
							<input class="form-check-input" type="radio" name="invoiceType" value="2" v-model="orderForm.invoiceType" :disabled="paymentInfo.result == 0" />
							公司戶用
						</label>
					</div>
					<div class="row mb-1">
						<label for="invoice-company-name" class="col-auto col-form-label">公司名稱</label>
						<div class="col">
							<input type="text" id="invoice-company-name" class="form-control form-control-checkout" aria-label="請輸入公司名稱" v-model="orderForm.invoiceTitle" :disabled="orderForm.invoiceType != 2" />
						</div>
					</div>
					<div class="row mb-3">
						<label for="recipient-name" class="col-auto col-form-label">統一編號</label>
						<div class="col">
							<input type="text" id="invoice-" class="form-control form-control-checkout" aria-label="請輸入統一編號" v-model="orderForm.invoiceUniformNumbers" :disabled="orderForm.invoiceType != 2" />
						</div>
					</div>

					<div class="row mb-1">
						<label class="col form-font">
							<input class="form-check-input" type="radio" name="invoiceType" value="5" v-model="orderForm.invoiceType" :disabled="paymentInfo.result == 0" />
							捐贈發票
						</label>
					</div>
					<div class="row mb-3">
						<div class="col" style="padding-left: 35px;">
							<select class="form-select cart-select" aria-label="請選擇社福團體" v-model="orderForm.invoiceDonate" :disabled="orderForm.invoiceType != 5">
								<option value="" disabled selected>選擇社福團體</option>
								<option v-for="(item, index) in invoiceDonateList" :value="item.donationNumber" :key="index">{{ item.name }}</option>
							</select>
						</div>
					</div>
				</div>
			</div>

			<!-- 選擇折扣-->
			<div class="info-block" v-if="!isMilitaryOrder">
				<div class="block-title">使用購物金</div>
				<div class="block-content">
					<div class="row mb-3">
						<div class="col-12 form-font">
							<input class="form-check-input" type="checkbox" name="voucher" v-model="isUsedVoucher" @change="checkUsedVoucher()">
							是否使用購物金
						</div>
					</div>
				</div>
			</div> 

			<div class="info-block payment-info">
				<div class="block-title">付款資訊</div>
				<div class="block-content">
					
					<div class="row mt-2 mb-2">
						<div class="col-auto item">公費商品總金額</div>
						<div class="col price font-number">{{ paymentInfo.price }}</div>
					</div>
					<div class="row mb-2">
						<div class="col-auto item">使用核配額度</div>
						<div class="col price font-number">{{ paymentInfo.usedPoints }}</div>
					</div>
					<div class="row mb-2">
						<div class="col-auto item">自費支付</div>
						<div class="col price font-number">{{ isMilitaryOrder ? paymentInfo.price - paymentInfo.usedPoints : 0 }} </div>
					</div>
					<div class="divider"></div>
					<div class="row mt-2 mb-2 bg-light">
						<div class="col-auto item">自費商品總金額</div>
						<div class="col price font-number">{{ paymentInfo.selfPrice }}</div>
					</div>
					<div class="row mb-2 bg-light">
						<div class="col-auto item">使用折價卷抵扣</div>
						<div class="col price font-number">{{ paymentInfo.coupon }}</div>
					</div>
					<div class="row mb-2 bg-light">
						<div class="col-auto item">使用紅利點數抵扣</div>
						<div class="col price font-number">{{ paymentInfo.bonusPoints }}</div>
					</div>
					<div class="row mb-2 bg-light">
						<div class="col-auto item">使用購物金抵扣</div>
						<div class="col price font-number">{{ paymentInfo.usedVoucher }}</div>
					</div>
					<div class="divider"></div>
					<div class="row mb-2">
						<div class="col-auto item">運費(自費支付)</div>
						<div class="col price font-number">{{ paymentInfo.shippingFee }}</div>
					</div>
					<div class="divider"></div>
					<div class="row mb-2 point">
						<div class="col-auto item">使用核配額度</div>
						<div class="col price font-number">{{ paymentInfo.usedPoints }}</div>
					</div>
					<div class="row mb-2 point">
						<div class="col-auto item">總自付金額</div>
						<div class="col price font-number"> {{ isMilitaryOrder ? paymentInfo.shippingFee+paymentInfo.price-paymentInfo.usedPoints : paymentInfo.shippingFee+paymentInfo.selfPrice-paymentInfo.coupon-paymentInfo.usedDiscountPrice }}</div>
					</div>
					<div class="row mb-2 point">
						<div class="col-auto item">抵扣總金額</div>
						<div class="col price font-number">{{ paymentInfo.coupon + paymentInfo.usedDiscountPrice }}</div>
					</div>
					<div class="row mb-2 point">
						<div class="col-auto item">訂單總金額</div>
						<div class="col price font-number">{{ paymentInfo.shippingFee + paymentInfo.selfPrice + paymentInfo.price }}</div>
					</div>
					<div class="divider"></div>
					<div class="row mt-2 mb-2">
						<div class="col-auto item">核配點數餘額</div>
						<div class="col price font-number">{{ member.availableMilitaryPoints - paymentInfo.usedPoints }}</div>
					</div>
					<div class="row mt-2 mb-2">
						<div class="col-auto item">紅利餘額</div>
						<div class="col price font-number">{{ member.availableBonus - paymentInfo.bonusPoints }}</div>
					</div>
					<div class="row mt-2 mb-2">
						<div class="col-auto item">購物金餘額</div>
						<div class="col price font-number">{{ member.availableVoucher - paymentInfo.usedVoucher }}</div>
					</div>
				</div>
			</div>

			<div class="info-block pb-5">
				<div class="block-title">支付方式</div>
				<div class="block-content" v-if="paymentInfo.result > 0">
					<div class="row mx-0 justify-content-center" id="payment-method">
						<div class="col-6 ps-0">
							<img src="@/assets/img/navy/userCartLinePay256.png" @click="updateOrder(2)">
							<!-- <img src="@/assets/img/navy/userCartLinePay256.png"> -->
						</div>
						<div class="col-6 pe-0">
							<img src="@/assets/img/navy/userCartCreditCard256.png" @click="updateOrder(1)">
						</div>
					</div>
					<div class="row mx-0 justify-content-center" id="payment-method">
						<div class="col-12 pe-0" id="payment-method-full">
							<img src="@/assets/img/navy/userCartICashPay512.png" @click="updateOrder(4)">
							<!-- <img src="@/assets/img/navy/userCartICashPay512.png"> -->
						</div>
					</div>
				</div>
				<div class="block-content" v-if="paymentInfo.result == 0">
					<div class="row mx-0 justify-content-center" id="payment-method">
						<div class="col-8">
							<img src="@/assets/img/navy/userCartCreateOrder.png" @click="updateOrder(0)">
						</div>
					</div>
				</div>
			</div>
		</div>
	</LayoutWeb>
</template>

<script setup>
import { inject, ref, onMounted } from 'vue';
import LayoutWeb from '@/components/LayoutWeb.vue';
import { useRoute } from 'vue-router';
import { getDevicePlatform } from '@/assets/js/common.js';

const isNetworkError = inject('isNetworkError');
const router = inject('router');
const axios = inject('axios');
const token = inject('token');
const shared = inject('shared');
const route = useRoute();
const showErrorMessage = inject('showErrorMessage');
const productDetailList = ref([]);
const tailoredCartList = ref([]);//量製商品
const orderType = ref(1);
const order = ref('');
const apiToken = ref("");
const isUsedVoucher = ref(false);

const orderForm = ref({
	apiToken: token,
	orderType: orderType.value,
	shippingMethod: 1,
	storeNo: '',
	contactName: '',
	// mobile: '',
	phone: '',
	city: '',
	district: '',
	address: '',
	shippingFeeArea: 1,
	paymentMethod: 1,
	paymentFeeAmount: 0, // ??
	invoiceType: null,
	invoiceMobileCarrierNumber: '',
	invoiceTitle: '',
	invoiceUniformNumbers: '',
	invoiceDonate: '',
	isCurrentSize: null,
	pC_RSId: null
});

onMounted(async () => {
	order.value = route.query.orderNo;
    apiToken.value = getCookie("cookie_token");
	memberGet();
	getInvoiceDonateList();
    await getOrderDetail(order.value);
	// getPrice();
	calcPrice();

	requestDevGetVersion();
});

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

const getOrderDetail = async()=>{
    try{
        const response = await axios.post('/api/public/orders/query/detail',{
            "apiToken":apiToken.value,
            "orderNo":order.value
        });
        if(response.data.success){
            //productDetail
			console.log(response.data)
			orderType.value = response.data.data.order.orderType;
			orderForm.value.orderType = orderType.value;
            productDetailList.value = response.data.data.orderProductDetailList;
			let quantityList = [];

            const productMap = {};
            for(const product of productDetailList.value){
                const productId = product.productId;
                if (!productMap[productId]) {
                    productMap[productId] = { productId: product.productId, quantity: 0, };
                    quantityList.push(productMap[productId]);
                }

                productMap[productId].quantity += product.saleQuantity;
            }
			tailoredCartList.value = quantityList;
        }else{
            showErrorMessage(response.data.message);
        }
    }catch(error){
		if (!isNetworkError(error)) {
			console.error('API 請求失敗', error);
		}
    }
}

// 量製預約-選擇門市
// 判斷是否需要量製預約(1.使用原先的身形資料 2.預約量製時段)
// const isMeasure = ref(2);
// const selectTime = ref(); //選擇的時段，訂單要接收

//確認金額
// const getPrice = async() => {
// 	price.value.tailored = await priceCheck(tailoredCartList.value, 2);
// 	price.value.curr = price.value.tailored;
// }

// const priceCheck = async(list, type) => {
// 	var checkPrice = [];
// 	if (list) { 
// 		list.forEach((item) => {
// 			const currentItem = {
// 				productId: item.productId, // 商品ID
// 				quantity: item.productQuantity, // 商品數量
// 			};
// 			// 將目前商品資訊加入 checkPrice 數組
// 			checkPrice.push(currentItem);
// 		});
// 	}
// 	if (checkPrice.length) {
// 		try {
// 			const response = await axios.post("/api/public/shoppingCart/priceCheck", {
// 				apiToken: token,
// 				orderType: type,
// 				productList: checkPrice
// 			});
// 			if (response && response.data.success) {
// 				return response.data.price;
// 			} else {
// 				return 0;
// 			}
// 		} catch (error) {
// 			console.log("priceCheck API error.", error);
// 			return 0;
// 		}
// 	} else {
// 		return 0;
// 	}
// }

const isMilitaryOrder = ref(true);//是否為軍品
const calcPrice = async () => {
	isMilitaryOrder.value = /^[1-3]$/.test(orderType.value);
	try {
		const response = await axios.post('/api/public/orders/calculationOrder', {
			apiToken: token,
			orderNo: order.value,
			isUsedVoucher: isUsedVoucher.value
		});
		if (response.data.success) {
			if(isMilitaryOrder.value){
				paymentInfo.value.price = response.data.price;
				paymentInfo.value.selfPrice = 0
			} else {
				paymentInfo.value.selfPrice = response.data.price;
				paymentInfo.value.price = 0
			}
			paymentInfo.value.usedPoints = response.data.usedPoints;
			paymentInfo.value.shippingFee = response.data.shippingFee;
			paymentInfo.value.result = response.data.result;
			paymentInfo.value.bonusPoints = response.data.usedBonus;
			paymentInfo.value.usedVoucher = response.data.usedVoucher;
			paymentInfo.value.usedDiscountPrice = response.data.usedDiscountPrice;
		} else {
			paymentInfo.value.price = 0;
			paymentInfo.value.usedPoints = 0;
			paymentInfo.value.shippingFee = 0;
			paymentInfo.value.result = 0;
			paymentInfo.value.bonusPoints = 0;
			paymentInfo.value.selfPrice = 0;
		}
	} catch (error) {
		if (!isNetworkError(error)) {
			console.log("shoppingCart/calculation API error : ", error);
		}
		paymentInfo.value.price = 0;
		paymentInfo.value.usedPoints = 0;
		paymentInfo.value.shippingFee = 0;
		paymentInfo.value.result = 0;
		paymentInfo.value.bonusPoints = 0;
		paymentInfo.value.selfPrice = 0;
	}
};

const checkUsedVoucher = () => {
	calcPrice();
}

// 發票捐贈列表
const invoiceDonateList = ref([]);
const getInvoiceDonateList = () => {
	axios.get("/api/public/shoppingCart/donationList").then(res => {
		if (res.data.success) {
			invoiceDonateList.value = res.data.InvoiceDonationList;
		} else {
			invoiceDonateList.value = [];
		}
	}).catch(function (error) {
		if (!isNetworkError(error)) {
			console.log("shoppingCart/donationList API error : ", error);
		}
	}).finally(function () {
	});
};

const member = ref({});//會員
//會員資訊
const memberGet = async () => {
	member.value = shared.userInfo;
	if(member.value.commonMobileCarrier != null){
		orderForm.value.invoiceMobileCarrierNumber = member.value.commonMobileCarrier;
	}
}

const paymentInfo = ref({
	price: 0,
	selfPrice: 0,
	result: 0,
	shippingFee: 0,
	bonusPoints: 0,
	usedPoints: 0,
	usedVoucher: 0,
	usedDiscountPrice: 0,
	coupon: 0,
});


// const checkMobileCarrierNumber = () => {
// 	orderForm.value.invoiceMobileCarrierNumber = orderForm.value.invoiceMobileCarrierNumber.toUpperCase().trim();
// 	const regex = new RegExp('^/[0-9A-Z\\+\\-\\.]{7}$');
// 	return regex.test(orderForm.value.invoiceMobileCarrierNumber);
// };
const isRun = ref(false);
const creating = ref(false);
const updateOrder = async (paymentMethod) => {
	const paymentCashList = [1, 2, 4];
	if (paymentCashList.includes(paymentMethod)) {
		showErrorMessage("目前為測試環境，無法使用第三方支付！");
		return;
	}

	if(isRun.value){
		return;
	}
	isRun.value = true;
	var msg = await checkOrderForm();
	if (msg) {
		showErrorMessage(msg);
	} else {
		try {
			if (orderForm.value.paymentMethod > 0) {
				if (orderForm.value.invoiceType == 2){
					orderForm.value.invoiceMobileCarrierNumber = '';
					orderForm.value.invoiceDonate = '';
				}else if (orderForm.value.invoiceType == 3){
					orderForm.value.invoiceUniformNumbers = '';
					orderForm.value.invoiceTitle = '';
					orderForm.value.invoiceDonate = '';
				}else if (orderForm.value.invoiceType == 5){
					orderForm.value.invoiceUniformNumbers = '';
					orderForm.value.invoiceTitle = '';
					orderForm.value.invoiceMobileCarrierNumber = '';
				}else{
					orderForm.value.invoiceUniformNumbers = '';
					orderForm.value.invoiceTitle = '';
					orderForm.value.invoiceDonate = '';
					orderForm.value.invoiceMobileCarrierNumber = '';
				}
			} else {
				orderForm.value.invoiceUniformNumbers = '';
				orderForm.value.invoiceTitle = '';
				orderForm.value.invoiceDonate = '';
				orderForm.value.invoiceMobileCarrierNumber = '';
			}
			

			const response = await axios.post('/api/public/orders/measure-update', {
				apiToken: token,
				orderNo: order.value,
				paymentMethod: paymentMethod,
				invoiceType: orderForm.value.invoiceType,
				invoiceMobileCarrierNumber: orderForm.value.invoiceMobileCarrierNumber,
				invoiceTitle: orderForm.value.invoiceTitle,
				invoiceUniformNumbers: orderForm.value.invoiceUniformNumbers,
				invoiceDonate: orderForm.value.invoiceDonate,
				isUsedVoucher: isUsedVoucher.value
			});


			if (response.data.success) {
				var orderNo = response.data.orderNo;
				var checkDeviceResult = getDevicePlatform();
				if (paymentMethod == 1) {
					if (checkDeviceResult == "ios" && appVersion.value < 12) {
						showErrorMessage("您所使用的APP不是最新的版本，無法使用信用卡付款功能；\n\n請您盡速至APP Store進行更新，待更新完畢，再進入APP使用信用卡付款功能，謝謝。");
					} else {
						router.push({ name:"orderPayment", params: { paymentMethod: 'ecpay', orderNo: orderNo }});		//前端付款功能
					}
					// skipPay(orderNo);	//關閉付款功能
				} else if (paymentMethod == 2) {
					if (checkDeviceResult == "ios" && appVersion.value < 11) {
						showErrorMessage("您所使用的APP不是最新的版本，無法使用Line Pay付款功能；\n\n請您盡速至APP Store進行更新，待更新完畢，再進入APP使用Line Pay付款功能，謝謝。");
					} else {
						router.push({ name:"orderPayment", params: { paymentMethod: 'linepay', orderNo: orderNo }});	//前端付款功能
					}
					// skipPay(orderNo);	//關閉付款功能
				} else if (paymentMethod == 4) {
					if (checkDeviceResult == "ios" && appVersion.value < 14) {
						showErrorMessage("您所使用的APP不是最新的版本，無法使用iCash Pay付款功能；\n\n請您盡速至APP Store進行更新，待更新完畢，再進入APP使用iCash Pay付款功能，謝謝。");
					} else {
						router.push({ name:"orderPayment", params: { paymentMethod: 'icashpay', orderNo: orderNo }});	//前端付款功能
					}
					// skipPay(orderNo);	//關閉付款功能
				} else {
					router.push({ name:"main", query: { orderNo: orderNo }});
				}
			} else {
				showErrorMessage(response.data.message);
				creating.value = false;
			}
		} catch (error) {
			if (!isNetworkError(error)) {
				console.log("orders/measure-update API error.", error);
			}
			creating.value = false;
		}
	}
	isRun.value = false;
};

// const skipPay = (orderNo) => {
// 	axios.get('/api/public/ecpay/skip-pay?orderNo=' + orderNo);
// 	router.push({ name:"main", query: { orderNo: orderNo }});
// }

const checkOrderForm = async () => {
	let msg = [];

	if (paymentInfo.value.result > 0) {
		if (!orderForm.value.invoiceType) {
			msg.push("請選擇發票類型");
		}
		if (orderForm.value.invoiceType == '2') {
			if (!orderForm.value.invoiceTitle) {
				msg.push("請輸入公司名稱");
			}
			if (!orderForm.value.invoiceUniformNumbers) {
				msg.push("請輸入統一編號");
			} else {
				await axios.get('/api/public/invoice/CheckUnifiedBusinessNo?UnifiedBusinessNo=' + orderForm.value.invoiceUniformNumbers).then((response)=>{
					if (!response.data.success) {
						msg.push(response.data.message);
					}
				}).catch(function (error) {
					if (!isNetworkError(error)) {
						console.log("fail");
						console.log(error);
					}
				});
			}

		}
		if (orderForm.value.invoiceType == '3') {
			if (!orderForm.value.invoiceMobileCarrierNumber) {
				msg.push("請輸入手機載具條碼");
			} else if (!checkMobileCarrierNumber()) {
				msg.push("手機載具條碼格式錯誤");
			} else {
				await axios.get('/api/public/invoice/CheckBarcode?Barcode=' + orderForm.value.invoiceMobileCarrierNumber).then((response)=>{
					if (!response.data.success) {
						msg.push(response.data.message);
					}
				}).catch(function (error) {
					if (!isNetworkError(error)) {
						console.log("fail");
						console.log(error);
					}
				});
			}
		}
		if (orderForm.value.invoiceType == '5') {
			if (!orderForm.value.invoiceDonate) {
				msg.push("請選擇發票捐贈社福團體");
			}
		}
	}
	return msg.join('\n');
};

const checkMobileCarrierNumber = () => {
	orderForm.value.invoiceMobileCarrierNumber = orderForm.value.invoiceMobileCarrierNumber.toUpperCase().trim();
	const regex = new RegExp('^/[0-9A-Z\\+\\-\\.]{7}$');
	return regex.test(orderForm.value.invoiceMobileCarrierNumber);
};

/**
 * 向設備發出詢問版本請求
 */
const requestDevGetVersion = () => {
    var checkDeviceResult = getDevicePlatform();
    console.log("-- checkDeviceResult: " + checkDeviceResult);
    if (checkDeviceResult == "ios") {
        if (window.webkit != null) {
            window.webkit.messageHandlers.reqDevGetVersion.postMessage("userCart.reqDevGetVersion");
        }
    }
}

const appVersion = ref(0.0);
/**
 * 收到設備確認是否已註冊過生物辨識回應
 */
 window.responseDevGetVersion = (versionName) => {
    var subVersion = versionName.split(".")[1]
    appVersion.value = parseInt(subVersion);
}
</script>

<style scoped>
.cart-select {
	--bs-form-select-bg-img: url("@/assets/img/navy/Triangle.png");
    border: var(--bs-border-width) solid #666;
}
.form-control-checkout{
	border-color: #666;
}
.form-check {
	margin-bottom: 10px;
	padding-top: .5rem;
}
.form-check-input{
	border-radius: 50%;
	border-color: #666;
}
.form-check-input:checked[type=radio]{
	--bs-form-check-bg-image: url("@/assets/img/navy/Circular.png");
	background-color: #fff;
    border-color: #666;
}
.form-check-input:checked[type=checkbox]{
	--bs-form-check-bg-image: url("@/assets/img/navy/Circular.png");
	background-color: #fff;
    border-color: #666;
}
.form-control-checkout{
	border-color: #666;
}
.form-font {
	font-weight: 600;
	font-size: 18px;
}

.info-block {
	background-color: white;
	margin-bottom: 5px;
	padding: 1rem 2rem;
}
.info-block .block-title {
	font-size: 1.5rem;
	font-weight: bolder;
	border-bottom: 1px solid #dee2e6;
	padding-bottom: 0.5rem;
}
.info-block .block-content {
	padding: 0.5rem 0;
	margin-top: 1rem;
}
.info-block .block-content .divider {
	border-bottom: 1px solid #dee2e6;
	padding-top: 5px;
	margin: 0 0.5rem 5px;
}
.payment-info .item {
	font-size: 1.5rem;
}
.payment-info .price {
	text-align: right;
	font-size: 1.5rem;
}
.payment-info .point {
	font-size: 2rem;
	font-weight: bolder;
}
.payment-info .point .price {
	color: #F7931E;
}

#payment-method img {
	width: 100%;
	cursor: pointer;
}

#payment-method-full {
	margin-top: 5px;
	padding-left: 0px;
}
</style>