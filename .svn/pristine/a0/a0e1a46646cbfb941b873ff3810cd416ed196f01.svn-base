<template>
	<LayoutWeb :active="4" pageTitle="聯繫客服" :showGoBack="true" :goBackRoute="{ name: 'caseRecord' }">
		<div class="page">
			<div class="container px-3">
				<div class="row mx-0 bg-white justify-content-between p-2">
					<div class="col-9 fs-5">{{ singleCase.categoryName }}</div>
					<div class="col-3 text-center fs-5 rounded case-status" :class="'status'+singleCase.status">{{ singleCase.statusName }}</div>
				</div>
				<div style="margin-top: 10px">
					<div class="row mx-0 my-2"  v-for="(value, key) in caseDetail" :key="key" :class="value.replyForm.role == 1 ? 'context' : 'context-customer'">
						<div v-if="value.replyForm.roleName=='客服'" class="bg-primary text-white py-1 reply-title">
							客服回覆
						</div>
						<div class="text-white py-1 reply-title" v-else style="background-color:gray;">您送出的訊息</div>
						<div class="row text-start bg-white py-2" style="font-size: 18px; word-wrap:break-word;" v-html="value.replyForm.content.replaceAll('\n', '<br/>')"></div>
						<div class="row text-start bg-white py-2" style="font-size: 14px">
							{{ dateFormat(value.replyForm.createdOn, 'YYYY')-1911+'.'+dateFormat(value.replyForm.createdOn, 'MM.DD HH:mm') }}
						</div>
					</div>
				</div>
				<div class="row mx-0 bg-white" v-if="singleCase.status == 1 || singleCase.status == 2 || singleCase.status == 3">
					<div class="col-9" style="padding-top:10px; padding-bottom:10px; padding-left:30px">
						<input type="text" style="width:100%; height: 3rem;" v-model="replyContent">
					</div>
					<div class="col-3 context-btn">
						<button class="btn btn-primary" @click="replyCase">送出</button>
					</div>
				</div>
			</div>
		</div>
	</LayoutWeb>
</template>

<script setup>
import { inject, ref, onMounted } from 'vue';
import LayoutWeb from '@/components/LayoutWeb.vue';
import { useRoute  } from 'vue-router';

const showErrorMessage = inject('showErrorMessage');
const axios = inject('axios');
const token = inject('token');
const route = useRoute();
const router = inject('router');
const dateFormat = inject('dateFormat');
const isNetworkError = inject('isNetworkError');
const caseId = ref(route.params.caseId); //前一頁傳入的ID

onMounted(() => {
	fetchCaseDetail();
});

//取得案件資料
const singleCase = ref({});
//取得對話紀錄
const caseDetail = ref([]);
const fetchCaseDetail =  async() => {
	await axios.post("/api/public/case/getCase",{apiToken: token,caseItemId: caseId.value})
	.then((response)=>{
		if (response.data.success) {
			singleCase.value = response.data.case;
			if (singleCase.value.status == 1) {
				singleCase.value.statusName = '已寄出';
			} else if (singleCase.value.status == 2 || singleCase.value.status == 3) {
				singleCase.value.statusName = '已回覆';
			} else {
				singleCase.value.statusName = '已結案';
			}
			caseDetail.value = response.data.replyList;
			//判斷是否有關聯的訂單編號
			if(response.data.case.relatedOrderNo){
				getOrderDetail(response.data.case.relatedOrderNo);
			}
		} else {
			goBack();
		}
	})
	.catch(function (error) {
		if (!isNetworkError(error)) {
			console.log("fail");
			console.log(error);
		}
	});
}


//傳送回覆
const replyContent = ref(null);
const replyCase = async() => {
	try {
		const formData = new FormData();
		formData.append('ApiToken', token);
		formData.append('CaseItemId', caseId.value);
		formData.append('Content', replyContent.value);
		if (replyContent.value != null) {
			const response = await axios.post('/api/public/case/replyCase', formData);
			fetchCaseDetail();
			console.log(response.data);
			replyContent.value = null;
		} else {
			showErrorMessage("請輸入訊息");
		}
	} catch (error) { 
		if (!isNetworkError(error)) {
		console.log('replyCase API Error'+ error)
		}
	}
}

const goBack = ()=>{
    router.push({
		name: "caseRecord"
	});
}

const askDetail = ref({
	createOn:'',
	order:'',
	orderType:'',
	orderSource:'',
	shippingMethod:'',
	shippingFee:'',
	totalProductAmount:'',
	totalMilitaryPoints:''
})

const getOrderDetail = async(orderNo)=>{
	try{
		const response = await axios.post('/api/public/orders/query/detail',{
			"apiToken":token,
			"orderNo":orderNo
		});
		console.log(response.data);
		if(response.data.success){
			askDetail.value.order = response.data.data.order.orderNo;
			askDetail.value.createOn = response.data.data.order.createdOn;
			askDetail.value.orderType = response.data.data.order.orderType == 1? '一般商品':response.data.data.order.orderType == 2?"量身商品":"預購商品";
			askDetail.value.orderSource = response.data.data.order.orderSource == 1 ? '一般EC平台銷售訂單':'pos訂單';
			askDetail.value.shippingMethod = response.data.data.order.shippingMethod == 1?'門市取貨':'宅配至個人地址';
			askDetail.value.shippingFee = response.data.data.order.shippingFee;
			askDetail.value.totalProductAmount = response.data.data.order.totalProductAmount;
			askDetail.value.totalMilitaryPoints = response.data.data.order.totalMilitaryPoints;
			orderMap.value = orderMapStatus.get(response.data.data.order.orderStatus);
			console.log(askDetail.value);
		}else{
			showErrorMessage(response.data.message)
		}
	}catch(error){
		if (!isNetworkError(error)) {
		console.error(' casesRecordAPI 請求失敗' + error);
		}
	}
}

//訂單狀態用
const orderMap = ref('');//訂單狀態MAP
const orderMapStatus = new Map([
[100, '已取消'],
    [101, '未付款'],
    [102, '待付款'],
    [110, '已付款'],
    [115, '揀貨中'],
    [120, '配送中'],
    [121, '部分出貨'],
    [130, '已送達'],
    [131, '部分送達指定門市(待取貨)'],
    [190, '已取貨'],
    [191, '部分取貨'],
    [192, '未收貨退貨'],
    [200, '已取消'],
    [201, '退貨訂單成立'],
    [210, '已安排退貨物流'],
    [220, '退貨商品已收件(已簽收)'],
    [221, '部分退貨商品已收件(已簽收)'],
    [230, '退貨商品已返回倉庫'],
    [231, '退貨商品已返回倉庫'],
    [290, '完成確認'],
    [291, '部分完成'],
    [300, '已取消'],
    [301, '已成立'],
    [310, '已付款-理貨中'],
    [320, '已出貨'],
    [321, '部分出貨'],
    [330, '已送達指定門市(待取貨)'],
    [331, '部分送達指定門市(待取貨)'],
    [340, '完成(門市取貨 / 已送達指定地址)'],
    [341, '部分完成(門市取貨 / 已送達指定地址)'],
    [350, '退貨商品已收件(已簽收)'],
    [351, '部分退貨商品已收件(已簽收)'],
    [360, '退貨商品已返回倉庫'],
    [361, '部分退貨商品已返回倉庫'],
    [390, '已取貨'],
    [391, '退貨商品已確認'],
    [396, '已回收'],
])
</script>

<style scoped>
.context {
	/* border: 1px solid #666; */
	background: #fff3cd;
	word-wrap:break-word;
	justify-content: center;
}
.context-customer {
	background: #d1e7dd;
	word-wrap:break-word;
	justify-content: center;
}

.case-status {
	font-weight: bold;
	color: white;
}
.case-status.status1 {
	color: black;
	background-color: rgb(230, 230, 230);
}
.case-status.status2 {
	color:white;
	background-color: #64BC64;
}
.case-status.status3 {
	color:white;
	background-color: #64BC64;
}
.case-status.status9 {
	color:white;
	background-color: #115740;
}
.reply-title {
	font-size: 18px;
	line-height: 2;
	font-weight: bold;
}
.context-btn {
	padding-top:10px; 
	padding-bottom:10px;
	display: flex;
	align-items: center;
	justify-content: center;
}
</style>