<template>
    <LayoutWeb :active="3" pageTitle="訂單查詢" :showGoBack="true">
        <div style="background-color:rgb(234,235,235)">
            <div class="row justify-content-center m-0" >
                <div class="row my-2 justify-content-center align-items-center p-0">
                    <input type="text" id="queryDate" class="flatpickr-datetimepicker col-5" style="height: 2.5rem;" placeholder="YYY-MM" autocomplete="off">
                    <div class="col-1"></div>
                    <select class="col-5 py-1" v-model="selectOrderStatusOption" style="color:gray;cursor: pointer;">
                        <option value="">全部</option>
                        <option value="110,115,120,121,130,131,310,320,321,330,331">未取貨</option>
                        <option value="100,300">取消</option>
                        <option value="101,102">待付款</option>
                        <option value="190,191,350,351,360,361,390,391">已取貨</option>
                    </select>
                </div>
                <div class="row my-2 justify-content-center align-items-center p-0">
                    <input class="col-11 py-1" type="text" v-model="queryOrder" placeholder="輸入商品名稱或訂單編號"/>
                </div>
                <div class="row my-2 justify-content-center align-items-center mb-4 p-0">
                    <button type="button" class="col-11 btn btn-primary fs-4" @click="getOrderList(false)">查詢</button>
                </div>
                <div class="row justify-content-center align-items-center p-2  font-size-14"  v-for="(orderList, index) in orderLists" :key="index">
                    <router-link class="col-12" :to="{name:'orderDetail', query: { orderNo: orderList.order.orderNo}}">
                        <div class="bg-white p-3" style="cursor: pointer; color:black">
                            <div class="row justify-content-center align-items-center">
                                <div class="col-9 font-size-16">
                                    成立日期:&nbsp;{{ orderList.order.createdOn.substring(0,4)-1911+orderList.order.createdOn.substring(4,10) }}<br>
                                    訂單編號:&nbsp;{{orderList.order.orderNo}}
                                </div>
                                <div class="col-3 p-0">
                                    <div v-if="orderList.agentName && !orderList.order.alterStatus" class="text-white text-center fs-6" style="background-color:#64BC64">{{ orderList.agentName }}</div>
                                    <div v-else-if="orderList.order.alterStatus != null" class="text-white text-center fs-6" style="background-color:#64BC64">
                                        {{ orderList.order.alterStatus == 1 ? "已申請退貨" : orderList.order.alterStatus == 2 ? "已申請換貨" : orderList.order.alterStatus == 3 ? "已申請退貨與換貨" : orderList.order.alterStatus == 4 ? "已申請返修" : "" }}
                                    </div>
                                </div>
                            </div>
                            <hr>
                            <div  v-if="orderList.orderProductDetailList.length > 0">
                                {{ orderList.orderProductDetailList[0].productName }}
                            </div>
                            <hr>
                            <div class="row justify-content-between font-size-16">
                                <div class="col-5 text-start">
                                    訂單金額
                                </div>
                                <div class="col-5 text-end font-number" style="color:#F7931E">
                                    ${{ orderList.order.invoiceAmount+orderList.order.totalMilitaryPoints+orderList.order.totalDiscountPrice }}
                                </div>
                            </div>

                            <!-- 取消單 -->
                            <div class="row mt-2" v-if="orderList.order.orderStatus == 100">
                                <div class="row mt-2">
                                    <div class="col px-0 text-center">未付款</div>
                                    <div v-if="orderList.order.paymentTime" class="col px-0 text-center">已付款</div>
                                    <div class="col px-0 text-center">已取消</div>
                                </div>
                                <div class="row my-3">
                                    <div class="col px-0" style="position: relative;">
                                        <div class="status-circle active"></div>
                                    </div>
                                    <div v-if="orderList.order.paymentTime" class="col px-0" style="position: relative;">
                                        <div class="status-line active"></div>
                                        <div class="status-circle active"></div>
                                    </div>
                                    <div class="col px-0" style="position: relative;">
                                        <div class="status-line" :class="isHasLogisticsStatus(orderList.orderLogisticsDetailList, [100]) ? 'active' : ''"></div>
                                        <div class="status-circle" :class="isHasLogisticsStatus(orderList.orderLogisticsDetailList, [100]) ? 'active' : ''"></div>
                                    </div>
                                </div>
                            </div>

                            <!-- 非取消單 -->
                            <div class="row mt-2 font-size-14" v-if="orderList.order.orderSource == 1 && orderList.order.orderStatus !=100">
                                <!-- {{ console.log('orderList.order:', orderList.order) }} -->
                                <div class="col px-0 text-center">{{ Math.floor(orderList.order.orderStatus / 100) === 1 ? "未付款" : "已申請" }}</div>
                                <div class="col px-0 text-center" v-if="orderList.order.orderType % 3 === 2 && !orderList.order.isCurrentSize && orderList.order.orderMeasrueType !== '5'">已量身</div>
                                <div class="col px-0 text-center" v-if="orderList.order.orderType % 3 === 2 && !orderList.order.isCurrentSize && orderList.order.orderMeasrueType !== '5'">已確認</div>
                                <div class="col px-0 text-center" v-if="orderStatusOpen(orderList, 110, 310)">{{ Math.floor(orderList.order.orderStatus / 100) === 1 ? "已付款" : orderList.order.orderType % 3 == 2 ? "已返修" : "已確認" }}</div>
                                <div class="col px-0 text-center" v-if="orderStatusOpen(orderList, [115, 116], 315)">{{orderList.order.orderType % 3 == 2 ? '訂製中' : orderList.order.orderType % 3 == 0 ? '預購中' :'揀貨中'}}</div>
                                <div class="col px-0 text-center" v-if="orderStatusOpen(orderList, 120, 320)">配送中</div>
                                <div class="col px-0 text-center" v-if="orderStatusOpen(orderList, 130, 330) && orderList.order.shippingMethod === 1">已送達</div>
                                <div class="col px-0 text-center" v-if="orderStatusOpen(orderList, 190, 390)">已取貨</div>
                                <div class="col px-0 text-center" v-if="orderStatus96Open(orderList)">已回收</div>
                                <div class="col px-0 text-center" v-if="orderStatus92Open(orderList)">已退貨</div>
                                <div class="col px-0 text-center" v-if="orderStatus300Open(orderList)">已取消</div>
                            </div>
                            <div v-if="orderList.order.orderSource == 1 && orderList.orderLogisticsDetailList.length>0 && orderList.order.orderStatus !=100" class="row my-3">
                                <!-- 未付款 -->
                                <div class="col px-0" style="position: relative;">
                                    <div class="status-circle active"></div>
                                </div>
                                <!-- 量身 -->
                                <div class="col px-0" style="position: relative;" v-if="orderList.order.orderType % 3 === 2 && !orderList.order.isCurrentSize && orderList.order.orderMeasrueType !== '5'">
                                    <div class="status-line" :class="orderList.order.isMeasured == true && orderList.order.measurementsTime != null ? 'active' : ''"></div>
                                    <div class="status-circle" :class="orderList.order.isMeasured == true && orderList.order.measurementsTime != null ? 'active' : ''"></div>
                                </div>
                                <!-- 確認 -->
                                <div class="col px-0" style="position: relative;" v-if="orderList.order.orderType % 3 === 2 && !orderList.order.isCurrentSize && orderList.order.orderMeasrueType !== '5'">
                                    <div class="status-line" :class="orderList.order.measurementsDataConfirmStatus == 2 && orderList.order.measurementsDataConfirmTime != null ? 'active' : ''"></div>
                                    <div class="status-circle" :class="orderList.order.measurementsDataConfirmStatus == 2 && orderList.order.measurementsDataConfirmTime != null ? 'active' : ''"></div>
                                </div>
                                <!-- 已付款 已返修-->
                                <div class="col px-0" style="position: relative;" v-if="orderStatusOpen(orderList, 110, 310)">
                                    <div class="status-line" :class="isHasLogisticsStatus(orderList.orderLogisticsDetailList, [110, 310]) ? 'active' : ''"></div>
                                    <div class="status-circle" :class="isHasLogisticsStatus(orderList.orderLogisticsDetailList, [110, 310]) ? 'active' : ''"></div>
                                </div>
                                <!-- 揀貨 & 訂製 -->
                                <div class="col px-0" style="position: relative;" v-if="orderStatusOpen(orderList, [115, 116], 315)">
                                    <div class="status-line" :class="isHasLogisticsStatus(orderList.orderLogisticsDetailList, [115, 315, 116]) ? 'active' : ''"></div>
                                    <div class="status-circle" :class="isHasLogisticsStatus(orderList.orderLogisticsDetailList, [115, 315, 116]) ? 'active' : ''"></div>
                                </div>
                                <!-- 配送中 -->
                                <div class="col px-0" style="position: relative;" v-if="orderStatusOpen(orderList, 120, 320)">
                                    <div class="status-line" :class="isHasLogisticsStatus(orderList.orderLogisticsDetailList, [120, 320]) ? 'active' : ''"></div>
                                    <div class="status-circle" :class="isHasLogisticsStatus(orderList.orderLogisticsDetailList, [120, 320]) ? 'active' : ''"></div>
                                </div>
                                <!-- 已送達 -->
                                <div class="col px-0" style="position: relative;" v-if="orderList.order.shippingMethod === 1 && orderStatusOpen(orderList, 130, 330)">
                                    <div class="status-line" :class="isHasLogisticsStatus(orderList.orderLogisticsDetailList, [130, 330]) ? 'active' : ''"></div>
                                    <div class="status-circle" :class="isHasLogisticsStatus(orderList.orderLogisticsDetailList, [130, 330]) ? 'active' : ''"></div>
                                </div>
                                <!-- 已取貨 -->
                                <div class="col px-0" style="position: relative;" v-if="orderStatusOpen(orderList, 190, 390)">
                                    <div class="status-line" :class="isHasLogisticsStatus(orderList.orderLogisticsDetailList, [190, 390]) ? 'active' : ''"></div>
                                    <div class="status-circle" :class="isHasLogisticsStatus(orderList.orderLogisticsDetailList, [190, 390]) ? 'active' : ''"></div>
                                </div>
                                <!-- 已回收 -->
                                <div class="col px-0" style="position: relative;" v-if="orderStatus96Open(orderList)">
                                    <div class="status-line" :class="isHasLogisticsStatus(orderList.orderLogisticsDetailList, [396]) ? 'active' : ''"></div>
                                    <div class="status-circle" :class="isHasLogisticsStatus(orderList.orderLogisticsDetailList, [396]) ? 'active' : ''"></div>
                                </div>
                                <!-- 已退貨-未取貨退貨 -->
                                <div class="col px-0" style="position: relative;" v-if="orderStatus92Open(orderList)">
                                    <div class="status-line" :class="isHasLogisticsStatus(orderList.orderLogisticsDetailList, [192]) ? 'active' : ''"></div>
                                    <div class="status-circle" :class="isHasLogisticsStatus(orderList.orderLogisticsDetailList, [192]) ? 'active' : ''"></div>
                                </div>
                                <!-- 已取消-換貨取消 -->
                                <div class="col px-0" style="position: relative;" v-if="orderStatus300Open(orderList)">
                                    <div class="status-line active"></div>
                                    <div class="status-circle active"></div>
                                </div>
                            </div>
                        </div>
                    </router-link>
                </div>
            </div>
        </div>
    </LayoutWeb>
</template>

<script setup>
import LayoutWeb from "@/components/LayoutWeb.vue";
import {ref, onMounted ,inject,} from 'vue';
import flatpickr from "flatpickr";
import "flatpickr/dist/flatpickr.css";
import { MandarinTraditional } from "flatpickr/dist/l10n/zh-tw.js"
import monthSelectPlugin from "flatpickr/dist/plugins/monthSelect";
const showErrorMessage = inject('showErrorMessage');
const axios = inject('axios');
const isNetworkError = inject('isNetworkError');

//訂單查詢
const selectOrderStatusOption = ref("");//下拉選單，訂單狀態
const queryOrder = ref("");//商品名稱或訂單編號
const orderLists = ref([]);//查詢訂單列表
// const OrderLogisticsDetail = ref([]);//物流的列表
const customerId = ref(null);// 會員Id

const getOrderList = async(firstQuery) => {
	try {
        //訂單查詢
		const minDate = new Date();
		minDate.setFullYear(minDate.getFullYear()-1);
		const formattedMinDate = minDate.toISOString().split('T')[0]
		if(queryDate.value < formattedMinDate){
            showErrorMessage("僅提供1年的查詢範圍");
			return;
		}
        queryOrder.value = queryOrder.value.trim();
        const response = await axios.post('/api/public/orders/query/list', {
            "apiToken":  cookieToken.value,
            "orderStatus":  selectOrderStatusOption.value,
            "orderTime":  queryDate.value,
            "productOrOrder":  queryOrder.value,
            "isDefault": firstQuery.value
        });
        //console.log(response.data);
        if(response.data.success){
            customerId.value = response.data.customerId;
            if(response.data.list.length>0){
                // showMessage(response.data.message);
                if(firstQuery){
                    //orderLists.value = response.data.list.slice(0,3); 取消首次查詢只查前3筆
                    orderLists.value = response.data.list;
                }else{
                    orderLists.value = response.data.list;
                }
                
                orderLists.value.forEach((orderDetail) => {
                    checkOrderAgent(orderDetail);
                });
            }else{
                orderLists.value = response.data.list;
                // showErrorMessage('查無訂單');
            }
        } else {
            showErrorMessage(response.data.message);
        }
        
	} catch(error) {
        if (!isNetworkError(error)) {
            console.log("api請求失敗",error)
        }
	}
}

//判斷是不是換貨單
function isExchangeOder(orderList) {
    return Math.floor(orderList.order.orderStatus / 100) === 3 && orderList.order.orderType % 3 != 2;
}

//通用
function orderStatusOpen(orderList, code1, code2) {
    if(isExchangeOder(orderList)) {
        //換貨單 不顯示
        return false; 
    } else if(isHasLogisticsStatus(orderList.orderLogisticsDetailList, [300]) && !isHasLogisticsStatus(orderList.orderLogisticsDetailList, [code2])) {
        //返修取消單 且 沒有此物流狀態 不顯示
        return false;
    } else if (isHasLogisticsStatus(orderList.orderLogisticsDetailList, [192]) && !isHasLogisticsStatus(orderList.orderLogisticsDetailList, [code1])) {
        //未收貨退貨 且 沒有此物流狀態 不顯示
        return false;
    } else {
        return true;
    }
}

//判斷192
function orderStatus92Open(orderList) {
    if(orderList.order.orderStatus === 192) {
        return true
    } else {
        return false
    }
}

//判斷396
function orderStatus96Open(orderList) {
    if(isExchangeOder(orderList) && orderList.order.orderStatus != 300) {
        return true
    } else {
        return false
    }
}

//判斷換貨300取消
function orderStatus300Open(orderList){
    if(orderList.order.orderStatus == 300){
        return true
    } else {
        return false
    }
}

//判斷訂單是否為代領訂單
const checkOrderAgent = (orderDetail) => {
    var notPickUpStatus = [110, 115, 120, 130];
    orderDetail.agentName = '';
    if (orderDetail.orderAgent) {
        // 自己的訂單請人代領
        if (orderDetail.order.customerId == customerId.value) {
            // 別人未回覆，自己領了，不show
            // 別人拒絕
            if ((orderDetail.orderAgent.status == 1 && !notPickUpStatus.includes(orderDetail.order.orderStatus))
             || (orderDetail.orderAgent.status == 2 && orderDetail.orderAgent.isDelete)) {
                return;
            }
            if (orderDetail.orderAgent.status == 1) {
                orderDetail.agentName = '已委託代領(未回覆)';
            } else {
                orderDetail.agentName = '已委託代領(已接受)';
            }
        } else
        // 代領別人的訂單
        {
            if (orderDetail.orderAgent.status == 1) {
                orderDetail.agentName = '代領訂單(未回覆)';
            } else if (orderDetail.orderAgent.isDelete == false) {
                orderDetail.agentName = '代領訂單(已接受)';
            }
        }
    }
};

//確認是否有這個物流明細狀態
const isHasLogisticsStatus = (list, codes) => {
  return list.some(item => codes.includes(item.logisticsStatusCode));
};

//訂單排序
// const sortedOrderLists = computed(() => {
// 	return [...orderLists.value].sort((a, b) => b.CreatedOn.localeCompare(a.CreatedOn));
// });

//查詢月份
const queryDate = ref('');

//預設時間上上個月
const calculateDates = () => {
  const now = new Date();

  // 獲取上上個月
  now.setMonth(now.getMonth() - 2);

  // 提取年份和月份
  const year = now.getFullYear();
  const month = (now.getMonth() + 1).toString().padStart(2, '0'); // `getMonth()` 是 0-11，需加 1

  // 格式化為 YYYY-MM
  const resultDate = ref(`${year}-${month}`);
  
  // 設定為查詢日期
  queryDate.value = resultDate.value;

  console.log('上上個月的年份與月份:', resultDate.value);
};

const cookieToken = ref("");
var firstQuery = ref(true);

onMounted(()=>{
    window.localStorage.removeItem('anchorProductId');
    cookieToken.value = getCookie("cookie_token");
    calculateDates();
    setTimeout(() => {
        flatpickr("#queryDate", {
            locale: MandarinTraditional,
            enableTime: false,
            disableMobile: true,
            formatDate: function(date) {
                var m = moment(date);
                return (m.year()-1911)+"/"+m.format("MM");
            },onClose: function(selectedDates) {
				let s = "";
				if (selectedDates.length>0) {     
					s = moment(selectedDates[0]).format("YYYY-MM");
				}
				queryDate.value = s;
			},
			onOpen: function(selectedDates, dateStr, instance) {
				$(instance.currentYearElement).on("blur", function() {
					var y = parseInt(this.value);
					if (y < 1900) y = y + 1911;
					instance.changeYear(y);
				});
				setTimeout(() => {
					if (queryDate.value) {
						instance.currentYearElement.value = moment(queryDate.value).year() - 1911;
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
			},
            "plugins": [ new monthSelectPlugin()]
        });
	}, 500);
    getOrderList(firstQuery);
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
:deep(#content) {
	background: #EAEBEB;
}
</style>