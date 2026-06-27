<template>
	<LayoutWeb :active="4" pageTitle="紅利點數" :showGoBack="true" :goBackRoute="{ name: 'sysUser' }">
        <div class="container bg-white" style="border-bottom: 1px #000 solid;">
            <div class="row px-3 py-3 justify-content-around">
                <div class="fa col-9 pt-1">可使用紅利點數</div>
                <div class="col-3 text-center">{{bonus === null ? 0 : bonus}}pt</div>
                <hr class="m-0">
                <div class="" style="font-size:0.7rem">使用期限：{{ getLastDayOfMonth() }}</div>
            </div>
        </div>
        <div class="container pb-4 bg-white" style="width: 100%;">
            <div class="row mt-3 justify-content-center p-0 mx-0">
                <div class="row col-12 justify-content-center border bg-primary text-white mt-4 rounded-top fs-5">{{pointLog}}</div>
                <div class="row col-12 justify-content-center border py-2 px-0" style="background-color:rgb(234,235,235)">
                    <div class="col-8"></div>
                    <div class="col-2 px-0 text-center">異動</div>
                    <div class="col-2 px-0 text-center">餘額</div>
                </div>
                <div class="row col-12 justify-content-center border py-2 px-0" v-for="(pointSearchRecord,index) in pointSearchRecords" :key="index" style="background-color:rgb(234,235,235)">
                    <div class="col-8">
                        <div v-if="pointSearchRecord.adjustmentSource == 20 || pointSearchRecord.adjustmentSource == 30" class="row">下單時間&nbsp;{{pointSearchRecord.adjustmentTime.substring(0,4)-1911+pointSearchRecord.adjustmentTime.substring(4,16).replace('T',' ')}}</div>
                        <div v-else class="row">異動時間&nbsp;{{pointSearchRecord.adjustmentTime.substring(0,4)-1911+pointSearchRecord.adjustmentTime.substring(4,16).replace('T',' ')}}</div>
                        <div v-if="pointSearchRecord.adjustmentSource == 20 || pointSearchRecord.adjustmentSource == 30" class="row">訂單編號&nbsp;{{pointSearchRecord.orderNo}}</div>
                        <div v-else class="row">異動原因&nbsp;{{pointSearchRecord.adjustmentMemo}}</div>
                    </div>
                    <div class="col-2 d-flex align-items-center p-0 justify-content-center">
                        <div v-if="!pointSearchRecord.isAdd">-</div><div v-else>+</div>{{Math.abs(pointSearchRecord.points)}}
                    </div>
                    <div class="col-2  d-flex align-items-center p-0 justify-content-center">
                        {{pointSearchRecord.balance}}
                    </div>
                </div>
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

//點數查詢
const bonus = ref(0);
const now = new Date();
const year = now.getFullYear();
const formattedYear = year.toString()
const pointSearchRecords = ref([]);
const pointLog = ref('點數使用紀錄');

const getPointSearch = ()=>{
	axios.post('/api/public/member/bonus',{year:formattedYear,apiToken:token}).then(res => {
		if(res.data != null){
			if (res.data.success){
                bonus.value = res.data.form.bonus;
                if(res.data.form.records.length>0){
                    pointSearchRecords.value = res.data.form.records;
                }else{
                    pointLog.value ="您尚未獲得紅利點數";
                }
			}
			console.log(pointSearchRecords.value);
		}
	}).catch(function (error) {
        if (!isNetworkError(error)) {
		console.log(error);
        }
	})
}

const today = new Date();
const getLastDayOfMonth = () => {
  const year = today.getFullYear() - 1911; 
  const lastDay = new Date(today.getFullYear(), today.getMonth() + 1, 0);
  const options = { year: 'numeric', month: '2-digit', day: '2-digit' };
  const dateString = lastDay.toLocaleDateString(undefined, options).replace(/\//g, '-');
  return `${year}${dateString.substring(4)}`;
};

onMounted(() => {
    getPointSearch();
});
</script>