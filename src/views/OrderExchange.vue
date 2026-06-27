<template>
    <LayoutWeb :active="3" pageTitle="商品返修" :showGoBack="true">
        <!-- 商品明細 -->
        <div class="bg-white p-3 mb-3">
            <div class="row ">
                <div class="fs-2 ">商品明細</div>
                <hr>
            </div>
            <div class="row mt-3" v-for="(productDetail, index) in productResultDetailList" :key="index">
                <div class="row justify-content-center align-items-center">
                    <div class="col-2 text-align-center">
                        <input class="checkbox-enlarge" type="checkbox" v-model="returnRequested[index]">
                    </div>
                    <div class="col-8 p-0">
                        {{productDetail.productName}}<br>
                        數量X{{productDetail.totalQuantity }}<br>
                        返修原因：
                        <select class="col-7 py-1 my-1" v-model="returnReason[index]" style="color:gray;cursor: pointer;">
                            <option v-for="reason in reasonList" :value="reason.reason" :key="reason.sort">
                                {{ reason.reason }}
                            </option>
                        </select><br>
                    </div>
                    <div class="col-2 text-end font-number">
                        
                    </div>
                </div>
                <div class="row justify-content-end align-items-center">
                    <input type="text" class="mt-1 col-10 bg-light px-0" placeholder="請描述原因或選擇常用原因" v-model="returnReason[index]">
                </div>
            </div>
        </div>

        <!-- 非名條訂單 預約時段 -->
        <div class="bg-white p-3 mb-3" v-if="!isMeasureType5">
            <div class="row ">
                <div class="fs-2 ">預約時段</div>
                <hr>
            </div>
            <div class="row">
                <div class="row mx-0 mb-4">
                    <div class="col-12 measure-date">預約門市</div>
                    <div class="col-12 measure-date">{{ reservationStore }}</div>
                </div>
                <div class="row mx-0 mb-4">
                    <div class="col-12 measure-date">預約日期</div>
                    <div class="col-6">
                        <div class="row">
                            <div style="font-size: 18px">日期</div>
                        </div>
                        <div class="row mx-0 py-1">
                            <input type="date" style="height: 2.5rem;" pattern="\d{4}-\d{2}-\d{2}" placeholder="YYYY-MM-DD" v-model="selectDate" @input="getMeasureTimeList()">
                        </div>
                    </div>
                    <div class="col-6">
                        <div class="row">
                            <div style="font-size: 18px">時間</div>
                        </div>
                        <div class="row mx-0 py-1" @click="checkConditions()">
                            <select :style="{ pointerEvents: dateTimeList.length > 0 ? 'auto' : 'none' }" style="height: 2.5rem;" v-model="selectTime" >
                                <option v-for="(value, key) in dateTimeList" :key="key" :value="value">{{ formatTime(value.startTime) }} - {{ formatTime(value.endTime) }}</option>
                            </select>
                        </div>
                    </div>
                </div>
            </div>
        </div>

        <!-- 名條訂單 預約時段 -->
        <div class="bg-white p-3 mb-3" v-if="isMeasureType5">
            <div class="row ">
                <div class="fs-2 ">預約日期</div>
                <hr>
            </div>
            <div class="row">
                <div class="row mx-0 mb-4">
                    <div class="col-12 measure-date">{{ reservationStore }}</div>
                </div>
                <div class="row mx-0 mb-4">
                    <div class="col-12 measure-date">預約日期</div>
                    <div class="col-6">
                        <div class="row">
                            <div style="font-size: 18px">日期</div>
                        </div>
                        <div class="row mx-0 py-1">
                            <input type="date" style="height: 2.5rem;" pattern="\d{4}-\d{2}-\d{2}" placeholder="YYYY-MM-DD" v-model="selectDate" @input="getMeasureTimeList()">
                        </div>
                    </div>
                </div>
            </div>
        </div>
        
        <div class="row justify-content-center mt-2 pt-5 bg-white mx-0">
            <div class="col-2 text-align-center">
                <input type="checkbox" class=" checkbox-enlarge" v-model="checkReturnService">
            </div>
            <div class="col-10 p-0">
                我已閱讀並同意
                <router-link :to="{name:'returnOrExchangeServiceInstructions'}" style="color:orange">
                    退換貨及返修服務說明
                </router-link>
            </div>
        </div>

        <div class="row justify-content-center align-items-center bg-white mx-0">
            <button type="button" class="col-10 btn btn-primary py-3 my-5 fs-2" @click="returnProduct()">申請返修</button>
        </div>
    </LayoutWeb>
</template>

<script setup>
import LayoutWeb from "@/components/LayoutWeb.vue";
import { ref, onMounted, inject } from 'vue';
import { useRoute} from 'vue-router';

const showErrorMessage = inject('showErrorMessage');
const showSuccessMessage = inject('showInfoMessage');
const axios = inject('axios');
const isNetworkError = inject('isNetworkError');
const route = useRoute();
const router = inject('router');

//返修 選取框
const returnRequested = ref([]);
//返修 原因
const returnReason = ref([]);

//退貨資料
const receiverName = ref('');//收貨人
const receiverMobile = ref('');//收貨人電話
const receiverAddress = ref('');//地址
const paymentMethod = ref('');//付款方式
const isRun = ref(false);

//取得訂單明細
const pcDetail = ref();
const productDetailList = ref([]);
const productResultDetailList = ref([]);
const reservationStore = ref("");
const isMeasureType5 = ref(false);
const getOrderDetail = async()=>{
    try{
        const response = await axios.post('/api/public/orders/query/detail',{
            "apiToken":apiToken.value,
            "orderNo":order.value
        });
        console.log(response.data);
        reservationStore.value = response.data.data.mpc?response.data.data.mpc.pC_Name:response.data.data.pc.pC_Name;
        pcDetail.value = response.data.data.pc;
        productDetailList.value = response.data.data.orderProductDetailList;
        console.log(productDetailList.value);
        receiverName.value = response.data.data.order.receiverName;
        receiverMobile.value = response.data.data.order.receiverMobile;
        receiverAddress.value = response.data.data.order.receiverAddress;
        paymentMethod.value =  '沒有退回任何款項';
        //group by用
        const productMap = {};
        for(const product of productDetailList.value){
            if(!product.isReturn){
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
        }
        
        //預設陣列
        returnReason.value = Array(productResultDetailList.value.length).fill('');
        returnRequested.value = Array(productDetailList.value.length).fill(false);
        console.log("returnRequested.value", returnRequested.value);
        productResultDetailList.value = [...productResultDetailList.value];
        // showErrorMessage("test");

        isMeasureType5.value = response.data.data.order.orderMeasrueType === "5";
    }catch(error){
        if (!isNetworkError(error)) {
            console.error('API 請求失敗', error);
        }
    }
}

const checkReturnService = ref(false);
// const returnType = ref('');//返修方式
//訂單返修
const returnRequestList = ref([]);//返修的Detail
const returnProduct = async()=>{
    returnRequestList.value = [];
    var err = '';
    // if(returnType.value == '')err+='請選擇一種退貨方式\n';
    if(checkReturnService.value =='')err+='請先閱讀退換貨及返修服務說明\n';

    if (!selectDate.value) {
		err+='不好意思，請先選擇日期\n';
	}

    if (!isMeasureType5.value){
        if(!selectTime.value){
            err+='不好意思，請選擇時段';
        }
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
        let checkReason = false;
        productResultDetailList.value.forEach((productDetail, index) => {
            if (returnRequested.value[index]) {
                hasReturnRequested.value = true;
                if (returnReason.value[index].trim() == "") {
                    checkReason = true;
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
            showErrorMessage("請最少選擇一種返修產品");
            isRun.value=false;
            return;
        } else if (checkReason){
            showErrorMessage("請選擇返修原因");
            isRun.value=false;
            return;
        }
        // console.log(selectTime.value.id)
        const response = await axios.post('/api/public/orders/OnlineRepair',{
            "apiToken":apiToken.value,
            "orderNo":order.value,
            "returnAddress":receiverAddress.value,
            "returnMobile":receiverMobile.value,
            "returnName":receiverName.value,
            "productDetailList":returnRequestList.value,
            "pC_RSId" : selectTime.value != null ? selectTime.value.id : null,
            "ReturnDate" : selectDate.value,
        });
        if(response.data.success){
            showSuccessMessage(response.data.message, function(){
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

const reasonList = ref([]);
//常用返修訊息列表
const getReseaonList = async()=>{
    try{
        const response = await axios.post('/api/public/orders/get/reasonList',{
            "type":3
        });
        reasonList.value = response.data.list;

    }catch(error){
        if (!isNetworkError(error)) {
            console.error('API 請求失敗', error);
        }
    }
}

const selectTime = ref(); //選擇的時段，訂單要接收
const selectDate = ref(); //選擇日期
const dateTimeList = ref([]);//時段列表
const getMeasureTimeList = async () => {
	selectTime.value = null
	dateTimeList.value = []
	try{
		if (selectDate.value) {
			// console.log(selectDate.value);
			// console.log(selectedStore.value.id);
			const response = await axios.post('/api/public/measure/GetMeasureTimeList',{
				pcId: pcDetail.value.id,
				dateTime: selectDate.value
			})
			// console.log(response.data);
			if (response.data.reservationsetting != null ) {
				dateTimeList.value = response.data.reservationsetting;
	
				//移除已滿的時段
				dateTimeList.value = dateTimeList.value.filter(timeSlot => timeSlot.reservationQty < timeSlot.maximumQty);
	
				// 在這裡按照開始時間排序
				dateTimeList.value.sort((a, b) => a.startTime.localeCompare(b.startTime));
				// console.log(dateTimeList.value);
			}
		}
	} catch (error) {
		if (!isNetworkError(error)) {
			console.log('GetMeasureTimeList API Error:', error);
			showErrorMessage('目前無法查詢到資料，請稍後再試，或請聯繫客服');
		}
	}
};

// 對時間進行格式化
const formatTime = (time) => {
  const date = new Date(time);
  const hours = String(date.getHours()).padStart(2, '0');
  const minutes = String(date.getMinutes()).padStart(2, '0');
  return `${hours}:${minutes}`;
};

const checkConditions = () => {
	if (!selectDate.value) {
		showErrorMessage('不好意思，請先選擇日期');
	}
}


const order = ref('');
const apiToken = ref('');
const resultList = ref([]);
onMounted (()=>{
    order.value = route.query.orderNo;
    apiToken.value = getCookie("cookie_token");
    getOrderDetail(order.value);
    resultList.value = route.query.resultDetail;
    getReseaonList();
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