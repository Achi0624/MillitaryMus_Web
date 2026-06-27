<template>
    <LayoutWeb :active="3" pageTitle="訂單明細" :showGoBack="true" :goBackRoute="{ name: 'orderList' }">
        <div class="page">
            <div class="bg-white p-3 mb-3">
                <div class="row ">
                    <div class="fs-2 ">訂單資訊</div>
                    <hr>
                </div>
                <div class="row justify-content-between">
                    <div class="col-4" v-if="isAgent"><img style="cursor: pointer; height: 100px" src="@/assets/img/navy/QRCODE.png" @click="ProductionQRCode()"/></div>
                    <div class="modal-background" v-if="showQRCode" style="z-index: 100;" @click="hideModal()">
                        <div class="modal-space-text">
                            <div class="col-12 bg-white py-3">
                                <div class="text-end" style="font-size:1.8rem;">X&nbsp;&nbsp;</div>
                                <QrcodeVue class="m-3 p-3 border border-2" :value="QRCodeValue" :size="280" level="H"/>
                                <div class="row justify-content-center">訂單編號&nbsp;{{ order }}</div>
                                <div class="row justify-content-center">{{ formattedTime }}</div>
                            </div>
                        </div>
                    </div>
                    <div class="col-8">
                        <div>訂購人:&nbsp;{{buyerNickName}}</div>
                        <div>成立日期:&nbsp;{{ createdOn.substring(0,4)-1911+createdOn.substring(4,19).replace("T"," ") }}</div>
                        <div v-if="orderStatus == 130">取貨期限:&nbsp;{{ pickupEndTime }}&nbsp;24:00</div>
                        <div v-if="isAgent">訂單編號:&nbsp;{{ orderNo }}</div>
                        <div v-if="isAgent">訂單類型:&nbsp;代領訂單</div>
                    </div>
                </div>
            </div>

            <div class="bg-white p-3 mb-3">
                <div v-if="isOrderLogistics" class="row justify-content-around">
                    <div class="fs-2 ">訂單狀態</div>
                    <hr>
                    <div class="row mt-2">
                        <div class="col px-0 text-center">未付款</div>
                        <div class="col px-0 text-center" v-if="orderStatus2Show">已付款</div>
                        <div class="col px-0 text-center" v-if="orderStatus3Show">揀貨中</div>
                        <div class="col px-0 text-center" v-if="orderStatus4Show">配送中</div>
                        <div class="col px-0 text-center" v-if="orderStatus5Show && shippingMethod === 1">已送達</div>
                        <div class="col px-0 text-center" v-if="orderStatus6Show">已取貨</div>
                        <div class="col px-0 text-center" v-if="orderStatus7Show">已退貨</div>
                    </div>
                    <div class="row my-3" style="margin-bottom: 16% !important;">
                        <div class="col px-0" style="position: relative;">
                            <div class="status-circle active"></div>
                            <div class="status-time">{{ orderStatus1Date }}<br>{{ orderStatus1Time }}</div>
                        </div>
                        <div class="col px-0" style="position: relative;" v-if="orderStatus2Show">
                            <div class="status-line" :class="isHasLogisticsStatus(orderLogisticsDetailList, [110]) ? 'active' : ''"></div>
                            <div class="status-circle" :class="isHasLogisticsStatus(orderLogisticsDetailList, [110]) ? 'active' : ''"></div>
                            <div class="status-time">{{ orderStatus2Date }}<br>{{ orderStatus2Time }}</div>
                        </div>
                        <div class="col px-0" style="position: relative;" v-if="orderStatus3Show">
                            <div class="status-line" :class="isHasLogisticsStatus(orderLogisticsDetailList, [115]) ? 'active' : ''"></div>
                            <div class="status-circle" :class="isHasLogisticsStatus(orderLogisticsDetailList, [115]) ? 'active' : ''"></div>
                            <div class="status-time">{{ orderStatus3Date }}<br>{{ orderStatus3Time }}</div>
                        </div>
                        <div class="col px-0" style="position: relative;" v-if="orderStatus4Show">
                            <div class="status-line" :class="isHasLogisticsStatus(orderLogisticsDetailList, [120]) ? 'active' : ''"></div>
                            <div class="status-circle" :class="isHasLogisticsStatus(orderLogisticsDetailList, [120]) ? 'active' : ''"></div>
                            <div class="status-time">{{ orderStatus4Date }}<br>{{ orderStatus4Time }}</div>
                        </div>
                        <div class="col px-0" style="position: relative;" v-if="shippingMethod === 1 && orderStatus5Show">
                            <div class="status-line" :class="isHasLogisticsStatus(orderLogisticsDetailList, [130]) ? 'active' : ''"></div>
                            <div class="status-circle" :class="isHasLogisticsStatus(orderLogisticsDetailList, [130]) ? 'active' : ''"></div>
                            <div class="status-time">{{ orderStatus5Date }}<br>{{ orderStatus5Time }}</div>
                        </div>
                        <div class="col px-0" style="position: relative;" v-if="orderStatus6Show">
                            <div class="status-line" :class="isHasLogisticsStatus(orderLogisticsDetailList, [190]) ? 'active' : ''"></div>
                            <div class="status-circle" :class="isHasLogisticsStatus(orderLogisticsDetailList, [190]) ? 'active' : ''"></div>
                            <div class="status-time">{{ orderStatus6Date }}<br>{{ orderStatus6Time }}</div>
                        </div>
                        <div class="col px-0" style="position: relative;" v-if="orderStatus7Show">
                            <div class="status-line" :class="isHasLogisticsStatus(orderLogisticsDetailList, [192]) ? 'active' : ''"></div>
                            <div class="status-circle" :class="isHasLogisticsStatus(orderLogisticsDetailList, [192]) ? 'active' : ''"></div>
                            <div class="status-time">{{ orderStatus7Date }}<br>{{ orderStatus7Time }}</div>
                        </div>
                    </div>
                </div>
                <!-- 取消訂單的物流狀態 -->
                <div v-if="isOrderCancelLogistics" class="row">
                    <div class="font-size-16 ">商品狀態</div>
                    <hr>
                    <div class="row mt-2">
                        <div class="col px-0 text-center">未付款</div>
                        <div v-if="isHasLogisticsStatus(orderLogisticsDetailList, [110])" class="col px-0 text-center">已付款</div>
                        <div class="col px-0 text-center">已取消</div>
                    </div>
                    <div class="row my-3" style="margin-bottom: 16% !important;">
                        <div class="col px-0" style="position: relative;">
                            <div class="status-circle active"></div>
                            <div class="status-time">{{ orderStatus1Date }}<br>{{ orderStatus1Time }}</div>
                        </div>
                        <div v-if="isHasLogisticsStatus(orderLogisticsDetailList, [110])" class="col px-0" style="position: relative;">
                            <div class="status-line active"></div>
                            <div class="status-circle active"></div>
                            <div class="status-time">{{ orderStatus2Date }}<br>{{ orderStatus2Time }}</div>
                        </div>
                        <div class="col px-0" style="position: relative;">
                            <div class="status-line" :class="isHasLogisticsStatus(orderLogisticsDetailList, [100]) ? 'active' : ''"></div>
                            <div class="status-circle" :class="isHasLogisticsStatus(orderLogisticsDetailList, [100]) ? 'active' : ''"></div>
                            <div class="status-time">{{ orderCancelDate }}<br>{{ orderCancelTime }}</div>
                        </div>
                    </div>
                </div>
            </div>
            <div class="bg-white p-3 mb-3">
                <div class="row ">
                    <div class="fs-2 ">商品明細</div>
                    <hr>
                </div>
                <div class="row my-2 align-items-center" v-for="(productDetail, index) in productResultDetailList" :key="index">
                    <div class="col-9">
                        {{productDetail.productName}}<br>
                        數量X{{productDetail.totalQuantity }}<br>
                        <span class="word-wrap-break">商品狀態：{{getStatusMap(productDetail.productStatus)}}<br></span>
                    </div>
                    <div class="col-3 text-end">
                        {{ productDetail.totalPrice }}
                    </div>
                </div>
                <div class="row ">
                    <div class="col fs-3 ">商品總額</div>
                    <div class="col-6 text-end mb-2 font-number" style="color:orange">${{ totalProductAmount }}</div>
                </div>
            </div>
            <div v-if="isShowAgree" class="bg-white p-3 mb-3">
                <div class="row ">
                    <div class="fs-2 ">代領訂單確認</div>
                    <hr>
                </div>
                <div class="row">
                    <div class="text-center">請確認是否接受來自{{buyerNickName}}代領委託?</div>
                </div>
                <div class="row justify-content-around mt-4">
                    <button type="button" class="btn btn-primary col-4 fs-5" @click="isagree('yes')">同意</button>
                    <button type="button" class="btn col-4 text-white fs-5" style="background-color:gray" @click="isagree('no')">不同意</button>
                </div>
            </div>
            <div v-if="isShowAgreeDetail" class="bg-white p-3 mb-3">
                <div class="row ">
                    <div class="fs-2 ">收件資訊</div>
                    <hr>
                </div>
                <div class="row justify-content-center">
                <div class="col-6 fs-5 mb-2">收貨人:</div>
                <div class="col-6 text-end mb-2">{{ receiverName }}</div>
                <div class="col-6 fs-5 mb-2">電話:</div>
                <div class="col-6 text-end mb-2">{{ receiverMobile }}</div>
                <div class="col-4 fs-5 mb-2">門市:</div>
                <div class="col-8 text-end mb-2">{{ storeNo }}</div>
            </div>
            </div>
        </div>
    </LayoutWeb>
</template>

<script setup>
import LayoutWeb from "@/components/LayoutWeb.vue";
import {ref, onMounted, inject, onBeforeUnmount} from 'vue';
import { useRoute, useRouter} from 'vue-router';
import QrcodeVue from 'qrcode.vue'

const showErrorMessage = inject('showErrorMessage');
const isNetworkError = inject('isNetworkError');
const axios = inject('axios');
const shared = inject('shared');
const route = useRoute();
const router = useRouter();
const isAgent = ref(false);//是否為代領人

const goBack = ()=>{
    router.push({
        name:'orderList'
    });
}

//訂單狀態用
const orderMapStatus = new Map([
    [100, '已取消'],
    [101, '未付款'],
    [102, '待付款'],
    [110, '已付款'],
    [115, '揀貨中'],
    [120, '配送中'],
    [130, '已送達'],
    [190, '已取貨'],
    [192, '已退貨']
])
//訂單明細
const orderInformation = ref();//訂單資訊(最上層)
const buyerNameId = ref('');//訂購人ID
const buyerNickName = ref('');//取得訂購人暱稱
const createdOn = ref('');//下定日期
const orderNo = ref('');//訂單編號 
const totalProductAmount = ref('');//商品總金額
const orderStatus = ref('');//訂單狀態
const orderType =  ref();//訂單類型
// //const coupon = ref('');//折價卷//先隱藏第一階段不用
// //const bonusPoints =ref('');//紅利點數//先隱藏第一階段不用
const pickupEndTime = ref('');//取貨期限
const productDetailList = ref([]);
const productResultDetailList = ref([]);
const storeNo = ref('');//代領取貨門市
const shippingMethod = ref('')//配送方式
const orderLogisticsDetailList = ref([]);//訂單物流名細列表
const orderStatus1Date = ref("");//未付款-日期
const orderStatus1Time = ref("");//未付款-時間
const orderStatus2Show = ref(true);//已付款-顯示
const orderStatus2Date = ref("");//已付款-日期
const orderStatus2Time = ref("");//已付款-時間
const orderStatus3Show = ref(true);//揀貨中-顯示
const orderStatus3Date = ref("");//揀貨中-日期
const orderStatus3Time = ref("");//揀貨中-時間
const orderStatus4Show = ref(true);//配送中-顯示
const orderStatus4Date = ref("");//配送中-日期
const orderStatus4Time = ref("");//配送中-時間
const orderStatus5Show = ref(true);//已送達-顯示
const orderStatus5Date = ref("");//已送達-日期
const orderStatus5Time = ref("");//已送達-時間
const orderStatus6Show = ref(true);//已取貨-顯示
const orderStatus6Date = ref("");//已取貨-日期
const orderStatus6Time = ref("");//已取貨-時間
const orderStatus7Show = ref(false);//已退貨-顯示
const orderStatus7Date = ref("");//已退貨-日期
const orderStatus7Time = ref("");//已退貨-時間

//取消物流
const isOrderLogistics = ref(true);//顯示一般物流資訊
const isOrderCancelLogistics = ref(false);//顯示取消物流資訊
//const orderLogisticsDetailListSize = ref('');//物流列表的長度
const orderCancelDate = ref("");
const orderCancelTime = ref("");
const getOrderDetail = async()=>{
    try{
        const response = await axios.post('/api/public/orders/query/detail',{
            "apiToken":apiToken.value,
            "orderNo":order.value
        });
        console.log("OrderDetail:", response.data);
        if(response.data.success){
            orderInformation.value = response.data.data.order;

            buyerNameId.value = orderInformation.value.customerId;
            getbuyerNickName(buyerNameId.value);
            createdOn.value = orderInformation.value.createdOn;
            orderNo.value = orderInformation.value.orderNo;
            totalProductAmount.value = orderInformation.value.totalProductAmount;
            shippingMethod.value = orderInformation.value.shippingMethod;
            orderStatus.value = orderInformation.value.orderStatus;
            productDetailList.value = response.data.data.orderProductDetailList;
            orderLogisticsDetailList.value = response.data.data.orderLogisticsDetailList;
            orderType.value = orderInformation.value.orderType;

            getLogisticsStatus();

            for(const detail of orderLogisticsDetailList.value){
                const logisticsStatusCode = detail.logisticsStatusCode;
                const logisticsTime = detail.logisticsTime;
                const formattedDate = ref('');
                const formattedTime = ref('');
                formattedDate.value = formatDate(logisticsTime);
                formattedTime.value = formatTime(logisticsTime);
                if(logisticsStatusCode == 100){
                    orderCancelDate.value = formattedDate.value;
                    orderCancelTime.value = formattedTime.value;
                }
                else if(logisticsStatusCode == 101){
                    orderStatus1Date.value = formattedDate.value;
                    orderStatus1Time.value = formattedTime.value;
                }
                else if(logisticsStatusCode == 110){
                    orderStatus2Date.value = formattedDate.value;
                    orderStatus2Time.value = formattedTime.value;
                }
                else if(logisticsStatusCode == 115){
                    orderStatus3Date.value = formattedDate.value;
                    orderStatus3Time.value = formattedTime.value;
                }
                else if(logisticsStatusCode == 120){
                    orderStatus4Date.value = formattedDate.value;
                    orderStatus4Time.value = formattedTime.value;
                }
                else if(logisticsStatusCode == 130){
                    orderStatus5Date.value = formattedDate.value;
                    orderStatus5Time.value = formattedTime.value;
                }
                else if(logisticsStatusCode == 190){
                    orderStatus6Date.value = formattedDate.value;
                    orderStatus6Time.value = formattedTime.value;
                }
                else if(logisticsStatusCode == 192){
                    orderStatus7Date.value = formattedDate.value;
                    orderStatus7Time.value = formattedTime.value;
                }
            }
            //orderLogisticsDetailListSize.value = orderInformation.valueLogisticsDetailList.length;
            //關閉一般物流顯示取消物流
            if(orderStatus.value == 100){
                //將訂單的物流資訊改成取消的物流資訊
                isOrderLogistics.value = false;
                isOrderCancelLogistics.value = true;
            }

            //物流條顯示判斷 未收貨退貨
            if (orderStatus.value === 192){
                orderStatus7Show.value = true; //192
                orderStatus6Show.value = false; //190
                if(!isHasLogisticsStatus(orderLogisticsDetailList.value, [115])){
                    orderStatus3Show.value = false; //115
                }
                if(!isHasLogisticsStatus(orderLogisticsDetailList.value, [120])){
                    orderStatus4Show.value = false; //120
                }
                if(!isHasLogisticsStatus(orderLogisticsDetailList.value, [130])){
                    orderStatus5Show.value = false; //130
                }
            }

            //用狀態跟物流找取貨期限
            if(orderInformation.value.orderStatus == 130){
                const logisticsDetail = orderLogisticsDetailList.value.find(item => item.logisticsStatusCode === 130);
                const pickupTime = logisticsDetail.logisticsTime;
                const pickDate = new Date(pickupTime);
                pickDate.setDate(pickDate.getDate()+3);
                const formattedDate = pickDate.toISOString().split('T')[0];
                pickupEndTime.value = formattedDate;
            }

            storeNo.value = response.data.data.pc.pC_Name;

            const productMap = {};
            for(const product of productDetailList.value){
                const productId = product.productId;
                const productStatus = product.logisticsStatusCode;
                //const preOrderDate = formatYearDate(product.preOrderShippingDate, '-');
                
                const key = `${productId}-${productStatus}`;
                //const key = `${productId}`;

                if (!productMap[key]) {
                    productMap[key] = { ...product, totalQuantity: 0, totalPrice: 0, measurementsNote: '', orderDetailNote: '', productStatus: ''};
                    productResultDetailList.value.push(productMap[key]);
                }
                productMap[key].totalQuantity += product.saleQuantity;
                productMap[key].totalPrice += product.detailTotalPrice - (product.totalEbtiPayment || 0) - (product.totalWhPayment || 0);
                productMap[key].measurementsNote = product.measurementsNote;
                productMap[key].orderDetailNote = product.orderDetailNote;
                productMap[key].productStatus = productStatus;
            }
        }else{
            showErrorMessage(response.data.message, function(){
                goBack()
            });
        }
    }catch(error){ 
        if (!isNetworkError(error)) {
        console.error('API 請求失敗'+ error);
        }
    }
}

//取得訂購人暱稱
const getbuyerNickName = async(buyerId)=>{
    try{
        const response = await axios.post("/api/public/member/getNickname" ,{
            "userId":buyerId,
        });
        if(response.data.success){
            buyerNickName.value = response.data.nickname;
        }else{
            showErrorMessage(response.data.message);
        }
    }catch(error){
        if (!isNetworkError(error)) {
        console.log('API 請求失敗', error);
        }
    }

}

//同意與拒絕代領訂單
const isagree = async(isagree)=>{
    try{
        if(isagree == 'yes'){
            //同意代領
            const response = await axios.post("/api/public/orders/pickup/agentSetting" ,{
                "orderNo": order.value,
                "agentId": userId.value,
                "isDelete": false,
                "status": 2,
                "action": 2
            });
            console.log(response.data);
            isAgent.value = true;
            isShowAgree.value = false;
            isShowAgreeDetail.value = true;
            pushAgnet(2);
        }else{
        //拒絕代領
            const response = await axios.post("/api/public/orders/pickup/agentSetting" ,{
                "orderNo": order.value,
                "agentId": userId.value,
                "isDelete": true,
                "status": 2,
                "action": 2
            });
            console.log(response.data);
            isShowAgree.value = false;
            pushAgnet(3);
        }
    }catch(error)
    {if (!isNetworkError(error)){
        console.error('API 請求失敗'+error);
        }
    }
}

//代領人QRCode
const showQRCode = ref(false);
const QRCodeValue = ref("");//QRCode的值
let countDownTime = ref();//QRCode有效時間
let timer;//驗證碼的到計時
const ProductionQRCode = async()=>{
	try{
        //取得取貨QRCode
		const response = await axios.post("/api/public/orders/pickup/authorizationNo" ,{
            "apiToken":apiToken.value,
            "orderNo":order.value
        });
        console.log(response);
        if(response.data.success){
        QRCodeValue.value = response.data.token;
        const countDownEndTime = response.data.expirationTime;
		console.log(countDownEndTime);
		countDownTime = new Date(countDownEndTime);
		timer = setInterval(countDown,1000);
        showQRCode.value = true;
        }else{
            showErrorMessage(response.data.message);
        }
	}catch(error){
        if (!isNetworkError(error)) {
		console.log('API 請求失敗'+ error);
        }
	}
}

//代領人推播
const pushAgnet = async(cls) => {
    const response = await axios.post('/api/public/orders/agentNoticeResp', {
        "apiToken": apiToken.value,
        "orderNo": order.value,
        "class": cls,
        "isPush": true,
        "isSms": true,
        "isEmail": true,
        "isRightNow": true,
        "scheduledDate": formattedDateTime(),
        "nickNameId": buyerNameId.value
    })
    if (response.data.success) {
        console.log(response.data.message);
    } else {
        console.log(response.data.message);
    }
}

function formatDate(Time){
    //時間格式
    const formattedDate = ref('');
    const date = new Date(Time);
    const month = (date.getMonth() + 1).toString().padStart(2, '0'); 
    const day = date.getDate().toString().padStart(2, '0');
    formattedDate.value = `${month}/${day}`;
    return formattedDate.value;
}

function formatTime(Time) {
    //時間格式
    const formattedTime = ref('');
    const date = new Date(Time);
    const hours = date.getHours().toString().padStart(2, '0');
    const minutes = date.getMinutes().toString().padStart(2, '0');
    formattedTime.value = `${hours}:${minutes}`;
    return formattedTime.value;
}

function formattedDateTime () {
    const now = new Date();

    const year = now.getFullYear();
    const month = (now.getMonth() + 1).toString().padStart(2, '0');
    const day = now.getDate().toString().padStart(2, '0');
    const hours = now.getHours().toString().padStart(2, '0');
    const minutes = now.getMinutes().toString().padStart(2, '0');
    const seconds = now.getSeconds().toString().padStart(2, '0');

    return `${year}-${month}-${day} ${hours}:${minutes}:${seconds}`;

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
        clearInterval(timer);
		showQRCode.value = false;
    }
}

onBeforeUnmount(() => {
    clearInterval(timer);
})

const hideModal = ()=>{
    showQRCode.value = false;
    clearInterval(timer);
}

const userId = ref('');
const userInfo = ref({});
const getUser = async()=>{
    userInfo.value = shared.userInfo;
    userId.value = userInfo.value.userId;
    getAgentNickName(userId.value);
}

//取得收件人
const getAgentNickName = async(userId)=>{
    // console.log(agentId);
    try{
        const response = await axios.post("/api/public/member/getNickname" ,{
            "userId":userId,
        });
        if(response.data.success){
            receiverName.value = response.data.nickname;
        }else{
            showErrorMessage(response.data.message);
        }


    }catch(error){
        if (!isNetworkError(error)) {
        console.log('API 請求失敗', error);
        }
    }

}

//取得目前代領訂單狀態
const isShowAgree = ref(false);
const isShowAgreeDetail = ref(false);
const receiverName = ref('');
const receiverMobile = ref('');
const getLogisticsStatus = async()=>{
    try{
        const response = await axios.post("/api/public/orders/pickup/agentStatus" ,{
            "orderNo":order.value,
        });
        console.log("取得目前代領訂單狀態", response.data);
        if(response.data.success){
            // receiverName.value = response.data.data[0].userName;
            receiverMobile.value = response.data.data.phoneNumber;
            if(response.data.data.isDelete == true && response.data.data.status == 1){
                isShowAgree.value = true;
            }else if(response.data.data.isDelete == false && response.data.data.status == 2){
                isAgent.value = true;
                isShowAgreeDetail.value = true;
            }

        }else{
            showErrorMessage(response.data.message, function(){
                goBack()
            });
        }

    }catch(error){
        if (!isNetworkError(error)) {
        console.log('API 請求失敗'+error);
        }
    }
}

//確認是否有這個物流明細狀態
const isHasLogisticsStatus = (list, codes) => {
  return list.some(item => codes.includes(item.logisticsStatusCode));
};

const getStatusMap = (status) =>{
    if (status === 115){
        switch (orderType.value % 3) {
            case 1:
                return "揀貨中";
            case 2:
                return "訂製中";
            case 0:
                return "預購中";
        }
    } else {
        return orderMapStatus.get(status);
    }
}

const order = ref('');
const apiToken = ref("");

onMounted(()=>{
    order.value = route.query.orderNo;
    apiToken.value = getCookie("cookie_token");
    getOrderDetail(order.value);
    getUser();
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
</style>