<template>
    <LayoutWeb :active="3" pageTitle="商品換貨" :showGoBack="true">
        <div class="bg-white p-3 mb-3">
            <div class="row ">
                <div class="font-size-14pt ">換貨方式</div>
                <hr>
            </div>
            <div class="row ">
                <div class="col-10 font-size-13pt">宅配取貨</div>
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
                <label for="recipient-name" class="col-auto col-form-label font-size-13pt">姓名</label>
                <div class="col">
                    <input type="text" id="recipient-name" class="form-control form-control-checkout" aria-label="請輸入姓名" v-model="recipientMember.name">
                </div>
            </div>
            <div class="row mb-2">
                <label for="recipient-mobile" class="col-auto col-form-label font-size-13pt">手機</label>
                <div class="col">
                    <input type="text" id="recipient-mobile" class="form-control form-control-checkout" aria-label="請輸入手機" v-model="recipientMember.mobile">
                </div>
            </div>
            <div class="row mb-2 d-none">
                <label for="recipient-phone" class="col-auto col-form-label font-size-13pt">市話</label>
                <div class="col">
                    <input type="text" id="recipient-phone" class="form-control form-control-checkout" aria-label="請輸入市話" v-model="recipientMember.phone">
                </div>
            </div>
            <div class="row mb-2">
                <label for="recipient-address" class="col-auto col-form-label font-size-13pt">地址</label>
                <div class="col">
                    <div class="row mb-1">
                        <div class="col-5 pe-1">
                            <select class="form-select cart-select" aria-label="請選擇縣市" v-model="recipientMember.city" @change="resetRecipientMember();">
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
                <div class="font-size-14pt">商品明細</div>
                <hr>
            </div>
            <div class="row mt-3 font-size-13pt" v-for="(productDetail, index) in productResultDetailList" :key="index">
                <div class="row justify-content-center align-items-center">
                    <input v-if="productDetail.isReturn != true" class="col-2" type="checkbox" v-model="returnRequested[index]">
                    <div class="col-8 p-0">
                        {{productDetail.productName}}<br>
                        數量X{{productDetail.totalQuantity }}<br>
                        <span v-if="productDetail.isReturn == true && (productDetail.isExchange == false || productDetail.isExchange == null)">已換貨</span>
                        <span v-if="productDetail.isReturn == true && productDetail.isExchange == true">已換貨</span>
                        <span v-if="productDetail.isReturn != true">換貨原因：</span>
                        <select v-if="productDetail.isReturn != true" class="col-7 py-1 my-1" v-model="returnReason[index]" style="color:gray;cursor: pointer;">
                            <option v-for="reason in reasonList" :value="reason.reason" :key="reason.sort">
                                {{ reason.reason }}
                            </option>
                        </select><br>
                    </div>
                    <div class="col-2 text-end font-number">
                        ${{ productDetail.totalPrice }}
                    </div>
                </div>
                <div v-if="productDetail.isReturn != true" class="row justify-content-end align-items-center">
                    <input type="text" class="mt-1 col-10 bg-light px-0" placeholder="請描述原因或選擇常用原因" v-model="returnReason[index]">
                </div>
            </div>
        </div>
        <div class="row mt-2 pt-5 bg-white mx-0">
            <input type="checkbox" class="col-2" v-model="checkReturnService">
            <div class="col-10 p-0">
            我已閱讀並同意
                <router-link :to="{name:'returnOrExchangeServiceInstructions'}" style="color:orange">退換貨及返修服務說明
                </router-link>
            </div>
        </div>
        <div class="row justify-content-center bg-white mx-0">
            <button type="button" class="col-10 btn btn-primary py-3 my-5 fs-2" @click="returnProduct()">申請換貨</button>
        </div>
    </LayoutWeb>
</template>

<script setup>
import LayoutWeb from "@/components/LayoutWeb.vue";
import {ref, onMounted, inject, computed} from 'vue';
import { useRoute} from 'vue-router';

const showErrorMessage = inject('showErrorMessage');
const showSuccessMessage = inject('showInfoMessage');
const axios = inject('axios');
const token = inject('token');
const isNetworkError = inject('isNetworkError');
const route = useRoute();
const router = inject('router');

//換貨選取框
const returnRequested = ref([]);
//換貨原因
const returnReason = ref([]);
//換貨物流
const orderLogisticsDetailList = ref([]);
const orderStatus1Date = ref('');
const orderStatus1Time = ref('');
const orderStatus2Date = ref('');
const orderStatus2Time = ref('');
const orderStatus3Date = ref('');
const orderStatus3Time = ref('');
//換貨資料
const receiverName = ref('');//收貨人
const receiverMobile = ref('');//收貨人電話
const receiverAddress = ref('');//地址
const paymentMethod = ref('');//付款方式
const isRun = ref(false);

//取得訂單明細
const productDetailList = ref([]);
const productResultDetailList = ref([]);
const getOrderDetail = async()=>{
    try{
        const response = await axios.post('/api/public/orders/query/detail',{
            "apiToken":apiToken.value,
            "orderNo":order.value
        });
        console.log(response.data)
        productDetailList.value = response.data.data.orderProductDetailList;
        receiverName.value = response.data.data.order.receiverName;
        receiverMobile.value = response.data.data.order.receiverMobile;
        receiverAddress.value = response.data.data.order.receiverAddress;
        paymentMethod.value =  response.data.data.order.orderType == 0? '沒有退回任何款項':response.data.data.order.orderType == 1?"信用卡":"LINE PAY";
        //group by用
        const productMap = {};
        for(const product of productDetailList.value){
            const productId = product.productId;
            if (!productMap[productId]) {
                productMap[productId] = { ...product, totalQuantity: 0, totalPrice: 0, detailTotalMilitaryPoints:0 };
                productResultDetailList.value.push(productMap[productId]);
            }
            //數量與金額和點數
            productMap[productId].totalQuantity += product.saleQuantity;
            // productMap[productId].totalPrice += product.salePrice;
            // productMap[productId].detailTotalMilitaryPoints += product.detailTotalMilitaryPoints;

        }
        //換貨物流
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
        //預設陣列
        returnReason.value = Array(productResultDetailList.value.length).fill('');
        returnRequested.value = Array(productDetailList.value.length).fill(false);
        productResultDetailList.value = [...productResultDetailList.value];
        console.log("productResultDetailList");
        console.log(productResultDetailList.value);
        console.log("productResultDetailList");
    }catch(error){
        if (!isNetworkError(error)) {
            console.error('API 請求失敗', error);
        }
    }
}

const checkReturnService = ref(false);
const returnRequestList = ref([]);
const returnProduct = async()=>{
    returnRequestList.value = [];
    var err = '';
    if(checkReturnService.value =='')err+='請先閱讀退換貨及返修服務說明\n';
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
                if (returnReason.value[index].trim() == "") {
                    checkReason = false
                } else {
                    returnRequestList.value.push({
                        productId: productDetail.productId,
                        quantity: productDetail.totalQuantity,
                        returnReason:returnReason.value[index]
                    });
                }
            }
        });
        if (!hasReturnRequested.value) {
            showErrorMessage("請最少選擇一種換貨產品");
            isRun.value=false;
            return;
        } else if (!checkReason){
            showErrorMessage("請選擇換貨原因");
            isRun.value=false;
            return;
        }
        const response = await axios.post('/api/public/orders/onlineExchange',{
            "apiToken":apiToken.value,
            "orderNo":order.value,
            "productDetailList":returnRequestList.value,
            "returnAddress":cityName.value+areaValue(recipientMember.value.district)+recipientMember.value.address,
            "returnMobile": recipientMember.value.mobile,
            "returnName": recipientMember.value.name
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

const cityName = computed(() => {
  const selectedCity = cityList.value.find((city) => city.id === recipientMember.value.city);
  return selectedCity ? selectedCity.value : '';
});

const resetRecipientMember = () => {
	//console.log("--- a recipientMember:", recipientMember.value);
	recipientMember.value.district = '';
}

const reasonList = ref([]);
//常用換貨列表
const getReseaonList = async()=>{
    try{
        const response = await axios.post('/api/public/orders/get/reasonList',{
            "type":2
        });
        reasonList.value = response.data.list;

    }catch(error){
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

const order = ref('');
const apiToken = ref('');
const resultList = ref([]);

onMounted (()=>{
    order.value = route.query.orderNo;
    apiToken.value = getCookie("cookie_token");
    getOrderDetail(order.value);
    resultList.value = route.query.resultDetail;
    getCityArea();
    getReseaonList();
    getCommonAddress();
    //計算總金額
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
</script>