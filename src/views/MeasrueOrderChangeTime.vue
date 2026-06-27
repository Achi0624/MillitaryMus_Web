<template>
    <LayoutWeb :active="3" pageTitle="量制訂單修改" :showGoBack="true">
        <div class="accordion bg-white" id="accordionExample" style="text-align: left;">
            <div class="row mx-0 mb-4">
                <div class="col-12 measure-date">預約日期</div>
                <div class="col-6">
                    <div class="row">
                        <div style="font-size: 18px">日期</div>
                    </div>
                    <div class="row mx-0 py-1">
                        <input type="text" id="selectDate" class="flatpickr-datetimepicker" style="height: 2.5rem;" placeholder="YYY-MM-DD" v-model="orderForm.selectDateROC" autocomplete="off">
                    </div>
                </div>
                 <div class="col-6">
                    <div class="row">
                        <div style="font-size: 18px">時間</div>
                    </div>
                    <div class="row mx-0 py-1" @click="checkConditions()">
                        <select style="height: 2.5rem;" v-model="selectTime" >
                            <option v-for="(value, key) in dateTimeList" :key="key" :value="value">{{ formatTime(value.startTime) }} - {{ formatTime(value.endTime) }}</option>
                        </select>
                    </div>
                </div>
            </div>
            <div class="row mx-0" style="background-color:#666"> 
                <div class="col-3 text-center text-white fs-5 px-0">選擇門市</div>
                <div class="col-9 text-center text-white fs-5 px-0">已預約門市：{{ selectedStore.pC_Name }}</div>
            </div>
            <div class="tailored-overflow">
                <div class="accordion-item" v-for="item in pcCityListTailored" :key="item.id">
                    <h2 class="accordion-header pcItem" :id="'heading' + item.id" >
                        <button type="button" class="accordion-button custom-accordion-button collapsed" 
                            data-bs-toggle="collapse" 
                            :data-bs-target="'#collapse' + item.id" 
                            :aria-expanded="true"
                            :aria-controls="'collapse' + item.id">
                            <span style="width: 100%; display: inline-block;">{{ item.value }}</span>
                        </button>
                    </h2>
                    <div :id="'collapse' + item.id" class="accordion-collapse collapse" 
                        :aria-labelledby="'heading' + item.id" 
                        data-bs-parent="#accordionExample">
                        <div v-for="(value, key) in pcListTailored" :key="key" @click="selectStore(value)">
                            <div 
                            class="accordion-body border-line" 
                            v-if="item.id === value.cityId"
                            :class="{ 'bg-primary text-white': value === selectedStore }">{{ value.pC_Name }}</div>
                        </div>
                    </div>
                </div>
            </div>
            <div class="bg-primary text-center fs-5 text-white col-5 my-2 mx-auto py-2" @click="changeReservationTime" role="button">
                更換量製時間
            </div>
        </div> 
    </LayoutWeb>
</template>

<script setup>
import LayoutWeb from "@/components/LayoutWeb.vue";
import { inject,ref,onMounted } from 'vue';
import { useRoute} from 'vue-router';
import flatpickr from "flatpickr";
import "flatpickr/dist/flatpickr.css";
import { MandarinTraditional } from "flatpickr/dist/l10n/zh-tw.js"
import "flatpickr/dist/plugins/monthSelect/style.css";

const route = useRoute();
const router = inject('router');
const token = inject('token');
const axios = inject('axios');
const showErrorMessage = inject('showErrorMessage');
const showSuccessMessage = inject('showInfoMessage');
const isNetworkError = inject('isNetworkError');

const orderForm = ref({
	apiToken: token,
    orderNo:null,
	selectDateROC:null,
    pC_RSId: null,
    storeNo:null
});
const orderNo = ref();
const isRun = ref(false);

onMounted(() => {
    orderNo.value = route.query.orderNo;
    orderForm.value.orderNo = orderNo.value;
    initDateTime();
    fetchPCList();
    getOrderDetail();
});

const selectDate = ref();
const initDateTime = ()=>{
	setTimeout(() => {
		flatpickr("#selectDate", {
			locale: MandarinTraditional,
			enableTime: false,
			time_24hr: true,
			disableMobile: true,
			formatDate: function(date) {
				var m = moment(date);
				return (m.year()-1911)+"-"+m.format("MM-DD");
			},
			onClose: function(selectedDates) {
				let s = "";
				if (selectedDates.length>0) {     
					s = moment(selectedDates[0]).format("YYYY-MM-DD");
				}
				selectDate.value = s;
				getMeasureTimeList();
			},
			onOpen: function(selectedDates, dateStr, instance) {
				$(instance.currentYearElement).on("blur", function() {
					var y = parseInt(this.value);
					if (y < 1900) y = y + 1911;
					instance.changeYear(y);
				});
				setTimeout(() => {
					if (selectDate.value) {
						instance.currentYearElement.value = moment(selectDate.value).year() - 1911;
					} else {
						var y = parseInt(instance.currentYearElement.value);
						if (y > 1900) y = y - 1911;
						instance.currentYearElement.value = y;
					}
				}, 0);
			},
			onMonthChange: function(selectedDates, dateStr, instance) {
				setTimeout(() => {
					var y = parseInt(instance.currentYearElement.value);
					if (y > 1900) y = y - 1911;
					instance.currentYearElement.value = y;
				}, 0);
			},
			onYearChange: function(selectedDates, dateStr, instance) {
				setTimeout(() => {
					var y = parseInt(instance.currentYearElement.value);
					if (y > 1900) y = y - 1911;
					instance.currentYearElement.value = y;
				}, 0);
			}
		});
	}, 500);
}

// 選中的門市、日期、時段
const selectedStore = ref("");
const selectTime = ref();
const dateTimeList = ref();
const getMeasureTimeList = async () => {
	selectTime.value = null
	dateTimeList.value = []
	try{
		// console.log("getMeasureTimeList selectDate", selectDate.value);
		if (selectDate.value && selectedStore.value) {
			// console.log(selectedStore.value.id);
			const response = await axios.post('/api/public/measure/GetMeasureTimeList',{
				pcId: selectedStore.value.id,
				dateTime: selectDate.value
			})
			// console.log(response.data);
			if (response.data.reservationsetting != null ) {
				dateTimeList.value = response.data.reservationsetting;
                //console.log(dateTimeList.value);
				//移除已滿的時段
				dateTimeList.value = dateTimeList.value.filter(timeSlot => timeSlot.reservationQty < timeSlot.maximumQty);
	
				// 在這裡按照開始時間排序
				dateTimeList.value.sort((a, b) => a.startTime.localeCompare(b.startTime));
				//console.log("getMeasureTimeList", dateTimeList.value);
			}else{
				// console.log(selectedStore.value);
				showErrorMessage("很抱歉，"+selectedStore.value.pC_Name+(selectDate.value.substring(0,4)-1911+selectDate.value.substring(4,10))+"未開放量製預約，請您重新選擇");
			}
		}
	} catch (error) {
		if (!isNetworkError(error)) {
			console.log('GetMeasureTimeList API Error:', error);
			showErrorMessage('目前無法查詢到資料，請稍後再試，或請聯繫客服');
		}
	}
};

const checkConditions = () => {
	if (!selectedStore.value) {
		showErrorMessage('不好意思，請先選擇門市');
	} else if (!selectDate.value) {
		showErrorMessage('不好意思，請先選擇日期');
	}
}

// 點擊門市時觸發的函數
const selectStore = (store) => {
	//console.log(store);
    orderForm.value.storeNo = store.storeNo;
	selectedStore.value = store;
	getMeasureTimeList();
}

//門市列表
const pcList = ref({});
const pcListFiter = ref([]);
const pcListTailored = ref([]);
const pcCityListTailored = ref([]);
const fetchPCList = async() => {
	try {
		const response = await axios.get('/api/public/measure/physicalChannel');
		pcList.value = response.data;

		for (let item in pcList.value.pc) {
			// console.log(pcList.value.pc[item].serviceItem3);
			if (pcList.value.pc[item].serviceItem3) {
				//add pcList.value.pc[item] to pcListFiter
				pcListFiter.value.push(pcList.value.pc[item]);
			}
			if (pcList.value.pc[item].serviceItem2) {
				//add pcList.value.pc[item] to pcListFiter
				pcListTailored.value.push(pcList.value.pc[item]);

				//有量制預約門市的縣市
				const newCity = {
					value: pcList.value.pc[item].city,
					id: pcList.value.pc[item].cityId
				};
				//判斷是否有重複的縣市
				const isCityDuplicate = pcCityListTailored.value.some(cityObj => {
					return cityObj.id === newCity.id;
				});

				if (!isCityDuplicate) {
					pcCityListTailored.value.push(newCity);
				}
				//根據ID做排序
				// pcCityListTailored.value.sort((a, b) => a.id - b.id);
			}
		}
		pcListFiter.value.sort((a, b) => a.cityId - b.cityId);
		pcCityListTailored.value.sort((a, b) => a.id - b.id);
	} catch (error) {
		if (!isNetworkError(error)) {
			console.log("fetchPCList API error : " + error);
		}
	}
}

// 對時間進行格式化
const formatTime = (time) => {
  const date = new Date(time);
  const hours = String(date.getHours()).padStart(2, '0');
  const minutes = String(date.getMinutes()).padStart(2, '0');
  return `${hours}:${minutes}`;
};

//訂單明細
const orderDetail = ref({});

const getOrderDetail = async()=>{
    try{
        const response = await axios.post('/api/public/orders/query/detail',{
            "apiToken":token,
            "orderNo":orderNo.value
        });
        //console.log('orderDetail:', response.data);
        if(response.data.success){
            orderDetail.value = response.data.data.order;
        }else{
            showErrorMessage(response.data.message);
        }

    } catch (error) {
		if (!isNetworkError(error)) {
			console.log("getOrderDetal error : " + error);
		}
	}
}

//修改量身預約訂單
const changeReservationTime = async()=>{
    try{
		if (isRun.value){
			return;
		}
		isRun.value = true;

        if((orderForm.value.selectDateROC == null ||  orderForm.value.storeNo == null) || !selectTime.value){
            showErrorMessage("請輸入您要預約的日期時間與門市");
			isRun.value = false;
            return;
        }
        const _selectDate = ref(null);
		_selectDate.value = new Date(selectTime.value.startTime);
        // 轉換為 Date 物件
        
        if ( _selectDate.value > Date.now()) {
            orderForm.value.pC_RSId = selectTime.value ? selectTime.value.id : null;
            
        } else {
			orderForm.value.selectDateROC = '';
			selectTime.value = '';
			isRun.value = false;
            showErrorMessage('不好意思，不可預約過去的日期');
			return;
        }
		//console.log("update measure time, orderForm: ", orderForm.value);
        const response = await axios.post('/api/public/orders/update-measure-time', orderForm.value);
        if (response.data.success) {
            showSuccessMessage(response.data.message, () => { router.push({ name:"orderDetail", query: { orderNo: orderForm.value.orderNo } }) });
        } else {
            showErrorMessage(response.data.message);
        }
		isRun.value = false;
    } catch (error) {
		if (!isNetworkError(error)) {
			console.log("change reservation time error : " + error);
		}
		isRun.value = false;
	}
}
</script>

<style scoped>
.measure-date{
    border-bottom: 1px #dee2e6 solid;
    padding-bottom: 10px;
    margin-bottom: 10px;
    font-weight: bold;
    font-size: 20px;
}
.custom-accordion-button {
  color: var(--bs-accordion-color);
  background-color: var(--bs-accordion-bg);
  border-color: var(--bs-accordion-border);
}
.accordion-button::after {
    flex-shrink: 0;
    width: var(--bs-accordion-btn-icon-width);
    height: var(--bs-accordion-btn-icon-width);
    margin-left: auto;
    content: "";
    background-image: url("@/assets/img/navy/plus.png");
    background-repeat: no-repeat;
    background-size: var(--bs-accordion-btn-icon-width);
    transition: var(--bs-accordion-btn-icon-transition);
}
.accordion-button:not(.collapsed)::after {
    background-image: url("@/assets/img/navy/minus.png");
    /* transform: var(--bs-accordion-btn-icon-transform); */
}
.accordion-body {
    padding: var(--bs-accordion-body-padding-y) calc(var(--bs-accordion-body-padding-x) * 2);
}
.pcItem {
	border-bottom: var(--bs-accordion-border-width) solid #666;
}
.accordion-button:not(.collapsed) {
    box-shadow: inset 0 calc(-1 * var(--bs-accordion-border-width)) 0 #666;
}
.tailored-overflow {
    overflow-y: auto;
    height: 100%
}
.border-line {
	border-bottom: 1px solid #8F8F8F;
}
</style>