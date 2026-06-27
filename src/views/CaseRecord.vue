<template>
	<LayoutWeb :active="4" pageTitle="聯繫客服" :showGoBack="true" :goBackRoute="{ name: 'sysUser' }">
		<div class="page">
			<router-link :to="{name: 'serviceCustomer'}" class="case-add ">
				<img alt="add" src="@/assets/img/icon/edit.png" />
				<span>新增聯絡內容</span>
			</router-link>
			<div class="case" v-for="(value, key)  in cases" :key="key" :value="value.caseId">
				<router-link :to="{name: 'caseDetail',params: { caseId: value.caseId }}">
					<div class="row justify-content-between">
						<p class="case-categoryName col-6 font-size-16">{{value.categoryName}}</p>
						<div class="col-4 text-right">
							<span class="case-status" :class="'status'+value.status">{{formatStatus(value.status)}}</span>
						</div>
					</div>
					<hr class="my-2">
					<div class="case-content font-size-14" v-html="truncateContent(value.content, 1000)"></div>
					<div class="row align-items-center">
						<div class="col-auto case-caseTime">{{ dateFormat(value.caseTime, 'YYYY')-1911+'.'+dateFormat(value.caseTime, 'MM.DD HH:mm') }}</div>
					</div>
				</router-link>
			</div>
		</div>
	</LayoutWeb>
</template>

<script setup>
import { inject, ref, onMounted } from 'vue';
import LayoutWeb from '@/components/LayoutWeb.vue';

const axios = inject('axios');
const token = inject('token');
const isNetworkError = inject('isNetworkError');
const dateFormat = inject('dateFormat');

const truncateContent = (content, maxLength) => {
	if (!maxLength) maxLength = 20;
	let c = content.length > maxLength ? content.substring(0, maxLength) + "..." : content;
	return c.replaceAll('\n', '<br/>');
};

const formatStatus = (statusId) => {
	if (statusId == 1) {
		return '已寄出';
	} else if (statusId == 2 || statusId == 3) {
		return '已回覆';
	} else {
		return '已結案';
	}
}

const cases = ref([]);
const casesList = async () => {
	try {
		const casesGet= await axios.post('/api/public/case/getCaseList',{apiToken: token});
		cases.value = casesGet.data.reply;
		console.log(cases.value);
	} catch (error) { 
		if (!isNetworkError(error)) {
		console.error(' casesRecordAPI 請求失敗' + error);
		}
	}
}

onMounted(() => {
	casesList();
});
</script>

<style scoped>
.case-add {
    display: flex;
	background-color: white;
	width: calc(100% - 3rem);
	text-align: center;
	margin: 10px 1.5rem;
	border: 1px solid #dee2e6;
	padding: 0.5rem 0;
	justify-content: center;
	border-radius: 5px;
}
.case-add span {
	font-size: 16px;
	margin-left: 20px;
	height: auto;
    display: flex;
    align-items: center;
}
.case-add img {
	width: 40px;
	height: 40px;
}
.case {
	border: 1px solid #dee2e6;
	background-color: white;
	width: calc(100% - 3rem);
	margin: 10px 1.5rem;
	padding: .3rem 1rem;
}
.case p {
	margin: 0%;
}
.case-caseTime {
	font-size: 12px;
}
.case-categoryName {
    font-weight: bold;
	/* border-bottom: 1px solid #dee2e6; */
	padding-top: .5rem;
	padding-bottom: .5rem;
}
.case-content {
	max-height: 4.6rem;
	overflow: hidden;
	text-overflow: ellipsis;
	display: -webkit-box;
	-webkit-box-orient: vertical;
	-webkit-line-clamp: 3;
	padding: .5rem 0;
}
.case-status {
	font-weight: bold;
	border-radius: 3px;
	color: white;
	padding: 5px 10px;
	display: inline-block;
	margin: 5px 0;
}
.case-status.status1 {
	background-color: rgb(230, 230, 230);
	color: black;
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
.text-right {
	text-align: right;
}
a {
	color: #000;
}
</style>