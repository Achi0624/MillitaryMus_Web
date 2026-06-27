<template>
    <LayoutWeb :active="3" pageTitle="商品退貨" :showGoBack="true">
        <div class="bg-white p-3 mb-3">
            <div class="row ">
                <div class="fs-2 ">商品明細</div>
                <hr>
            </div>
            <div class="row mt-3" v-for="(productDetail, index) in productResultDetailList" :key="index">
                <div class="row justify-content-center align-items-center">
                    <div class="col-2 text-align-center" hidden>
                        <input class="checkbox-enlarge" type="checkbox" v-model="returnRequested[index]">
                    </div>
                    <div class="col-8 p-0">
                        {{productDetail.productName}}<br>
                        數量X{{productDetail.totalQuantity }}<br>
                    </div>
                    <div class="col-2 text-end font-number">
                        ${{ productDetail.totalPrice }}
                    </div>
                </div>
                <div class="row justify-content-end align-items-center">
                    
                </div>
            </div>
            
        </div>

        <div class="bg-white p-3 mb-3">
            <div class="row ">
                <div class="fs-2 ">退貨原因</div>
                <hr>
            </div>
            <div class="row">
                <div class="col-12">
                    <span>退貨原因：</span>
                    <select class="col-7" v-model="returnReason" style="color:gray;cursor: pointer;">
                        <option v-for="reason in reasonList" :value="reason.reason" :key="reason.sort">
                            {{ reason.reason }}
                        </option>
                    </select>
                </div>
                <div class="col-12">
                    <input type="text" class="mt-1 col-10 bg-light px-0" placeholder="請描述原因或選擇常用原因" v-model="returnReason">
                </div>
            </div>
        </div>

        <div class="bg-white p-3 mb-3">
            <div class="row ">
                <div class="fs-2 ">退貨方式</div>
                <hr>
            </div>
            <div class="row ">
                <div class="col-10 fs-5">宅配取件</div>
            </div>
            <div class="row mb-2">
                <label class="col-auto col-form-label">常用收件地址</label>
                <div class="col">
                    <select class=" form-select cart-select" aria-label="常用收件地址" v-model="commonAddressData" @change="setCommonAddress()" >
                        <option v-for="(value, key) in commonAddress" :value="value" :key="key">{{ value.city + value.area + value.addressLine1 }}</option>
                    </select>
                </div>
            </div>
            <div class="row mb-2">
                <label for="recipient-name" class="col-auto col-form-label">姓名</label>
                <div class="col">
                    <input type="text" id="recipient-name" class="form-control form-control-checkout" aria-label="請輸入姓名" v-model="recipientMember.name">
                </div>
            </div>
            <div class="row mb-2">
                <label for="recipient-mobile" class="col-auto col-form-label">手機</label>
                <div class="col">
                    <input type="text" id="recipient-mobile" class="form-control form-control-checkout" aria-label="請輸入手機" v-model="recipientMember.mobile">
                </div>
            </div>
            <div class="row mb-2 d-none">
                <label for="recipient-phone" class="col-auto col-form-label">市話</label>
                <div class="col">
                    <input type="text" id="recipient-phone" class="form-control form-control-checkout" aria-label="請輸入市話" v-model="recipientMember.phone">
                </div>
            </div>
            <div class="row mb-2">
                <label for="recipient-address" class="col-auto col-form-label">地址</label>
                <div class="col">
                    <div class="row mb-1">
                        <div class="col-5 pe-1">
                            <select class="form-select cart-select" aria-label="請選擇縣市" v-model="recipientMember.city">
                                <option v-for="(item, index) in cityList" :value="item.id" :key="index">{{ item.value }}</option>
                            </select>
                        </div>
                        <div class="col-7 ps-1">
                            <select class="form-select cart-select" aria-label="請選擇鄉鎮市區" v-model="recipientMember.district">
                                <option v-for="(item, index) in districtMap[recipientMember.city]" :value="item.id" :key="index">{{ item.value }}</option>
                            </select>
                        </div>
                    </div>
                    <div class="row">
                        <div class="col">
                            <input type="text" id="recipient-address" class="form-control form-control-checkout" aria-label="請輸入地址" v-model="recipientMember.address">
                        </div>
                    </div>
                </div>
            </div>
        </div>
        <div class="bg-white p-3 mb-3">
            <div class="row ">
                <div class="fs-2 ">退款資訊</div>
                <hr>
            </div>
            <div class="row ">
                <div class="col fs-4 ">退款方式:</div>
                <div class="col text-end">{{paymentMethodText}}</div>
                <hr>
            </div>
            <div class="row ">
                <div class="col fs-4 ">退還紅利</div>
                <div class="col-6 text-end mb-2">{{ totalReturnBonus }}</div>
                <hr>
            </div>
            <div class="row ">
                <div class="col fs-4 ">退還購物金</div>
                <div class="col-6 text-end mb-2">{{ totalReturnVoucher }}</div>
                <hr>
            </div>
            <div class="row ">
                <div class="col fs-4 ">退還折價券</div>
                <div class="col-6 text-end mb-2">0</div>
                <hr>
            </div>
            <div class="row ">
                <div class="col fs-4 ">退還核配點數</div>
                <div class="col-6 text-end mb-2">{{ totalReturnPoint }}</div>
                <hr>
            </div>
            <div class="row ">
                <div class="col fs-3 ">退款金額</div>
                <div v-if="isReturnShippingMoney" class="col-6 text-end mb-2" style="color:orange">${{ totalReturnPrice + returnShippingMoney}}</div>
                <div v-else class="col-6 text-end mb-2" style="color:orange">${{ totalReturnPrice }}</div>
            </div>
        </div>
        <div class="row justify-content-center align-items-center mt-2 pt-5 bg-white mx-0">
            <div class="col-2 text-align-center">
                <input type="checkbox" class="checkbox-enlarge" v-model="checkReturnService">
            </div>
            <label class="col-10 p-0">
                我已閱讀並同意<span style="color: orange;" @click="returnOrExchangeModelOpen()">退換貨服務說明</span>
            </label>
        </div>
        <div class="row justify-content-center bg-white mx-0">
            <button type="button" class="col-10 btn btn-primary py-3 my-5 fs-2" v-if="paymentMethod === 0" @click="returnProduct(false)">申請退貨</button>
            <button type="button" class="col-10 btn btn-primary py-3 my-5 fs-2" v-else @click="InvoiceHandlingModalOpen()">申請退貨</button>
        </div>

        <!--return or exchange modal-->
        <div v-if="returnOrExchangeModel" class="modal-background-text d-flex justify-content-center">
            <div class="modal-space-text">

            </div>
            <div class="terms-service-text">
                <div class="modal-body-text">
                    <div class="modal-header-text py-3">
                        <h5 class="title-font font-size-24"><b>訊息</b></h5>
                        <button type="button" class="btn-close me-3" aria-label="Close" @click="returnOrExchangeModelOpen()" style="font-size: 1.5rem;"></button>
                    </div>
                    <div class="row mx-0 px-0 mb-3 terms-service-overflow">
                        <div class="col-12 px-2 d-flex justify-content-center">
                            <div class="px-0" v-html="returnOrExchangeContent"></div>
                        </div>
                    </div>
                    <div class="modal-body text-center color-white font-size-24 mt-3 py-3 modal-footer-blue" @click="returnOrExchangeModelOpen()">
                        我瞭解了
                    </div>
                </div>
            </div>
        </div>

        <!-- 是否同意發票及折讓單處理 -->
        <div v-if="InvoiceHandlingModal" class="modal-background d-flex justify-content-center">
            <div class="modal-space-text" @click="InvoiceHandlingModalOpen()">
            </div>
            <div class="modal-content-text">
                <div class="modal-header-text py-3">
                    <h5 class="title-font font-size-16pt"><b>訊息</b></h5>
                    <button type="button" class="btn-close me-3" aria-label="Close" @click="InvoiceHandlingModalOpen()" style="font-size: 1.5rem;"></button>
                </div>
                <div class="row mx-0 px-0 mt-3 mb-3">
                    <div class="col-12 px-2 d-flex align-item-center justify-content-center font-size-12pt">
                        當你選擇辦理退貨退款申請後，本公司將代您直接進行發票作廢或折讓單等相關法令規定流程，以便儘速為您辦理退款事宜。
                    </div>
                </div>
                <div class="row modal-body text-center mx-0 mt-3">
                    <div class="col-6 px-0 terms-service-title modal-footer-gray justify-content-center font-size-14pt fw-bold" @click="InvoiceHandlingModalOpen()">
                        取消
                    </div>
                    <div class="col-6 px-0 font-size-14pt fw-bold text-center color-white modal-footer-blue terms-service-title" @click="returnProduct(true)">
                        確定
                    </div>
                </div>
            </div>
        </div>
    </LayoutWeb>
</template>

<script setup>
import LayoutWeb from "@/components/LayoutWeb.vue";
import {ref, onMounted, inject, computed} from 'vue';
import { useRoute} from 'vue-router';

const showErrorMessage = inject('showErrorMessage');
const axios = inject('axios');
const isNetworkError = inject('isNetworkError');
const showSuccessMessage = inject('showInfoMessage');
const token = inject('token');
const route = useRoute();
const router = inject('router');

//退貨是否退運費
const isReturnShippingMoney = ref(false);
//退貨運費金額
const returnShippingMoney = ref(0);
//退貨選取框
const returnRequested = ref([]);
//退貨原因
const returnReason = ref(null);
//退貨物流
const orderLogisticsDetailList = ref([]);
const orderStatus1Date = ref('');
const orderStatus1Time = ref('');
const orderStatus2Date = ref('');
const orderStatus2Time = ref('');
const orderStatus3Date = ref('');
const orderStatus3Time = ref('');
//退貨資料
const receiverName = ref('');//收貨人
const receiverMobile = ref('');//收貨人電話
const receiverAddress = ref('');//地址
const paymentMethodText = ref('');//付款方式
const paymentMethod = ref(0);
const isRun = ref(false);

//取得訂單明細

const productDetail = ref([]);
const productResultDetailList = ref([]);
const getOrderDetail = async()=>{
    try{
        const response = await axios.post('/api/public/orders/query/detail',{
            "apiToken":apiToken.value,
            "orderNo":order.value
        });
        //console.log("查詢訂單明細：", response);
        //查詢可以退貨的產品明細
        const res = await axios.post('/api/public/orders/get/returnProductList',{
            "apiToken":apiToken.value,
            "orderNo":order.value
        });
        if(res.data.success){
            //console.log("查詢可以退貨的產品明細", res.data);
            productDetail.value = res.data.list;
        }else{
            showErrorMessage(res.data.message,()=>{history.back()});
        }
        if(response.data.success){
            //console.log(response.data);
            receiverName.value = response.data.data.order.receiverName;
            receiverMobile.value = response.data.data.order.receiverMobile;
            receiverAddress.value = response.data.data.order.receiverAddress;
            paymentMethod.value = response.data.data.order.paymentMethod 

            switch (paymentMethod.value){
                case 0:
                    paymentMethodText.value = '核配點數'
                    break
                case 1:
                    paymentMethodText.value = '信用卡'
                    break
                case 2:
                    paymentMethodText.value = 'LINE PAY'
                    break
                case 3:
                    paymentMethodText.value = '現金'
                    break
                case 4:
                    paymentMethodText.value = 'iCash Pay'
                    break
                default:
                    paymentMethodText.value = '其他'
                    break
            }

            //group by用
            const productMap = {};
            for(const product of productDetail.value){
                const productId = product.productId;
                if (!productMap[productId]) {
                    productMap[productId] = { ...product, totalQuantity: 0, totalPrice: 0, detailTotalMilitaryPoints:0 , detailTotalBonus:0, detailTotalDiscountPrice:0, detailTotalVoucherDiscountPrice:0};
                    productResultDetailList.value.push(productMap[productId]);
                }
                //數量與金額和點數
                productMap[productId].totalQuantity += product.saleQuantity;
                productMap[productId].totalPrice += product.salePrice;
                productMap[productId].totalPayment += product.detailTotalPayment;
                productMap[productId].detailTotalMilitaryPoints += product.detailTotalMilitaryPoints;
                productMap[productId].detailTotalBonus += product.detailTotalBonus;
                productMap[productId].detailTotalDiscountPrice += product.detailTotalDiscountPrice;
                productMap[productId].detailTotalVoucherDiscountPrice += product.detailVoucherDiscountPrice;
            }
            //退貨物流
            orderLogisticsDetailList.value = response.data.data.orderLogisticsDetailList;
            for(const detail of orderLogisticsDetailList.value){
                const logisticsStatusCode = detail.logisticsStatusCode;
                const logisticsTime = detail.logisticsTime;
                const formattedDate = ref('');
                const formattedTime = ref('');
                const date = new Date(logisticsTime);
                const month = (date.getMonth() + 1).toString().padStart(2, '0'); 
                const day = date.getDate();
                const hours = date.getHours().toString().padStart(2, '0');
                const minutes = date.getMinutes().toString().padStart(2, '0');
                formattedDate.value = `${month}/${day}`;
                formattedTime.value = `${hours}:${minutes}`;
                if(logisticsStatusCode == 210){
                    orderStatus1Date.value = formattedDate.value;
                    orderStatus1Time.value = formattedTime.value;
                }
                else if(logisticsStatusCode == 240){
                    orderStatus2Date.value = formattedDate.value;
                    orderStatus2Time.value = formattedTime.value;
                }
                else if(logisticsStatusCode == 290){
                    orderStatus3Date.value = formattedDate.value;
                    orderStatus3Time.value = formattedTime.value;
                }
            }
            //判斷退貨金額是否加上運費
            if(response.data.data.order.shippingMethod == 2 && response.data.returnData.length == 0){
                isReturnShippingMoney.value = true;
                returnShippingMoney.value = response.data.data.order.shippingFee;
            }
            //預設陣列
            //returnReason.value = Array(productResultDetailList.value.length).fill('');
            returnRequested.value = Array(productDetail.value.length).fill(true);
            productResultDetailList.value = [...productResultDetailList.value];
            // showErrorMessage("test");
        }else{
            showErrorMessage(response.data.message);
        }
        
    }catch(error){
        if (!isNetworkError(error)) {
            console.error('API 請求失敗', error);
        }
    }
}

//收件人資訊
const recipientMember = ref({
	name: '',
	mobile: '',
	phone: '',
	address: '',
	city: 0,
	district: '',
	apiToken: ''
});

//縣市列表
const cityList = ref([]);
const areaList = ref([]);
//鄉鎮市區
const districtMap = ref({});
const getCityArea = () => {
	axios.get("/api/public/member/getCityArea").then(res => {
		cityList.value = res.data.city;
		areaList.value = res.data.area;
		districtMap.value = areaList.value.reduce((map, obj) => {
			if (map[obj.parent]) {
				map[obj.parent].push(obj);
			} else {
				map[obj.parent] = [obj];
			}
			return map;
		}, {});
	}).catch(function (error) {
        if (!isNetworkError(error)) {
            console.error('API 請求失敗', error);
        }
	}).finally(function () {
	});
};


const checkReturnService = ref(false);
// const returnType = ref('');//退貨方式
//訂單退貨
const returnRequestList = ref([]);//退貨的Detail
const returnProduct = async(isAgreeInvoice)=>{
    returnRequestList.value = [];
    var err = '';
    // if(returnType.value == '')err+='請選擇一種退貨方式\n';
    if(!checkReturnService.value){
        err+='請先同意退換貨服務說明\n';
    }
    if(!recipientMember.value.name ||
        !recipientMember.value.mobile ||
        !recipientMember.value.address ||
        !recipientMember.value.city ||
        !recipientMember.value.district){
        err+='請完整填寫宅配取件資訊\n';
    }

    if(err.length > 0){
        showErrorMessage(err);
        return;
    }
    if(isRun.value){
        return;
    }
    isRun.value=true;
    //callApi
    try{
        //產出Detail
        const hasReturnRequested = ref(false);
        let checkReason = true;
        productResultDetailList.value.forEach((productDetail, index) => {
            // 判斷是否有選擇退貨商品
            if (returnRequested.value[index]) {
                hasReturnRequested.value = true;
                //判斷選擇的退貨商品是否有填寫退貨原因
                if (returnReason.value == null || returnReason.value.trim() == "") {
                    checkReason = false
                } else {
                    returnRequestList.value.push({
                        productId: productDetail.productId,
                        quantity: productDetail.totalQuantity,
                        returnReason:returnReason.value
                    });
                }
            }
        });
        if (!hasReturnRequested.value) {
            showErrorMessage("請最少選擇一種退貨產品");
            isRun.value=false;
            return;
        } else if (!checkReason){
            showErrorMessage("請選擇退貨原因");
            isRun.value=false;
            return;
        }
       
        const response = await axios.post('/api/public/orders/onlineReturn',{
            "apiToken":apiToken.value,
            "orderNo":order.value,
            "productDetailList":returnRequestList.value,
            "returnAddress": cityName.value+areaValue(recipientMember.value.district)+recipientMember.value.address,
            "returnMobile": recipientMember.value.mobile,
            "returnName": recipientMember.value.name,
            "isAgreeInvoiceHandling": isAgreeInvoice,
        });

        if(response.data.success){
            returnSuccessMessage.value = await QueryNotice('ReturnOrExchangePackage');
            showSuccessMessage(response.data.message+returnSuccessMessage.value, function(){
                router.push({name:"orderList"});
                isRun.value=false;
            });
            router.push({name:"orderList"});
        }else{
            showErrorMessage(response.data.message);
            isRun.value=false;
        }
    }catch(error){
        if (!isNetworkError(error)) {
            console.error('API 請求失敗', error);
            isRun.value=false;
        }
    }
}

//查return notice
const returnSuccessMessage = ref("");
const QueryNotice = async(type) =>{
    const res = await axios.get('/api/public/member/getNotice?type=' + type);
    // console.log(res.data);
    if ( res.data.success) {
        return res.data.content;
    }
}

const reasonList = ref([]);
//常用退貨列表
const getReseaonList = async()=>{
    try{
        const response = await axios.post('/api/public/orders/get/reasonList',{
            "type":1
        });
        reasonList.value = response.data.list;

    }catch(error){
        if (!isNetworkError(error)) {
            console.error('API 請求失敗', error);
        }
    }
}

const cityName = computed(() => {
  const selectedCity = cityList.value.find((city) => city.id === recipientMember.value.city);
  return selectedCity ? selectedCity.value : '';
});

//退貨QRCode
// const showQRCode = ref(false);//顯示QRCode
// const QRCodeValue = ref("");//QRCode的值
// let countDownTime = ref();//QRCode有效時間
// let timer;//驗證碼的到計時

// const ProductionQRCode = async()=>{
// 	try{
//         //取得取貨QRCode
// 		const response = await axios.post("/api/public/orders/return/authorizationNo" ,{
//             "apiToken":apiToken.value,
//             "orderNo":order.value
//         });
//         console.log(response);
//         if(response.data.success){
//         QRCodeValue.value = response.data.token;
//         const countDownEndTime = response.data.expirationTime;
// 		console.log(countDownEndTime);
// 		countDownTime = new Date(countDownEndTime);
// 		timer = setInterval(countDown,1000);
//         showQRCode.value = true;
//         }else{
//             showErrorMessage(response.data.message);
//         }

		
// 	}catch(error){
// 		console.log('API 請求失敗', error);
// 	}
	
// }

//QRCode倒數計時
// const formattedTime = ref([]);
// const countDown = ()=>{
// 	const now = new Date();
// 	const timeDiff = countDownTime - now;
// 	const minutes = Math.floor(timeDiff / 1000 / 60);
// 	const seconds = Math.floor((timeDiff / 1000) % 60);
//     formattedTime.value = `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
//     if (timeDiff < 0) {
//         clearInterval(timer);
// 		showQRCode.value = false;
//     }
// }
// const hideModal = ()=>{
//     showQRCode.value = false;
//     clearInterval(timer);
// }

// onBeforeUnmount(() => {
//     clearInterval(timer);
// })


//退貨總金額
const totalReturnPrice = computed(() => {
  if (!Array.isArray(productResultDetailList.value || returnRequested.value.every(value => !value))) {
    return 0; 
  }

  return productResultDetailList.value.reduce((total, productDetail, index) => {
    if (returnRequested.value[index]) {
      return total + productDetail.totalPrice-productDetail.detailTotalMilitaryPoints-productDetail.detailTotalDiscountPrice;
    }
    return total;
  }, 0);
});

//退貨總點數
const totalReturnPoint = computed(() => {
  if (!Array.isArray(productResultDetailList.value || returnRequested.value.every(value => !value))) {
    return 0; 
  }

  return productResultDetailList.value.reduce((total, productDetail, index) => {
    if (returnRequested.value[index]) {
      return total + productDetail.detailTotalMilitaryPoints;
    }
    return total;
  }, 0);
});

//退貨總紅利
const totalReturnBonus = computed(() => {
  if (!Array.isArray(productResultDetailList.value || returnRequested.value.every(value => !value))) {
    return 0; 
  }

  return productResultDetailList.value.reduce((total, productDetail, index) => {
    if (returnRequested.value[index]) {
      return total + productDetail.detailTotalBonus;
    }
    return total;
  }, 0);
});

//退貨總購物金
const totalReturnVoucher = computed(() => {
  if (!Array.isArray(productResultDetailList.value || returnRequested.value.every(value => !value))) {
    return 0; 
  }

  return productResultDetailList.value.reduce((total, productDetail, index) => {
    if (returnRequested.value[index]) {
      return total + productDetail.detailTotalVoucherDiscountPrice;
    }
    return total;
  }, 0);
});

const order = ref('');
const apiToken = ref('');
const resultList = ref([]);
onMounted (()=>{
    order.value = route.query.orderNo;
    apiToken.value = getCookie("cookie_token");
    getOrderDetail(order.value);
    resultList.value = route.query.resultDetail;

    getReseaonList();
    //計算總金額
    getCityArea();
    getReturnOrExchangeData();
    getCommonAddress();
})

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

const returnOrExchangeModel = ref(false);
let returnOrExchangeModelOpen = async()=>{
    returnOrExchangeModel.value = !returnOrExchangeModel.value;
}

const returnOrExchangeContent = ref("");
let getReturnOrExchangeData = async()=>{
    try{
        const response = await axios.get('/api/public/member/returnOrExchange');
        returnOrExchangeContent.value = response.data.content;
    }
    catch(error){
        if (!isNetworkError(error)) {
            console.error('API 請求失敗', error);
        }
    }
}

const setCommonAddress = async()=>{
	if(commonAddressData.value != null){
		recipientMember.value.name = commonAddressData.value.contactName;
		recipientMember.value.mobile = commonAddressData.value.phone;
		recipientMember.value.city = commonAddressData.value.cityId;
		recipientMember.value.district = commonAddressData.value.areaId;
		recipientMember.value.address = commonAddressData.value.addressLine1;
	}
}

const commonAddress = ref([]);
const commonAddressData = ref(null);
const getCommonAddress = async()=>{
	try{
		// console.log(token);
		const response = await axios.post('/api/public/member/userAddress',{apiToken: token});
		// console.log(response.data);
		if(response.data.success){
			commonAddress.value = response.data.userAddr;
		}
		
		if(commonAddress.value.length > 0){
			commonAddress.value.forEach(x => {
				// console.log(x);
				if (x.isDefaultShippingAddress){
					recipientMember.value.name = x.contactName;
					recipientMember.value.mobile = x.phone;
					recipientMember.value.city = x.cityId;
					recipientMember.value.district = x.areaId;
					recipientMember.value.address = x.addressLine1;
				}
			});
		}
	}
	catch(error){
		console.log('GetommonAddress API Error:', error);
		showErrorMessage('目前無法查詢到資料，請稍後再試，或請聯繫客服');
	}
}

const areaValue = (areaId) =>{
	return areaList.value.find(area => area.id === areaId)?.value;
}

const InvoiceHandlingModal = ref(false);
let InvoiceHandlingModalOpen = async()=>{
    InvoiceHandlingModal.value = !InvoiceHandlingModal.value;
}
</script>

<style scoped>
.modal-background {
  position: fixed;
  background-color: rgba(0, 0, 0, 0.5); /* 半透明黑色背景 */
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  display: flex;
  justify-content: center; /* 水平居中 */
  align-items: center; /* 垂直居中 */
}

.modal-space-text {
	position:absolute;
	top: 0;
	left: 0;
	right: 0;
	bottom: 0;
	opacity: 0.5;
	background-color: #000000;
	z-index:1900;
}

.terms-service-title {
    display: flex;
    justify-content: center;
    align-items: center; /* 垂直居中 */
    /* color: #212529; */
    padding: 16px;
}

.terms-service-text {
	background-color: #ffffff;
    position: absolute;
	z-index: 2000;
    width: 90%;
	border-radius: 10px;
    margin-top: 10%;
    top: 0;
    left: auto;
    right: auto;
    height: calc(100vh - 220px)
}

.terms-service-overflow {
    overflow-y: auto;
    height: calc(100vh - 318px)
}
.modal-header-text{ 
	display: flex;
    align-items: flex-start;
    justify-content: space-between;
    padding-left: 1rem;
    border-top-left-radius: calc(0.3rem - 1px);
    border-top-right-radius: calc(0.3rem - 1px);
    background-color: #2B897B;
    color: #FFF;
}
.title-font {
    font-family: Noto Sans;
    font-weight: bold;
    letter-spacing: 0em;
    text-align: center;
}
.modal-body{
    font-family: Noto Sans;
    letter-spacing: 0em;
}
.modal-footer-blue {
    background-color: #2B897B;
}
.modal-footer-gray {
    background-color: #C3C3C3;
}
.modal-content-text {
	background-color: #ffffff;
    position: absolute;
	z-index: 2000;
    width: 90%;
	border-radius: 10px;
    margin-top: 10%;
    top: 25%;
    left: auto;
    right: auto;
}
</style>