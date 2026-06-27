<template>
    <LayoutWeb :active="3" pageTitle="訂單明細" :showGoBack="true">
        <!-- 訂單資訊 -->
        <div class="bg-white p-3 mb-3">
            <div class="row ">
                <div class="font-size-16 ">訂單資訊</div>
                <hr>
            </div>
            <div class="row justify-content-around">
                <div class="col-4"><img style="cursor: pointer; height: 100px" src="@/assets/img/navy/QRCODE.png" @click="ProductionQRCode()"/></div>
                <div v-if="showQRCode" class="modal-background d-flex justify-content-center">
                    <div class="modal-space-text" @click="hideModal()">
                    </div>
                    <div class="modal-content-text">
                        <div class="modal-header-text py-3">
                            <h5 class="title-font font-size-15pt"><b>訊息</b></h5>
                            <button type="button" class="btn-close me-3" aria-label="Close" @click="hideModal()" style="font-size: 1.5rem;"></button>
                        </div>
                        <div class="row mx-0 px-0 mt-3 mb-3">
                            <div class="col-12 px-2 d-flex align-item-center justify-content-center font-bold font-size-20">
                                <QrcodeVue class="m-3 p-3 border border-2" :value="QRCodeValue" :size="280" level="H"/>
                            </div>
                        </div>
                        <div class="row modal-body text-center font-size-13pt mx-0 mt-3">
                            <div class="col-12 px-0">訂單編號&nbsp;{{ order }}</div>
                            <div class="col-12 px-0">{{ formattedTime }}</div>
                        </div>
                    </div>
                </div>
                <div class="col-8 font-size-16">
                    <div v-if="userDetail.memberTypeCode != 3">訂購人：&nbsp;{{userDetail.nickName}}</div>
                    <div v-else>訂購人：&nbsp;{{userDetail.userName}}</div>
                    <div>成立日期：&nbsp;{{ createdOn }}</div>
                    <div>訂單編號：&nbsp;{{ orderNo }}</div>
                    <div v-if="orderSource != 2">訂單類型：&nbsp;{{ orderType }}</div>
                    <div v-if="DBOrderType == 3 || DBOrderType == 6">預計出貨日期：&nbsp;{{preOrderShippingDate}}</div>
                    <div v-if="orderSource==1">訂單來源：&nbsp;EC平台</div>
                    <div v-else>訂單來源：&nbsp;{{ posStoreNo }}</div>
                    <div>訂單狀態：&nbsp;{{ orderMap }}</div>
                    <div v-if="shippingMethod == 1 && orderSource == 1">配送方式：&nbsp;門市取貨</div>
                    <div v-if="shippingMethod == 2 && orderSource == 1">配送方式：&nbsp;宅配取貨</div>
                </div>
            </div>
        </div>
        <!-- 訂單物流狀態 -->
        <div v-if="orderSource == 1" class="bg-white p-3 mb-3">
            <!-- 一般訂單的物流狀態 -->
            <div v-if="isOrderLogistics" class="row justify-content-around">
                <div class="font-size-16 ">訂單狀態</div>
                <hr>
                <div class="row mt-2 font-size-14">
                    <div class="col px-0 text-center">{{ orderStatus1text }}</div>
                    <div class="col px-0 text-center" v-if="DBOrderType % 3 === 2 && !DBisCurrentSize && !isMeasureType5">已量身</div>
                    <div class="col px-0 text-center" v-if="DBOrderType % 3 === 2 && !DBisCurrentSize && !isMeasureType5">已確認</div>
                    <div class="col px-0 text-center" v-if="orderStatus2Show">{{ orderStatus2text }}</div>
                    <div class="col px-0 text-center" v-if="orderStatus6Show">{{ orderStatus6text }}</div>
                    <div class="col px-0 text-center" v-if="orderStatus3Show">配送中</div>
                    <div class="col px-0 text-center" v-if="orderStatus4Show && shippingMethod === 1">已送達</div>
                    <div class="col px-0 text-center" v-if="orderStatus5Show">已取貨</div>
                    <div class="col px-0 text-center" v-if="orderStatus9Show">已回收</div>
                    <div class="col px-0 text-center" v-if="orderStatus10Show">已退貨</div>
                    <div class="col px-0 text-center" v-if="orderStatus11Show">已取消</div>
                </div>
                <div class="row my-3" style="margin-bottom: 16% !important;">
                    <!-- 未付款 & 已返修 -->
                    <div class="col px-0" style="position: relative;">
                        <div class="status-circle active"></div>
                        <div class="status-time">{{ orderStatus1Date }}<br>{{ orderStatus1Time }}</div>
                    </div>
                    <!-- 量身 -->
                    <div class="col px-0" style="position: relative;" v-if="DBOrderType % 3 === 2 && !DBisCurrentSize && !isMeasureType5">
                        <div class="status-line" :class="(DBisMeasured == 1 && DBMeasurementsTime != null) ? 'active' : ''"></div>
                        <div class="status-circle" :class="(DBisMeasured == 1 && DBMeasurementsTime != null) ? 'active' : ''"></div>
                        <div class="status-time">{{ orderStatus7Date }}<br>{{ orderStatus7Time }}</div>
                    </div>
                    <!-- 確認 -->
                    <div class="col px-0" style="position: relative;" v-if="DBOrderType % 3 === 2 && !DBisCurrentSize && !isMeasureType5">
                        <div class="status-line" :class="(DBMeasurementsDataConfirmStatus == 2 && DBMeasurementsDataConfirmTime != null) ? 'active' : ''"></div>
                        <div class="status-circle" :class="(DBMeasurementsDataConfirmStatus == 2 && DBMeasurementsDataConfirmTime != null) ? 'active' : ''"></div>
                        <div class="status-time">{{ orderStatus8Date }}<br>{{ orderStatus8Time }}</div>
                    </div>
                    <!-- 已付款 & 已返修-->
                    <div class="col px-0" style="position: relative;" v-if="orderStatus2Show">
                        <div class="status-line" :class="isHasLogisticsStatus(orderLogisticsDetailList, [110, 310]) ? 'active' : ''"></div>
                        <div class="status-circle" :class="isHasLogisticsStatus(orderLogisticsDetailList, [110, 310]) ? 'active' : ''"></div>
                        <div class="status-time">{{ orderStatus2Date }}<br>{{ orderStatus2Time }}</div>
                    </div>
                    <!-- 揀貨 & 訂製 -->
                    <div class="col px-0" style="position: relative;" v-if="orderStatus6Show">
                        <div class="status-line" :class="isHasLogisticsStatus(orderLogisticsDetailList, [115, 315, 116]) ? 'active' : ''"></div>
                        <div class="status-circle" :class="isHasLogisticsStatus(orderLogisticsDetailList, [115, 315, 116]) ? 'active' : ''"></div>
                        <div class="status-time">{{ orderStatus6Date }}<br>{{ orderStatus6Time }}</div>
                    </div>
                    <!-- 配送中 -->
                    <div class="col px-0" style="position: relative;" v-if="orderStatus3Show">
                        <div class="status-line" :class="isHasLogisticsStatus(orderLogisticsDetailList, [120, 320]) ? 'active' : ''"></div>
                        <div class="status-circle" :class="isHasLogisticsStatus(orderLogisticsDetailList, [120, 320]) ? 'active' : ''"></div>
                        <div class="status-time">{{ orderStatus3Date }}<br>{{ orderStatus3Time }}</div>
                    </div>
                    <!-- 已送達 -->
                    <div class="col px-0" style="position: relative;" v-if="orderStatus4Show && shippingMethod === 1">
                        <div class="status-line" :class="isHasLogisticsStatus(orderLogisticsDetailList, [130, 330]) ? 'active' : ''"></div>
                        <div class="status-circle" :class="isHasLogisticsStatus(orderLogisticsDetailList, [130, 330]) ? 'active' : ''"></div>
                        <div class="status-time">{{ orderStatus4Date }}<br>{{ orderStatus4Time }}</div>
                    </div>
                    <!-- 已取貨 -->
                    <div class="col px-0" style="position: relative;" v-if="orderStatus5Show">
                        <div class="status-line" :class="isHasLogisticsStatus(orderLogisticsDetailList, [190, 390]) ? 'active' : ''"></div>
                        <div class="status-circle" :class="isHasLogisticsStatus(orderLogisticsDetailList, [190, 390]) ? 'active' : ''"></div>
                        <div class="status-time">{{ orderStatus5Date }}<br>{{ orderStatus5Time }}</div>
                    </div>
                    <!-- 已回收 -->
                    <div class="col px-0" style="position: relative;" v-if="orderStatus9Show && !isHasLogisticsStatus(orderLogisticsDetailList, [300])">
                        <div class="status-line" :class="isHasLogisticsStatus(orderLogisticsDetailList, [396]) ? 'active' : ''"></div>
                        <div class="status-circle" :class="isHasLogisticsStatus(orderLogisticsDetailList, [396]) ? 'active' : ''"></div>
                        <div class="status-time">{{ orderStatus9Date }}<br>{{ orderStatus9Time }}</div>
                    </div>
                    <!-- 已退貨(未取貨退貨) -->
                    <div class="col px-0" style="position: relative;" v-if="orderStatus10Show">
                        <div class="status-line" :class="isHasLogisticsStatus(orderLogisticsDetailList, [192, 392]) ? 'active' : ''"></div>
                        <div class="status-circle" :class="isHasLogisticsStatus(orderLogisticsDetailList, [192, 392]) ? 'active' : ''"></div>
                        <div class="status-time">{{ orderStatus10Date }}<br>{{ orderStatus10Time }}</div>
                    </div>
                    <!-- 換貨/返修 已取消-->
                    <div class="col px-0" style="position: relative;" v-if="orderStatus11Show">
                        <div class="status-line" :class="isHasLogisticsStatus(orderLogisticsDetailList, [300]) ? 'active' : ''"></div>
                        <div class="status-circle" :class="isHasLogisticsStatus(orderLogisticsDetailList, [300]) ? 'active' : ''"></div>
                        <div class="status-time">{{ orderStatus11Date }}<br>{{ orderStatus11Time }}</div>
                    </div>
                </div>
            </div>
            <!-- 取消訂單的物流狀態 -->
            <div v-if="isOrderCancelLogistics" class="row ">
                <div class="font-size-16 ">訂單狀態</div>
                <hr>
                <div class="row mt-2">
                    <div class="col px-0 text-center">未付款</div>
                    <div v-if="isPayment" class="col px-0 text-center">已付款</div>
                    <div class="col px-0 text-center">已取消</div>
                </div>
                <div class="row my-3" style="margin-bottom: 16% !important;">
                    <div class="col px-0" style="position: relative;">
                        <div class="status-circle active"></div>
                        <div class="status-time">{{ orderStatus1Date }}<br>{{ orderStatus1Time }}</div>
                    </div>
                    <div v-if="isPayment" class="col px-0" style="position: relative;">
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
        <!-- 商品明細 -->
        <div class="bg-white p-3 mb-3">
            <div class="row ">
                <div class="font-size-16 ">商品明細</div>
                <hr>
            </div>
            <div class="row my-2 align-items-center" v-for="(productDetail, index) in productResultDetailList" :key="index">
                <div class="col-9 font-size-16">
                    {{productDetail.productName}} <br>
                    貨號：&nbsp;{{productDetail.productBarCode}} <br>
                    數量X{{productDetail.totalQuantity }} <br>
                    <span class="word-wrap-break">商品狀態：{{getStatusMap(productDetail.productStatus)}}<br></span>
                    <span class="word-wrap-break" v-if="isMeasureType5">兵籍名條：{{productDetail.measurementsNote}}<br></span>
                    <span class="word-wrap-break" v-if="isMeasureType5">備註：{{productDetail.orderDetailNote}}<br></span>
                    <div v-if="productDetail.isReturn && productDetail.isExchange != true" class="d-flex flex-column bg-primary align-items-center text-white text-center position-relative pt-2 col-12" 
                        @click="scrollToOrderDetails(productDetail.returnNo)">{{ getOrderProductDetailStatus(productDetail) }}
                        <div class="text-black position-absolute bg-primary" style="top:-0.4rem;transform: rotate(45deg);width:1rem;height:1rem;"></div>
                    </div>
                    <div v-if="productDetail.isReturn && productDetail.isExchange == true" class="d-flex flex-column bg-primary align-items-center text-white text-center position-relative pt-2 col-6" 
                        >{{ getOrderProductDetailStatus(productDetail) }}
                        {{tagReturnTime}}
                        <div class="text-black position-absolute bg-primary" style="top:-0.4rem;transform: rotate(45deg);width:1rem;height:1rem;"></div>
                    </div>
                </div>
                <div class="col-3 text-end font-number" v-if="Math.floor(orderStatus / 100) !== 3">
                    {{ productDetail.totalPrice }}
                </div>
            </div>
            <div class="row " v-if="Math.floor(orderStatus / 100) !== 3">
                <div class="col font-size-16 ">商品總額</div>
                <div class="col-6 text-end mb-2 font-number" style="color:#F7931E">${{ totalProductAmount-totalEbtiPayment-totalWhPayment }}</div>
            </div>
        </div>
        <!-- 訂單備註，目前只開放給名條商品的訂單 -->
        <!-- <div class="bg-white p-3 mb-3" v-if="isMeasureType5">
            <div class="row">
                <div class="font-size-16 col-7 mb-1">訂製備註</div>
                <hr>
            </div>
            <div class="row">
                <div class="font-size-16 col-7 mb-1">{{ orderInformation.customerOrderNote }}</div>
            </div>
        </div> -->
        <!-- 訂製資訊 -->
        <div v-if="isMeasured && !(orderInformation.transactionType === 1 && isMeasureType5)" class="bg-white p-3 mb-3">
            <div class="row ">
                <div class="font-size-16 col-7 mb-1">訂製資訊</div>
                <div v-if="!DBisMeasured && !DBisCurrentSize && orderStatus == 101" class="col-5 bg-primary text-black mb-1 text-center py-1">
                    <router-link v-if="!isMeasureToday" class="text-white " :to="{
                        name: 'measrueOrderChangeTime',
                        query:{orderNo:order}
                    }">
                    量訂時間修改
                    </router-link>
                     <span v-else class="col-5 text-white mb-1 text-center py-1" @click="isToday()">
                      量訂時間修改
                    </span>
                </div>
                <hr>
            </div>
            <div v-if="!DBisCurrentSize" class="row justify-content-center">
                <div class="col-6 font-size-16 mb-2">量訂時間</div>
                <div class="col-6 text-end mb-2"><span>{{ measuredDate != "" ? measuredDate.substring(0,4)-1911+ measuredDate.substring(4) : ""}}</span> <span v-if="!isMeasureType5">{{ measuredTime != "" ? formatTime(measuredTime) : ""}}</span></div>
                <div class="col-6 font-size-16 mb-2">預約門市</div>
                <div class="col-6 text-end mb-2">{{ measuredStoreNo }}</div>
                <div class="col-3 font-size-16 mb-2">門市地址</div>
                <div class="col-9 text-end mb-2">{{ measuredAddress }}</div>
                <hr>
            </div>
            <div class="row justify-content-center" v-if="!isMeasureType5">
                <div class="col-6 text-center border border-1 py-1 bg-light" @click="toggleIsShowMeasuredDetail()">確認我的身形資料</div>
            </div>
        </div>
        <!-- 預約量制明細 -->
        <div v-if="isShowMeasuredDetail" class="bg-white p-3 mb-3">
            <div class="row ">
                <div class="font-size-16 ">預約量製明細</div>
                <hr>
            </div>
            <div class="row px-3 clothing text-primary">
                <div class="col border border-primary start" @click="changeMeasureType(1)" :class="{ 'bg-primary text-white': checkMeasureType === 1 }">
                    基本
                </div>
                <div class="col border border-primary" @click="changeMeasureType(4)" :class="{ 'bg-primary text-white': checkMeasureType === 4 }">
                    套量
                </div>
                <div class="col border border-primary" @click="changeMeasureType(2)" :class="{ 'bg-primary text-white': checkMeasureType === 2 }">
                    上身
                </div>
                <div class="col border border-primary" @click="changeMeasureType(3)" :class="{ 'bg-primary text-white': checkMeasureType === 3 }">
                    下身
                </div>
                <div class="col border border-primary end" @click="changeMeasureType(5)" :class="{ 'bg-primary text-white': checkMeasureType === 5 }">
                    其他
                </div>
            </div>
            <!--基本身形資料-->
            <div v-if="checkMeasureType === 1" class="col-12 mt-3 px-0 d-flex ">
                <div class="row col-4 mt-3 mx-0 px-0 text-center ">
                    <div class="row mx-0 col-12 px-0 ">
                        <div class="col-12 pe-0 font-bold">
                            <span>身高</span>
                            <br>
                            <span class="ms-3">{{ bodyData.height }}</span>
                            <span>cm</span>
                        </div>
                        <div class="col-12 pe-0 font-bold">
                            <span>體重</span>
                            <br>
                            <span class="ms-3">{{ bodyData.weight }}</span>
                            <span>kg</span>
                        </div>
                        <div class="col-12 pe-0">
                            <br>
                            <br>
                            <br>
                        </div>
                        <div class="col-12 pe-0">
                            <br>
                            <br>
                            <br>
                        </div>
                        <div class="col-12 pe-0 font-bold">
                            <br>
                            <br>
                            <br>
                        </div>
                        <div class="col-12 pe-0 font-bold">
                            <span>鞋號</span>
                            <br>
                            <span class="">{{ bodyData.shoe }}</span>
                        </div>
                    </div>
                </div>
                <div class="row col-4 mt-3 mx-0 px-0">
                    <div class="col-12 px-0 text-center">
                        <img class="px-0" alt="body" src="@/assets/img/navy/body.png"/>
                    </div>
                </div>
                <div class="row col-4 mt-3 mx-0 px-0 text-center">
                    <div class="row mx-0 col-12 pe-0">
                        <div class="col-12 px-0 font-bold">
                            <span>頭圍</span>
                            <br>
                            <span class="ms-3">{{ bodyData.head }}</span>
                            <span>吋</span>
                        </div>
                    </div>
                    <div class="row mx-0 col-12 pe-0">
                        <div class="col-12 px-0 font-bold">
                            <span>脖圍</span>
                            <br>
                            <span class="ms-3">{{ bodyData.neck }}</span>
                            <span>吋</span>
                        </div>
                    </div>
                    <div class="row mx-0 col-12 pe-0">
                        <div class="col-12 px-0 font-bold">
                            <span>袖長</span>
                            <br>
                            <span class="ms-3">{{ bodyData.sleeve }}</span>
                            <span>吋</span>
                        </div>
                    </div>
                    <div class="row mx-0 col-12 pe-0">
                        <div class="col-12 px-0 font-bold">
                            <span>腰圍</span>
                            <br>
                            <span class="ms-3">{{ bodyData.waist }}</span>
                            <span>吋</span>
                        </div>
                    </div>
                    <div class="row mx-0 col-12 pe-0">
                        <div class="col-12 px-0 font-bold">
                            <span>臀圍</span>
                            <br>
                            <span class="ms-3">{{ bodyData.hip }}</span>
                            <span>吋</span>
                        </div>
                    </div>
                    <div class="row mx-0 col-12 pe-0">
                        <div class="col-12 px-0 font-bold">
                            <span>腿圍</span>
                            <br>
                            <span class="ms-3">{{ bodyData.thigh }}</span>
                            <span>吋</span>
                        </div>
                    </div>
                    <div class="row mx-0 col-12 pe-0">
                        <div class="col-12 px-0 font-bold">
                            <span>褲長</span>
                            <br>
                            <span class="ms-3">{{ bodyData.inseam }}</span>
                            <span>吋</span>
                        </div>
                    </div>
                </div>
            </div>
            <!--套量資料-->
            <div v-if="checkMeasureType === 4" class="col-12 mt-3 px-0">
                <div class="col-12">
                    <img class="img-fluid" src="@/assets/img/icon/SetAmount.png">
                </div>
                <div v-if="coatMeasurementsDataList.length>0" class="col-12">
                    <table class="table table-bordered">
                        <tbody>
                            <tr v-for="item in coatMeasurementsDataList" :key="item.id">
                                <td>{{ item.name }}</td>
                                <td>{{ item.value }}</td>
                            </tr>
                        </tbody>
                    </table>
                </div>
                <div v-else class="font-size-14">
                    非常抱歉，目前沒有身型資料！
                </div>
            </div>
            <!--上身資料-->
            <div v-if="checkMeasureType === 2" class="col-12 mt-3 px-0">
                <div class="col-12">
                    <img class="img-fluid" src="@/assets/img/icon/UpperBody.png">
                </div>
                <div v-if="upperMeasurementsDataList.length>0" class="col-12">
                    <table class="table table-bordered">
                        <tbody>
                            <tr v-for="item in upperMeasurementsDataList" :key="item.id">
                                <td>{{ item.name }}</td>
                                <td>{{ item.value }}</td>
                            </tr>
                        </tbody>
                    </table>
                </div>
                <div v-else class="font-size-14">
                    非常抱歉，目前沒有身型資料！
                </div>
            </div>
            <!--下身資料-->
            <div v-if="checkMeasureType === 3" class="col-12 mt-3 px-0 ">
                <div class="col-12">
                    <img class="img-fluid" src="@/assets/img/icon/LowerBody.png">
                </div>
                <div v-if="lowerMeasurementsDataList.length>0" class="col-12">
                    <table class="table table-bordered">
                        <tbody>
                            <tr v-for="item in lowerMeasurementsDataList" :key="item.id">
                                <td>{{ item.name }}</td>
                                <td>{{ item.value }}</td>
                            </tr>
                        </tbody>
                    </table>
                </div>
                <div v-else class="font-size-14">
                    非常抱歉，目前沒有身型資料！
                </div>
            </div>
            <!--其他資料-->
            <div v-if="checkMeasureType === 5" class="col-12 mt-3 px-0">
                <div v-if="otherMeasurementsDataList.length>0" class="col-12">
                    <table class="table table-bordered">
                        <tbody>
                            <tr v-for="item in otherMeasurementsDataList" :key="item.id">
                                <td>{{ item.name }}</td>
                                <td>{{ item.value }}</td>
                            </tr>
                        </tbody>
                    </table>
                </div>
                <div v-else class="font-size-14">
                    非常抱歉，目前沒有身型資料！
                </div>
            </div>
            <hr>
            <div v-if="orderStatus === 101 || orderStatus === 301">
                <div v-if="isCheckMeasurements" class="row justify-content-center font-size-16" style="color:orange">量身完成，請確認您身形資料!</div>
                <div v-if="isCheckMeasurements" class="row justify-content-center font-size-16" style="color:black">個人的姿態、肌肉分佈等因素，仍可能存在允差。</div>
                <div v-if="isCheckMeasurements" class="row justify-content-around my-3">
                    <div type="btn" class="btn btn-primary col-4" @click="measurementsDataConfirm(2)">同意</div>
                    <div type="btn" class="btn col-4 text-white" style="background-color: gray;" @click="measurementsDataConfirm(3)">取消</div>
                </div>
                <div v-if="isShowRepayBtn && Math.floor(orderStatus / 100) !== 3" class="row justify-content-center fs-5">
                    <router-link class="col-6" :to="{
                                name: 'orderDetailPay',query: { orderNo: order}
                            }">
                        <div type="btn" class="text-center border border-2 border-dark bg-primary py-2 text-white" role="button">量身訂單付款</div>
                    </router-link>
                </div>
            </div>
        </div>
        <!-- 收件資訊 -->
        <div :class="{'d-none' : orderStatus == 101 || orderSource == 2}" class="bg-white p-3 mb-3">
            <div class="row ">
                <div class="font-size-16 ">收件資訊</div>
                <hr>
            </div>
            <div class="row justify-content-around font-size-16">
                <div v-if="shippingMethod == 2" class="col-6 font-size-16 mb-2">收貨人</div>
                <div v-if="shippingMethod == 2" class="col-6 text-end mb-2">{{ receiverName }}</div>
                <div v-if="shippingMethod == 2" class="col-6 font-size-16 mb-2">電話</div>
                <div v-if="shippingMethod == 2" class="col-6 text-end mb-2">{{ receiverMobile }}</div>
                <div v-if="shippingMethod == 1" class="col-4 font-size-16 mb-2">門市</div>
                <div v-if="shippingMethod == 1" class="col-8 text-end mb-2">{{ storeNo }}</div>
                <div v-if="shippingMethod == 1" class="col-3 font-size-16 mb-2">門市地址</div>
                <div v-else class="col-3 font-size-16 mb-2">地址</div>
                <div v-if="shippingMethod == 2" class="col-9 text-end mb-2">{{ receiverAddress }}</div>
                <div v-else class="col-9 text-end mb-2">{{ storeNoAddress }}</div>
                <hr>
                <div v-if="DBOrderType % 3 != 2 && orderStatus >= 110 && orderStatus < 190 && !showAgentReply" class="col-5 text-center border border-1 py-1 bg-light" @click="pickUpPerson()">委託代領人</div>
                <div v-if="DBOrderType % 3 != 2 && orderStatus >= 110 && orderStatus < 190 && showAgentReply" class="col-5 text-center border border-1 py-1 bg-light" @click="pickUpPerson()">更換代領人</div>
                <div v-if="DBOrderType % 3 != 2 && orderStatus >= 110 && orderStatus < 190 && showAgentReply" class="col-5 text-center border border-1 py-1 bg-light" @click="cancelOrderAgent()">取消代領設定</div>
            </div>
            <div v-if="showAgentReply" class="row justify-content-center mt-2">
                <div class="text-center" v-if="!agentDetail.isDelete && agentDetail.status==2">
                    {{agentNickname}}已同意代領
                </div>
                <div class="text-center" v-if="agentDetail.isDelete && agentDetail.status==1">
                    等待{{agentNickname}}回覆是否同意代領
                </div>
                <div class="text-center" v-if="agentDetail.isDelete && agentDetail.status==2">
                    {{agentNickname}}已拒絕代領
                </div>
            </div>
        </div>
        <!-- 委託代領人 -->
        <div class=" d-flex justify-content-center" v-if="showPickUpPerson" style="z-index: 100;">
            <div class="modal-space-terms">
            </div>

            <div class="terms-service-text-agent">
                <div class="col-12 bg-white">

                    <div class="modal-header-text py-3">
                        <h5 class="title-font font-size-24"><b>訊息</b></h5>
                        <button type="button" class="btn-close me-3" aria-label="Close" @click="showPickUpPerson=false" style="font-size: 1.5rem;"></button>
                    </div>

                    <div class="row my-2 align-items-center px-3" v-for="(agent, index) in agentList" :key="index" @click="agentPeople = agent.agentId">
                        <!-- <div class="col-2">test1</div> -->
                        <input class="col-2" type="radio" v-model="agentPeople" :value="agent.agentId">
                        <div class="col-10">
                            <div class="row"><div class="col">國軍個人代碼</div><div class="col text-end">{{agent.militaryNumber}}</div></div>
                            <div class="row"><div class="col-3">暱稱</div><div class="col-9 text-end">{{agent.name}}</div></div>
                            <div class="row"><div class="col">手機號碼</div><div class="col text-end">{{agent.phoneNumber.substring(0,4)+'***'+agent.phoneNumber.substring(7)}}</div></div>
                        </div>
                        <hr>
                    </div>
                    <div v-if="orderStatus == 130 " class="row justify-content-center mb-3">取貨期限:&nbsp;{{pickupDeadline}}</div>
                    <div class="row modal-body text-center mx-0 mt-3">
                        <div class="col-6 px-0 terms-service-title modal-footer-gray justify-content-center font font-bold font-size-14pt " @click="hidePickUpPerson()">
                            關閉
                        </div>
                        <div class="col-6 px-0 terms-service-title modal-footer-blue color-white justify-content-center font font-bold font-size-14pt " @click="saveAgent()">
                            確認
                        </div>
                    </div>
                </div>
            </div>
        </div>
        <!-- 付款資訊 -->
        <div :class="{'d-none' : orderStatus == 101}" class="bg-white p-3 mb-3" v-if="Math.floor(orderStatus / 100) !== 3">
            <div class="row ">
                <div class="font-size-16 ">付款資訊</div>
                <hr>
            </div>
            <div class="row ">
                <div class="col font-size-16 ">付款方式</div>
                <div v-if="orderSource == 1" class="col text-end">{{paymentMethod}}</div>
                <div v-if="orderSource == 2" class="col">
                    <div v-if="totalPayment > 0 && totalMilitaryPoints == 0" class="col text-end">現金</div>
                    <div v-if="totalPayment == 0 && totalMilitaryPoints > 0" class="col text-end">核配點數</div>
                    <div v-if="totalPayment > 0 && totalMilitaryPoints > 0" class="col text-end">現金,核配點數</div>
                </div>
                
                <hr>
            </div>
            <div class="row mt-2 mb-2">
                <div class="col-auto item">公費商品總金額</div>
                <div class="col text-end fs-5 font-number" v-if="orderSource==1">{{ isMilitaryOrder ? totalProductAmount-totalEbtiPayment-totalWhPayment : 0}}</div>
                <div class="col text-end fs-5 font-number" v-else>{{ totalProductAmount-totalEbtiPayment-totalWhPayment }}</div>
            </div>
            <div class="row mb-2">
                <div class="col-auto item">使用核配額度</div>
                <div class="col text-end fs-5 font-number">{{ totalMilitaryPoints }}</div>
            </div>
            <div class="row mb-2">
                <div class="col-auto item">自費支付</div>
                <div class="col text-end fs-5 font-number" v-if="orderSource==1">{{ isMilitaryOrder ? totalProductAmount-totalEbtiPayment-totalWhPayment-totalMilitaryPoints : 0}}</div>
                <div class="col text-end fs-5 font-number" v-else>{{ totalProductAmount-totalEbtiPayment-totalWhPayment-totalMilitaryPoints }}</div>
            </div>
            <div class="divider"></div>
            <div class="row mt-2 mb-2 bg-light">
                <div class="col-auto item">自費商品總金額</div>
                <div class="col text-end fs-5 font-number" v-if="orderSource==1">{{ !isMilitaryOrder ? totalProductAmount-totalEbtiPayment-totalWhPayment : 0}}</div>
                <div class="col text-end fs-5 font-number" v-else>0</div>
            </div>
            <div class="row mb-2 bg-light">
                <div class="col-auto item">使用折價卷抵扣</div>
                <div class="col text-end fs-5 font-number">0</div>
            </div>
            <div class="row mb-2 bg-light">
                <div class="col-auto item">使用紅利點數抵扣</div>
                <div class="col text-end fs-5 font-number">{{ totalbonusPoints }}</div>
            </div>
            <div class="row mb-2 bg-light">
                <div class="col-auto item">使用購物金抵扣</div>
                <div class="col text-end fs-5 font-number">{{ totalVoucher }}</div>
            </div>
            <div class="divider"></div>
            <div class="row mb-2">
                <div class="col-auto item">運費(自費支付)</div>
                <div class="col text-end fs-5 font-number">{{ shippingFee }}</div>
            </div>
            <div class="divider"></div>
            <div class="row mb-2 point">
                <div class="col-auto item">使用核配額度</div>
                <div class="col price fs-5 font-number">{{ totalMilitaryPoints }}</div>
            </div>
            <div class="row mb-2 point">
                <div class="col-auto item">總自付金額</div>
                <div class="col price fs-5 font-number" v-if="orderSource==1"> {{ isMilitaryOrder ? totalProductAmount-totalEbtiPayment-totalWhPayment-totalMilitaryPoints+shippingFee : totalProductAmount-totalEbtiPayment-totalWhPayment-totalDiscountPrice+shippingFee }}</div>
                <div class="col price fs-5 font-number" v-else> {{ totalProductAmount-totalEbtiPayment-totalWhPayment-totalMilitaryPoints+shippingFee}}</div>
            </div>
            <div class="row mb-2 point">
                <div class="col-auto item">抵扣總金額</div>
                <div class="col price fs-5 font-number">{{ totalDiscountPrice }}</div>
            </div>
            <div class="row mb-2 point">
                <div class="col-auto item">訂單總金額</div>
                <div class="col price fs-5 font-number">{{ totalProductAmount-totalEbtiPayment-totalWhPayment+shippingFee }}</div>
            </div>
            <!-- <div v-if="orderType == 3" class="row mb-3 point">
                <div class="col-auto item">預期出貨日期</div>
                <div class="col price">{{ pOrderDate }}</div>
            </div> -->
        </div>
        <!-- 發票資訊 -->
        <div v-if="orderSource == 1 && orderInformation.transactionType == 1 && (totalProductAmount-totalEbtiPayment-totalWhPayment-totalMilitaryPoints+shippingFee > 0)" :class="{'d-none' : orderPaymentMethod == 0 || invoiceDetail.InvoiceNo == null}" class="bg-white p-3 mb-3" >
            <div class="row ">
                <div class="font-size-16 ">發票資訊</div>
                <hr>
            </div>
            <div class="row mt-2 mb-2">
                <div class="col-auto item">發票號碼</div>
                <div class="col text-end fs-5 font-number">{{ invoiceDetail.InvoiceNo }}</div>
            </div>
            <div class="row mb-2">
                <div class="col-auto item">發票金額</div>
                <div class="col text-end fs-5 font-number">{{ invoiceDetail.InvoiceAmount }}</div>
            </div>
            <div class="row mb-2">
                <div class="col-auto item">開立時間</div>
                <div class="col text-end fs-5 font-number">{{ invoiceDetail.InvoiceTime?invoiceDetail.InvoiceTime.substring(0,4)-1911+invoiceDetail.InvoiceTime.substring(4,19).replace('T',' '):"" }} </div>
            </div>
            <div class="row mt-2 mb-2">
                <div class="col-auto item">隨機碼</div>
                <div class="col text-end fs-5 font-number">{{ invoiceDetail.RandomNumber }}</div>
            </div>
            <div class="row mb-2">
                <div class="col-auto item">發票類型</div>
                <div class="col text-end fs-5 font-number">{{ invoiceDetail.InvoiceType }}</div>
            </div>
            <div v-if="invoiceDetail.InvoiceType == '手機載具'" class="row mb-2">
                <div class="col text-end fs-5 font-number">{{ invoiceDetail.InvoiceMobileCarrierNumber?invoiceDetail.InvoiceMobileCarrierNumber:"" }}</div>
            </div>
            <div v-if="invoiceDetail.InvoiceType=='開立公司統編'" class="row mb-2">
                <div class="col text-end fs-5 font-number">{{ invoiceDetail.InvoiceTitle }}</div>
            </div>
            <div v-if="invoiceDetail.InvoiceType=='開立公司統編'" class="row mb-2">
                <div class="col text-end fs-5 font-number">{{ invoiceDetail.InvoiceMobileCarrierNumber }}</div>
            </div>
            <div v-if="invoiceDetail.InvoiceType=='捐贈碼'" class="row mb-2">
                <div class="col text-end fs-5 font-number">{{ invoiceDetail.InvoiceDonate }}</div>
            </div>
            <div v-if="invoiceDetail.InvoiceType=='捐贈碼'" class="row mb-2">
                <div class="col text-end fs-5 font-number">{{ invoiceDetail.InvoiceDonateName }}</div>
            </div>
        </div>
        <!-- 最下面按鈕 -->
        <div class="bg-white p-3 mb-3">
            <div class="row justify-content-around">
                <router-link class="col text-black" :to="{
							name: 'serviceCustomer',
                            query:{orderNo:order}
						}">
                    <div class="text-center border border-2 border-dark py-2" style="cursor: pointer;">我要提問</div>
                </router-link>
                <div class="col d-flex justify-content-around" v-if="orderSource == 1">
                    <div v-if="isShowCancelBtn" class="col text-black text-center border border-2 border-dark py-2" style="cursor: pointer;" @click="showOrderCancel()">取消訂單</div>
                    <!-- 暫時不開放，等候開放通知
                    <div v-if="(isShowExchangeBtn || isShowReturnBtn) && showExchangeButton" class="col text-black" > -->
                    <div v-if="false" class="col text-black" >
                        <div class="text-center border border-2 border-dark py-2" style="cursor: pointer;" @click="checkExchange(productResultDetailList)">換貨</div>
                        <!-- <router-link v-if="isShowReturnBtn" class="col text-black" :to="{
                                name: 'orderExchangeProduct',query: { orderNo: order, resultDetail:productResultDetailList.value}
                            }">
                        <div class="text-center border border-2 border-dark py-2" style="cursor: pointer;">換貨</div>
                        </router-link> -->
                    </div>
                    <div v-if="isShowReturnBtn && showReturnButton" class="col text-black" >
                        <div class="text-center border border-2 border-dark py-2" style="cursor: pointer;" @click="checkReturn()" v-show="true">退貨</div>
                    </div>
                    <div v-if="isShowRepairBtn && showRepairButton" class="col text-black" >
                        <div class="text-center border border-2 border-dark py-2" style="cursor: pointer;" @click="checkRepair(productResultDetailList)">返修</div>
                    </div>
                    <div v-if="isShowReturnAllBtn" class="col text-black" >
                        <div class="text-center border border-2 border-dark py-2" style="cursor: pointer;" @click="showReturnAll()" v-show="true">未收貨退貨</div>
                    </div>
                    <div v-if="orderStatus == 102" class="col text-black">
                        <div class="text-center border border-2 border-dark py-2" style="cursor: pointer;" @click="isShowPaymentMethod = true">重新付款</div>
                    </div>
                </div>
            </div>
        </div>
        <!-- 退貨單 -->
        <div v-for="(item, index) in returnDetail" :key="index" :ref="x => returnDetails[index] = x" class="bg-white p-3 mb-3" :id = "item.order.orderNo">
            <div class="row">
                <div class="font-size-16 ">退貨單&nbsp;{{ item.order.orderNo }}</div>
                <hr>
            </div>
            <!--pos訂單走這-->
            <div v-if="orderSource == 2" class="mb-3">
                退貨單狀態：退款完成<br>
                退款時間：{{ item.order.createdOn.substring(0,4)-1911+item.order.createdOn.substring(4,19).replace("T"," ") }}
            </div>
            <!-- 物流狀態 -->
            <div v-if="orderSource == 1" class="bg-white p-3 mb-3">
                <!-- 退貨訂單的物流狀態 -->
                <div class="row">
                    <div class="font-size-16 ">訂單狀態</div>
                    <hr>
                    <div class="row mt-2">
                        <div class="col px-0 text-center">
                            申請退貨
                        </div>
                        <div class="col px-0 text-center" v-if="!isHasLogisticsStatus(item.orderLogisticsDetailList, [200]) || (isHasLogisticsStatus(item.orderLogisticsDetailList, [200]) && isHasLogisticsStatus(item.orderLogisticsDetailList, [230]))">
                            返回倉庫
                        </div>
                        <div class="col px-0 text-center" v-if="!isHasLogisticsStatus(item.orderLogisticsDetailList, [200]) || (isHasLogisticsStatus(item.orderLogisticsDetailList, [200]) && isHasLogisticsStatus(item.orderLogisticsDetailList, [290]))">
                            退款成功
                        </div>
                        <div class="col px-0 text-center" v-if="isHasLogisticsStatus(item.orderLogisticsDetailList, [200])">
                            取消退貨
                        </div>
                    </div>
                    <div class="row my-3" style="margin-bottom: 16% !important;">
                        <!-- 申請退貨 -->
                        <div class="col px-0" style="position: relative;">
                            <div class="status-circle active"></div>
                            <div class="status-time">{{ formatDate(item.orderLogisticsDetailList[0].logisticsTime) }}<br>{{ formatTime(item.orderLogisticsDetailList[0].logisticsTime) }}</div>
                        </div>
                        <!-- 返回倉庫 -->
                        <div class="col px-0" style="position: relative;" v-if="!isHasLogisticsStatus(item.orderLogisticsDetailList, [200]) || (isHasLogisticsStatus(item.orderLogisticsDetailList, [200]) && isHasLogisticsStatus(item.orderLogisticsDetailList, [230]))">
                            <div class="status-line" :class="isHasLogisticsStatus(item.orderLogisticsDetailList, [230]) ? 'active' : ''"></div>
                            <div class="status-circle" :class="isHasLogisticsStatus(item.orderLogisticsDetailList, [230]) ? 'active' : ''"></div>
                            <div class="status-time">
                                {{ getFormattedTime(item.orderLogisticsDetailList, 230, formatDate) }}
                                <br>
                                {{ getFormattedTime(item.orderLogisticsDetailList, 230, formatTime) }}
                            </div>
                        </div>
                        <!-- 退款成功 -->
                        <div class="col px-0" style="position: relative;" v-if="!isHasLogisticsStatus(item.orderLogisticsDetailList, [200]) || (isHasLogisticsStatus(item.orderLogisticsDetailList, [200]) && isHasLogisticsStatus(item.orderLogisticsDetailList, [290]))">
                            <div class="status-line" :class="isHasLogisticsStatus(item.orderLogisticsDetailList, [290]) ? 'active' : ''"></div>
                            <div class="status-circle" :class="isHasLogisticsStatus(item.orderLogisticsDetailList, [290]) ? 'active' : ''"></div>
                            <div class="status-time">
                                {{ getFormattedTime(item.orderLogisticsDetailList, 290, formatDate) }}
                                <br>
                                {{ getFormattedTime(item.orderLogisticsDetailList, 290, formatTime) }}
                            </div>
                        </div>
                        <!-- 取消退貨 -->
                        <div class="col px-0" style="position: relative;" v-if="isHasLogisticsStatus(item.orderLogisticsDetailList, [200])">
                            <div class="status-line" :class="isHasLogisticsStatus(item.orderLogisticsDetailList, [200]) ? 'active' : ''"></div>
                            <div class="status-circle" :class="isHasLogisticsStatus(item.orderLogisticsDetailList, [200]) ? 'active' : ''"></div>
                            <div class="status-time">
                                {{ getFormattedTime(item.orderLogisticsDetailList, 200, formatDate) }}
                                <br>
                                {{ getFormattedTime(item.orderLogisticsDetailList, 200, formatTime) }}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <!-- 退貨商品明細 YYYY-->
            <div class="row ">
                <div class="fs-5">退貨商品明細</div>
                <hr>
            </div>
            <div class="bg-white mb-3" v-for="(productDetail, index) in item.returnResultDetailList" :key="index">
                <div class="row ">
                    <div class="font-size-16 ">{{productDetail.productName}}</div>
                    <hr>
                </div>
                <div class="row mb-2">
                    <div class="col-auto item">貨號：{{productDetail.productBarCode}}</div>
                </div>
                <div class="row mb-2">
                    <div class="col-auto item">退貨原因：{{ productDetail.returnReason }}</div>
                </div>
                <div class="row mb-2">
                    <div class="col-auto item">申請退貨數量</div>
                    <div class="col text-end fs-5 font-number">{{ productDetail.oriQuantity }}</div>
                </div>
                <div v-if="isHasLogisticsStatus(item.orderLogisticsDetailList, [290])" class="row mb-2">
                    <div class="col-auto item">核准退貨數量</div>
                    <div class="col text-end fs-5 font-number">{{ productDetail.totalQuantity }}</div>
                </div>
                <div v-if="orderSource == 2" class="row mb-2">
                    <div class="col-auto item">核准退貨數量</div>
                    <div class="col text-end fs-5 font-number">{{  Math.abs(productDetail.totalQuantity) }}</div>
                </div>
                <div class="row mb-2">
                    <div class="col-auto item">退還核配點數</div>
                    <div class="col price text-end fs-5 font-number">{{ Math.abs(productDetail.detailTotalMilitaryPoints) }}</div>
                </div>
                <div class="row mb-2">
                    <div class="col-auto item">退還紅利點數</div>
                    <div class="col price text-end fs-5 font-number">{{ Math.abs(productDetail.detailTotalBonus) }}</div>
                </div>
                <div class="row mb-2">
                    <div class="col-auto item">退還購物金</div>
                    <div class="col price text-end fs-5 font-number">{{ Math.abs(productDetail.detailVoucherDiscountPrice) }}</div>
                </div>
                <div class="row mb-2">
                    <div class="col-auto item">退款金額</div>
                    <div class="col price text-end fs-5 font-number">{{ Math.abs(productDetail.detailTotalPayment) }}</div>
                </div>
            </div>
            <!-- 退款資訊 -->
            <div class="bg-white mb-3">
                <div class="row ">
                    <div class="font-size-16 ">退款資訊</div>
                    <hr>
                </div>
                <div class="row mb-2">
                    <div class="col font-size-16 ">退款方式</div>
                    <!-- 用item.order.paymentMethod判斷 -->
                    <div class="col text-end">{{ PaymentMethodConvert(item.order.paymentMethod) }}</div>
                </div>
                <div class="row mb-2">
                    <div class="col-auto item">運費</div>
                    <div class="col text-end fs-5 font-number">{{ Math.abs(item.order.shippingFee) }}</div>
                </div>
                <div v-if="isHasLogisticsStatus(item.orderLogisticsDetailList, [290]) || orderSource == 2" class="row mb-2 point">
                    <div class="col-auto item">實際退還點數</div>
                    <div class="col price fs-5 font-number">{{ Math.abs(item.order.totalMilitaryPoints) }}</div>
                </div>
                <div v-else class="row mb-2 point">
                    <div class="col-auto item">申請退還點數</div>
                    <div class="col price fs-5 font-number">{{ Math.abs(item.order.totalMilitaryPoints) }}</div>
                </div>
                <div v-if="isHasLogisticsStatus(item.orderLogisticsDetailList, [290]) || orderSource == 2" class="row mb-2 point">
                    <div class="col-auto item">實際退還紅利</div>
                    <div class="col price fs-5 font-number">{{ Math.abs(item.order.totalBonusDiscountPrice) }}</div>
                </div>
                <div v-else class="row mb-2 point">
                    <div class="col-auto item">申請退還紅利</div>
                    <div class="col price fs-5 font-number">{{ Math.abs(item.order.totalBonusDiscountPrice) }}</div>
                </div>
                <div v-if="isHasLogisticsStatus(item.orderLogisticsDetailList, [290]) || orderSource == 2" class="row mb-2 point">
                    <div class="col-auto item">實際退還購物金</div>
                    <div class="col price fs-5 font-number">{{ Math.abs(item.order.totalVoucherDiscountPrice) }}</div>
                </div>
                <div v-else class="row mb-2 point">
                    <div class="col-auto item">申請退還購物金</div>
                    <div class="col price fs-5 font-number">{{ Math.abs(item.order.totalVoucherDiscountPrice) }}</div>
                </div>
                <div v-if="isHasLogisticsStatus(item.orderLogisticsDetailList, [290]) || orderSource == 2" class="row mb-2 point">
                    <div class="col-auto item">實際退款金額</div>
                    <div class="col price fs-5 font-number"> {{ Math.abs(item.order.totalPayment) }}</div>
                </div>
                <div v-else class="row mb-2 point">
                    <div class="col-auto item">申請退款金額</div>
                    <div class="col price fs-5 font-number"> {{ Math.abs(item.order.totalPayment) }}</div>
                </div>
            </div>
            <!-- 退貨收件資訊 -->
            <div class="bg-white mb-3">
                <div class="row ">
                    <div class="font-size-16 ">退貨收件資訊</div>
                    <hr>
                </div>
                <div v-if="orderInformation.orderStatus != 192" class="row justify-content-around font-size-16">
                    <div class="col-6 font-size-16 mb-2">收件人</div>
                    <div class="col-6 text-end mb-2">{{ item.order.receiverName }}</div>
                    <div class="col-6 font-size-16 mb-2">電話</div>
                    <div class="col-6 text-end mb-2">{{ item.order.receiverMobile }}</div>
                    <div class="col-3 font-size-16 mb-2">地址</div>
                    <div class="col-9 text-end mb-2">{{ item.order.receiverAddress }}</div>
                    <hr>
                </div>
                <div v-else>
                    (未收貨退貨)
                </div>
            </div>
        </div>
        <!-- 退貨方式 彈跳視窗 -->
        <div v-if="isShowReturnType" class="modal-background d-flex justify-content-center">
            <div class="modal-space-text" @click="hideReturnType()">
            </div>
            <div class="modal-content-text">
                <div class="modal-header-text py-3">
                    <h5 class="title-font font-size-16pt"><b>訊息</b></h5>
                    <button type="button" class="btn-close me-3" aria-label="Close" @click="hideReturnType()" style="font-size: 1.5rem;"></button>
                </div>
                <div class="row mx-0 px-0 mt-3 mb-3">
                    <div class="col-12 px-2 d-flex align-item-center justify-content-center font-bold font-size-13pt">
                        請選擇退貨方式
                    </div>
                </div>
                <div class="row modal-body text-center mx-0 mt-3">
                    <div class="col-6 px-0 terms-service-title modal-footer-gray justify-content-center font font-bold font-size-14pt" @click="goOrderReturnOrExchange()" v-if="!newCheckReturnBtn()">
                        網路退貨
                    </div>
                    <div class="col-6 px-0 terms-service-title modal-footer-gray justify-content-center font font-bold font-size-14pt" @click="showReturnOrderAlertModal()" v-else>
                        網路退貨
                    </div>
                    <div class="col-6 px-0 terms-service-title modal-footer-blue color-white justify-content-center font font-bold font-size-14pt " @click="returnProductionQRCode()">
                        門市退貨
                    </div>
                </div>
            </div>
        </div>
        <!-- 未取貨退貨確認 彈跳視窗 -->
        <div v-if="isShowReturnAll" class="modal-background d-flex justify-content-center">
            <div class="modal-space-text" @click="hideReturnAll()">
            </div>
            <div class="modal-content-text">
                <div class="modal-header-text py-3">
                    <h5 class="title-font font-size-15pt"><b>訊息</b></h5>
                    <button type="button" class="btn-close me-3" aria-label="Close" @click="hideReturnAll()" style="font-size: 1.5rem;"></button>
                </div>
                <div class="row mx-0 px-0 mt-3 mb-3">
                    <div class="col-12 px-2 d-flex align-item-center justify-content-center font-bold font-size-13pt">
                        請確認是否退貨
                    </div>
                </div>
                <div class="row modal-body text-center mx-0 mt-3">
                    <div class="col-6 px-0 terms-service-title modal-footer-gray justify-content-center font font-bold font-size-14pt " @click="hideReturnAll()">
                        關閉
                    </div>
                    <div class="col-6 px-0 terms-service-title modal-footer-blue color-white justify-content-center font font-bold font-size-14pt " v-if="orderInformation.paymentMethod === 0" @click="returnAllProduct(false)">
                        確認
                    </div>
                    <div class="col-6 px-0 terms-service-title modal-footer-blue color-white justify-content-center font font-bold font-size-14pt " v-else @click="InvoiceHandlingModalOpen()">
                        確認
                    </div>
                </div>
            </div>
        </div>
        <!-- 退貨QRcode 彈跳視窗 -->
        <div v-if="showReturnQRCode" class="modal-background d-flex justify-content-center">
            <div class="modal-space-text" @click="hideReturnModal()">
            </div>
            <div class="modal-content-text">
                <div class="modal-header-text py-3">
                    <h5 class="title-font font-size-15pt"><b>訊息</b></h5>
                    <button type="button" class="btn-close me-3" aria-label="Close" @click="hideReturnModal()" style="font-size: 1.5rem;"></button>
                </div>
                <div class="row mx-0 px-0 mt-3 mb-3">
                    <div class="col-12 px-2 d-flex align-item-center justify-content-center font-bold font-size-20">
                        <QrcodeVue class="m-3 p-3 border border-2" :value="returnQRCodeValue" :size="280" level="H"/>
                    </div>
                </div>
                <div class="row modal-body text-center font-size-13pt mx-0 mt-3">
                    <div class="col-12 px-0">訂單編號&nbsp;{{ order }}</div>
                    <div class="col-12 px-0">{{ returnFormattedTime }}</div>
                </div>
            </div>
        </div>
        <!-- 取消訂單確認 彈跳視窗 -->
        <div v-if="isShowCancelDialog" class="modal-background d-flex justify-content-center">
            <div class="modal-space-text" @click="hideCancelDialog()">
            </div>
            <div class="modal-content-text">
                <div class="modal-header-text py-3">
                    <h5 class="title-font font-size-15pt"><b>訊息</b></h5>
                    <button type="button" class="btn-close me-3" aria-label="Close" @click="hideCancelDialog()" style="font-size: 1.5rem;"></button>
                </div>
                <div class="row mx-0 px-0 mt-3 mb-3">
                    <div class="col-12 px-2 d-flex align-item-center justify-content-center font-bold font-size-13pt">
                        請確認是否取消此筆訂單
                    </div>
                </div>
                <div class="row modal-body text-center mx-0 mt-3">
                    <div class="col-6 px-0 terms-service-title modal-footer-gray justify-content-center font font-bold font-size-14pt " @click="hideCancelDialog()">
                        關閉
                    </div>
                    <div class="col-6 px-0 terms-service-title modal-footer-blue color-white justify-content-center font font-bold font-size-14pt " @click="orderCancel()">
                        確認
                    </div>
                </div>
            </div>
        </div>
        <!--重新付款-->
        <!-- <div v-if="isShowPaymentMethod" class="modal-background d-flex justify-content-center">
            <div class="modal-space-text" @click="isShowPaymentMethod = false">
            </div>
            <div class="modal-content-text">
                <div class="modal-header-text py-3">
                    <h5 class="title-font font-size-15pt"><b>訊息</b></h5>
                    <button type="button" class="btn-close me-3" aria-label="Close" @click="isShowPaymentMethod = false" style="font-size: 1.5rem;"></button>
                </div>
                <div class="row mx-0 px-0 mt-3 mb-3">
                    <div class="col-12 px-2 d-flex align-item-center justify-content-center font-bold font-size-13pt">
                        請確認是否重新付款
                    </div>
                </div>
                <div class="row modal-body text-center mx-0 mt-3">
                    <div class="col-6 px-0 terms-service-title modal-footer-gray justify-content-center font font-bold font-size-14pt " @click="isShowPaymentMethod = false">
                        關閉
                    </div>
                    <div class="col-6 px-0 terms-service-title modal-footer-blue color-white justify-content-center font font-bold font-size-14pt " @click="rePay(order)">
                        確認
                    </div>
                </div>
            </div>
        </div> -->
        <div v-if="isShowPaymentMethod" class="modal-background d-flex justify-content-center">
            <div class="modal-space-text" @click="isShowPaymentMethod = false">
            </div>
            <div class="modal-content-text">
                <div class="modal-header-text py-3">
                    <h5 class="title-font font-size-15pt"><b>支付方式</b></h5>
                    <button type="button" class="btn-close me-3" aria-label="Close" @click="isShowPaymentMethod = false" style="font-size: 1.5rem;"></button>
                </div>
                <div class="row modal-body text-center mx-0 mt-3">
                    <div class="col-12 payment-method">
                        <img src="@/assets/img/navy/userCartCreditCard256.png" @click="changePaymentMethod(1)">
                    </div>
                    <div class="col-12 payment-method">
                        <img src="@/assets/img/navy/userCartLinePay256.png" @click="changePaymentMethod(2)">
                        <!-- <img src="@/assets/img/navy/userCartLinePay256.png"> -->
                    </div>
                    <div class="col-12 payment-method">
                        <img src="@/assets/img/navy/userCartICashPay256.png" @click="changePaymentMethod(4)">
                        <!-- <img src="@/assets/img/navy/userCartICashPay256.png"> -->
                    </div>
                </div>
            </div>
        </div>
        
        <!-- 商品退貨資訊 彈跳視窗 -->
        <div v-if="isReturnLogistics && orderProductDetailStatus == 1" class="modal-background-text d-flex justify-content-center">
			<div class="modal-space-text" @click="hideReturnLogistics()">
			</div>
			<div class="modal-content-text">
				<div class="modal-header-text color-white py-3">
					<h5 class="modal-title-text">商品退貨</h5>
					<button type="button" class="btn-close me-3" aria-label="Close" @click="hideReturnLogistics()" style="font-size: 1.5rem;"></button>
				</div>
				<div class="modal-body-text font-size-20 px-3 py-3">
                    <div class="col-12">{{returnProductName}}</div>
                    <div class="col-12">退貨原因: {{returnReason}}</div>
				</div>
                <hr>
                <div class="row mx-0 mb-3">
                    <div class="col-6">{{returnTime}}</div>
                    <div class="col-6 text-end">申請退貨</div>
                </div>
                <hr>
                <div v-if="isShowReturnOverTime" class="row mb-3">
                    <div class="col-6">{{returnOverTime}}</div>
                    <div class="col-6 text-end">退貨完成</div>
                </div>
                <div class="row mx-0 mt-3">
                    <div class="col-12 px-0 py-3 modal-footer-blue color-white text-center font font-bold font-size-20 " @click="hideReturnLogistics()">
                        確定
                    </div>
				</div>
			</div>
		</div>
        <!-- 代領人提示訊息 彈跳視窗 -->
        <div v-if="isShowAgentdirections" class="modal-background-text d-flex justify-content-center">
            <div class="modal-space-terms">
            </div>
            <div class="terms-service-text-agent">
                <div class="modal-body-text">
                    <div class="modal-header-text py-3">
                        <h5 class="title-font font-size-24"><b>訊息</b></h5>
                        <button type="button" class="btn-close me-3" aria-label="Close" @click="isShowAgentdirections=false" style="font-size: 1.5rem;"></button>
                    </div>
                    <div class="row mx-0 px-0 mb-3">
                        <div class="col-12 p-3 d-flex justify-content-center fs-6" style="height:10rem;">
                            1. 此功能是設定請其他同袍幫您代領商品.<br>
                            2. 由於您之前沒有設定過代領人,所以請您先到「會員中心」→「常用代領人」功能設定那些人可以幫您代領商品.<br>
                            3. 設定好常用代領人後,就可以回到訂單這裡設定誰幫您代領了.
                        </div>
                    </div>
                   <div class="modal-body text-center color-white font-size-16 mt-3 py-3 modal-footer-blue" @click="isShowAgentdirections=false">
                    我瞭解了
                </div>
                </div>
            </div>
        </div>
        <!-- 以退伍軍人無法退貨訊息 -->
        <div v-if="isShowDischargeAnnouncement" class="modal-background-text d-flex justify-content-center">
            <div class="modal-space-terms" @click="isShowDischargeAnnouncement=false">
            </div>
            <div class="terms-service-text-agent">
                <div class="modal-body-text">
                    <div class="modal-header-text py-3">
                        <h5 class="title-font font-size-24"><b>訊息</b></h5>
                        <button type="button" class="btn-close me-3" aria-label="Close" @click="isShowDischargeAnnouncement=false" style="font-size: 1.5rem;"></button>
                    </div>
                    <div class="row mx-0 px-0 mb-3">
                        <div class="col-12 p-3 d-flex justify-content-center fs-6" style="height:15rem;">
                            1. 您已於{{userDetail.dischargeTime ? userDetail.dischargeTime.substring(0,4)-1911+userDetail.dischargeTime.substring(4,10).replace("T"," ") : ""}}退伍，而此筆訂單有使用核配點數支付全部或部份貨款。<br>
                            依據陸軍總部規定,若您將此訂單退貨,則所退回之核配點數將立即由陸軍總部收回,無法再使用。<br>
                            為保證 您的權益,我們將停止此次退貨申請。若您確有退貨需求,請致電客服中心 02-2391-6421，由客服專員人工為您服務。<br>
                            造成不便之處，還請見諒。
                        </div>
                    </div>
                   <div class="modal-body text-center color-white font-size-16 mt-3 py-3 modal-footer-blue" @click="isShowDischargeAnnouncement=false">
                    我瞭解了
                </div>
                </div>
            </div>
        </div>
        <!--已付款的量身訂單不能取消-->
        <div v-if="isShowMeasuredCancel" class="modal-background-text d-flex justify-content-center">
            <div class="modal-space-terms" @click="isShowMeasuredCancel=false">
            </div>
            <div class="terms-service-text-agent">
                <div class="modal-body-text">
                    <div class="modal-header-text py-3">
                        <h5 class="title-font font-size-24"><b>訊息</b></h5>
                        <button type="button" class="btn-close me-3" aria-label="Close" @click="isShowMeasuredCancel=false" style="font-size: 1.5rem;"></button>
                    </div>
                    <div class="row mx-0 px-0 mb-3">
                        <div class="col-12 p-3 d-flex justify-content-center fs-6" style="height:10rem;">
                            量製商品已轉由廠商訂製,無法取消訂單。<br>
                            若您確有取消訂單需求,請致電客服中心 02-2391-6421，由客服專員人工為您服務。<br>
                            造成不便之處，還請見諒。
                        </div>
                    </div>
                   <div class="modal-body text-center color-white font-size-16 mt-3 py-3 modal-footer-blue" @click="isShowMeasuredCancel=false">
                    我瞭解了
                </div>
                </div>
            </div>
        </div>
        <!--名條訂單不可以返修-->
        <div v-if="isShowMeasuredType5Cancel" class="modal-background-text d-flex justify-content-center">
            <div class="modal-space-terms" @click="isShowMeasuredType5Cancel=false">
            </div>
            <div class="terms-service-text-agent">
                <div class="modal-body-text">
                    <div class="modal-header-text py-3">
                        <h5 class="title-font font-size-24"><b>訊息</b></h5>
                        <button type="button" class="btn-close me-3" aria-label="Close" @click="isShowMeasuredType5Cancel=false" style="font-size: 1.5rem;"></button>
                    </div>
                    <div class="row mx-0 px-0 mb-3">
                        <div class="col-12 p-3 d-flex justify-content-center fs-6" style="height:10rem;">
                            兵籍名條量制商品無法在APP直接點選返修，請於現場取貨時確認，有瑕疵狀況時，反應門市人員辦理重做。
                        </div>
                    </div>
                   <div class="modal-body text-center color-white font-size-16 mt-3 py-3 modal-footer-blue" @click="isShowMeasuredType5Cancel=false">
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
                    <div class="col-6 px-0 terms-service-title modal-footer-gray justify-content-center font font-bold font-size-14pt" @click="InvoiceHandlingModalOpen()">
                        取消
                    </div>
                    <div class="col-6 px-0 font font-bold font-size-14pt text-center color-white modal-footer-blue terms-service-title" @click="returnAllProduct(true)">
                        確認
                    </div>
                </div>
            </div>
        </div>

        <ReturnOrderAlertModal :visible="isShowReturnOrderAlertModel" :textType="textType" @closeModal="showReturnOrderAlertModal()"></ReturnOrderAlertModal>
    </LayoutWeb>
</template>

<script setup>
import LayoutWeb from "@/components/LayoutWeb.vue";
import {ref, onMounted ,inject, onBeforeUnmount} from 'vue';
import QrcodeVue from 'qrcode.vue'
import { useRoute} from 'vue-router';
import { useRouter } from 'vue-router';
import { getDevicePlatform } from '@/assets/js/common.js';
import ReturnOrderAlertModal from "@/components/ReturnOrderAlertModal.vue";

const axios = inject('axios');
const showErrorMessage = inject('showErrorMessage');
const showSuccessMessage = inject('showInfoMessage');
const shared = inject('shared');
const route = useRoute();
const router = useRouter();
const isNetworkError = inject('isNetworkError');

//取貨QRCode
const showQRCode = ref(false);//是否顯示QRCode
const QRCodeValue = ref("");//QRCode的值
const isRun = ref(false);
let countDownTime = ref();//QRCode有效時間
let timer;//驗證碼的到計時
const ProductionQRCode = async()=>{
	try{
        //先判斷此筆訂單是否代領人已同意
        const res = await axios.post("/api/public/orders/pickup/agentStatus" ,{
            "orderNo":order.value
        });
        if(res.data.success){
            if(!res.data.data.isDelete && res.data.data.status == 2){
                showErrorMessage("此訂單已委託代領人領取");
                return;
            }
        }

        //取得取貨QRCode
		const response = await axios.post("/api/public/orders/pickup/authorizationNo" ,{
            "apiToken":apiToken.value,
            "orderNo":order.value
        });
        // console.log(response);
        if(response.data.success){
            QRCodeValue.value = response.data.token;
            const countDownEndTime = response.data.expirationTime;
            // console.log(countDownEndTime);
            countDownTime = new Date(countDownEndTime);
            timer = setInterval(countDown,1000);
            showQRCode.value = true;
        }else{
            showErrorMessage(response.data.message);
        }

	}catch(error){
         if (!isNetworkError(error)) {
		console.log('API 請求失敗', error);
        }
	}
	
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
		hideModal();
        clearInterval(timer);
		showQRCode.value = false;
    }
}
//隱藏QRCode
const hideModal = ()=>{
	showQRCode.value = false;
	clearInterval(timer);
}

//退貨QRCode
const showReturnQRCode = ref(false);//顯示QRCode
const returnQRCodeValue = ref("");//QRCode的值
let returnCountDownTime = ref();//QRCode有效時間
let returnTimer;//驗證碼的到計時

const returnProductionQRCode = async()=>{
    if(isRun.value){
		return;
	}
	isRun.value = true;
	try{
        //取得取貨QRCode
		const response = await axios.post("/api/public/orders/return/authorizationNo" ,{
            "apiToken":apiToken.value,
            "orderNo":order.value
        });
        // console.log(response);
        if(response.data.success){
        returnQRCodeValue.value = response.data.token;
        const countDownEndTime = response.data.expirationTime;
		// console.log(countDownEndTime);
		returnCountDownTime = new Date(countDownEndTime);
		returnTimer = setInterval(returnCountDown,1000);
        showReturnQRCode.value = true;
        }else{
            showErrorMessage(response.data.message);
        }
	}catch(error){ 
        if (!isNetworkError(error)) {
		console.log('API 請求失敗', error);
        }
	}
    isRun.value = false;
}

//退貨QRCode倒數計時
const returnFormattedTime = ref([]);
const returnCountDown = ()=>{
	const now = new Date();
	const timeDiff = returnCountDownTime - now;
	const minutes = Math.floor(timeDiff / 1000 / 60);
	const seconds = Math.floor((timeDiff / 1000) % 60);
    returnFormattedTime.value = `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
    if (timeDiff < 0) {
        clearInterval(returnTimer);
		showReturnQRCode.value = false;
    }
}

//隱藏退貨QRCode
const hideReturnModal = ()=>{
	showReturnQRCode.value = false;
	clearInterval(returnTimer);
}
//是否顯示已退伍無法退貨的公告
const isShowDischargeAnnouncement = ref(false);
//檢查是否可以退貨
const checkReturn = async()=>{
    if(userDetail.value.memberTypeCode == 2 && totalMilitaryPoints.value > 0){
        isShowDischargeAnnouncement.value = true;
        return; 
    }
	try{
		const response = await axios.post("/api/public/orders/return/checkReturn" ,{
            "apiToken":apiToken.value,
            "orderNo":order.value
        });
        if(response.data.success){
            showReturnType();
        }else{
            showErrorMessage(response.data.message);
        }
	}catch(error){ 
        if (!isNetworkError(error)) {
            console.log('檢查是否可以退貨API 請求失敗', error);
        }
	}
}

const showReturnButton = ref(false);
const initCheckReturn = async()=>{
	try{
		const response = await axios.post("/api/public/orders/return/checkReturn" ,{
            "apiToken":apiToken.value,
            "orderNo":order.value
        });
        //console.log("確認是否可以退貨 initCheckReturn:", response.data);
        if(response.data.success){
            showReturnButton.value = true;
        }
	}catch(error){ 
        if (!isNetworkError(error)) {
            console.log('檢查是否可以退貨API 請求失敗', error);
        }
	}
}

//const isAgreeInvoiceHandling = ref(false);
const InvoiceHandlingModal = ref(false);
let InvoiceHandlingModalOpen = async()=>{
    InvoiceHandlingModal.value = !InvoiceHandlingModal.value;
}

//檢查是否可以換貨
const checkExchange = async(productResultDetailList)=>{
    // console.log(order.value);
	try{
		const response = await axios.post("/api/public/orders/return/checkExchange" ,{
            "apiToken":apiToken.value,
            "orderNo":order.value
        });
        if(response.data.success){
            router.push({ name:"orderExchangeProduct", query: { orderNo: order.value, resultDetail:productResultDetailList}});
        }else{
            showErrorMessage(response.data.message);
        }
	}catch(error){ 
        if (!isNetworkError(error)) {
            console.log('檢查是否可以換貨API 請求失敗', error);
        }
	}
}

const showExchangeButton = ref(false);
const initCheckExchange = async()=>{
	try{
		const response = await axios.post("/api/public/orders/return/checkExchange" ,{
            "apiToken":apiToken.value,
            "orderNo":order.value
        });
        if(response.data.success){
            showExchangeButton.value = true;
        }
	}catch(error){ 
        if (!isNetworkError(error)) {
            console.log('檢查是否可以換貨API 請求失敗', error);
        }
	}
}

//檢查是否可以返修
const checkRepair = async(productResultDetailList)=>{
	try{
		const response = await axios.post("/api/public/orders/return/checkRepair" ,{
            "apiToken":apiToken.value,
            "orderNo":order.value
        });
        if(response.data.success){
            if (isMeasureType5.value){
                showMeasuredType5Cancel();
            } else {
                router.push({ name:"orderExchange", query: { orderNo: order.value, resultDetail:productResultDetailList}});
            }
            
        }else{
            showErrorMessage(response.data.message);
        }
	}catch(error){ 
        if (!isNetworkError(error)) {
            console.log('檢查是否可以返修 API 請求失敗', error);
        }
	}
}

const showRepairButton = ref(false);
const initCheckRepair = async()=>{
	try{
		const response = await axios.post("/api/public/orders/return/checkRepair" ,{
            "apiToken":apiToken.value,
            "orderNo":order.value
        });
        if(response.data.success){
            showRepairButton.value = true;
        }
	}catch(error){ 
        if (!isNetworkError(error)) {
            console.log('檢查是否可以返修 API 請求失敗', error);
        }
	}
}


//代領人
const showPickUpPerson = ref(false);//頁面顯示
const agentList = ref([]);//代領人列表
const agentPeople = ref('');
const isShowAgentdirections = ref(false);
//取得可以代領的列表
const pickUpPerson = async()=>{
    try{
        //取得代領人列表
        const response = await axios.post("/api/public/member/user/agent/get" ,{
            "apiToken":apiToken.value
        });
        // console.log(response.data);
        // agentList.value = response.data.UserAgent;
        if(response.data.success){
            
            if(response.data.UserAgent == null){
                isShowAgentdirections.value = true;
            } else {
                const filteredAgents = response.data.UserAgent.filter(agent => {
                    return agent.isDeleted !== true || agent.status !== 1;
                });
                agentList.value = filteredAgents;
                showPickUpPerson.value = true;
            }
            
        }else{
            showErrorMessage(response.data.message);
        }
    }catch(error){
        if (!isNetworkError(error)) {
            console.log("api請求失敗", error)
        }
    }

}
const hidePickUpPerson = ()=>{
    showPickUpPerson.value = false;
}

//取消訂單代領人
const cancelOrderAgent = async()=>{
    try{
        const response = await axios.post("/api/public/orders/cancelOrderAgent",{orderNo:orderNo.value,apiToken:apiToken.value});
        if(response.data.success){
            showSuccessMessage(response.data.message,()=>{location.reload()});
        }else{
            showErrorMessage(response.data.message,()=>{location.reload()});
        }
    }catch(error){
        if (!isNetworkError(error)) {
            console.log("api請求失敗", error)
        }
    }
}

//已取貨退貨
const isShowReturnType = ref(false);
const showReturnType = ()=>{
    isShowReturnType.value = true;
}

const hideReturnType = ()=>{
    isShowReturnType.value = false;
}

//未取貨退貨
const isShowReturnAll = ref(false);
const showReturnAll = ()=>{
    if(userDetail.value.memberTypeCode == 2 && totalMilitaryPoints.value > 0){
        isShowDischargeAnnouncement.value = true;
        return; 
    }
    isShowReturnAll.value = !isShowReturnAll.value;
}

const hideReturnAll = ()=>{
    isShowReturnAll.value = false;
}

//未取貨的退貨方法
const returnAllProduct = async(isAgreeInvoice)=>{
    if(isRun.value){
		return;
	}
	isRun.value = true;
    try{
        const response = await axios.post('/api/public/orders/onlineReturnOrder',{
            "apiToken": apiToken.value,
            "orderNo": order.value,
            "isAgreeInvoiceHandling": isAgreeInvoice,
        });
        if(response.data.success){
            showSuccessMessage(response.data.message);
            router.push({name:"orderList"});
        }else{
            showErrorMessage(response.data.message);
            isRun.value = false;
        }

    }catch(error){
        if (!isNetworkError(error)) {
            console.log("api請求失敗", error)
        }
        isRun.value = false;
    }
}

//退貨物流顯示

const isReturnLogistics = ref(false);
const returnProductName = ref('');
const returnTime = ref('');//退貨時間
const returnOverTime = ref('');//退貨完成時間
const returnReason = ref('');//退貨原因
const isShowReturnOverTime = ref(false);//是否顯示退貨完成列
const tagReturnTime = ref('');//明細的退貨時間
const returnDetail = ref([]);//退貨明細

const hideReturnLogistics = ()=>{
    isReturnLogistics.value = false;
}

//訂單代領人設定
const saveAgent = async()=>{
    if(agentPeople.value == ''){
        showErrorMessage('請輸入代領人');
    }else{
        //callApi
        try{
            const response = await axios.post("/api/public/orders/pickup/agentSetting" ,{
                "orderNo": order.value,
                "agentId": agentPeople.value,
                "isDelete": true,
                "status": 1,
                "action": 1
            });
            if(response.data.success){
                showSuccessMessage(response.data.message);
                showPickUpPerson.value = false;
                pushAgnet(1);
                // location.reload();
            }else{
                showErrorMessage(response.data.message);
            }
        }catch(error){
            if (!isNetworkError(error)) {
                console.log("api請求失敗", error)
            }
        }
    }
}

//代領人推播
const pushAgnet = async(cls) => {
    const response = await axios.post('/api/public/orders/agentNoticeReq', {
        "apiToken": apiToken.value,
        "orderNo": order.value,
        "class": cls,
        "isPush": true,
        "isSms": true,
        "isEmail": true,
        "isRightNow": true,
        "scheduledDate": formattedDateTime(),
        "nickNameId": agentPeople.value
    })
    if (response.data.success) {
        //console.log(response.data.message);
    } else {
        //console.log(response.data.message);
    }
}

const returnDetails = ref([]);
const scrollToOrderDetails = (returnNo) => {
    // console.log("returnDetails:", returnDetails.value);
    const foundItem = returnDetails.value.find(item => item.id === returnNo);
    // console.log("foundItem", foundItem);
    if (foundItem) {
        foundItem.scrollIntoView({ behavior:  'smooth' });
    }
};

//訂製資訊
const measuredDate = ref('');
const measuredTime = ref('');
const measuredStoreNo = ref('');
const measuredAddress = ref('');
const isShowMeasuredDetail = ref(false);

const toggleIsShowMeasuredDetail = () => {
    isShowMeasuredDetail.value = !isShowMeasuredDetail.value;
}

//訂製同意或修改
const measurementsDataConfirm = async(type) => {
    try{
        const response = await axios.post("/api/public/orders/measurementsDataConfirm" , {
            "apiToken":apiToken.value,
            "orderNo": order.value,
            "MeasurementsDataConfirmStatus":type
        });
        // console.log(response.data);
        if(response.data.success){
            // showSuccessMessage(response.data.message);
            if (type == 2) {
                isShowRepayBtn.value = true;
                if(isShowRepayBtn.value == true && Math.floor(orderStatus.value / 100) === 3)
                {
                    repairConfirm();
                }
                else
                {
                    showSuccessMessage(response.data.message);
                }
            } else {
                isShowRepayBtn.value = false;
                showSuccessMessage(response.data.message);
            }
        }else{
            showErrorMessage(response.data.message);
        }
        // console.log(response.data);

    }catch(error){
        if (!isNetworkError(error)) {
        console.log("api請求失敗", error)
        }
    }
}

// 返修時 確認身型資料
const repairConfirm = async() => {
    const response = await axios.post('/api/public/orders/Repair-update', {
        "apiToken": apiToken.value,
        "orderNo": order.value
    });
    if (response.data.success){
        showSuccessMessage(response.data.message, () => { execReloadCurrPage() });
    } else {
        showErrorMessage(response.data.message, () => { execReloadCurrPage() });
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

//訂單狀態用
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
    [310, '已返修'],
    [315, '訂製中'],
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

//捐贈發票團體
const invoiceMap = new Map([
    ['2009515', '榮民榮眷基金會'],
    ['8585', '台灣兒童暨家庭扶助基金會'],
    ['919', '創世社會福利基金會'],
    ['7505', '中華社會福利聯合勸募協會'],
    ['55135', '中華民國紅十字會'],
    ['0770223', '基督徒救世會社會福利事業基金會']
])

//發票資訊
const invoiceDetail = ref({
    InvoiceNo:'',
    InvoiceAmount:'',
    InvoiceTime:'',
    RandomNumber:'',
    InvoiceType:'',
    InvoiceTitle:'',//公司抬頭
    InvoiceUniformNumbers:'',//統一編號
    InvoiceMobileCarrierNumber:'',//手機載具號碼
    InvoiceDonate:'',//捐贈碼
    InvoiceDonateName:''
});

//付款資訊

//訂單明細
const orderInformation = ref();//訂單資訊(最上層)
const buyerName = ref('');//訂購人
const createdOn = ref('');//下定日期
const preOrderShippingDate = ref('');//預計出貨日期
const orderNo = ref('');//訂單編號
const orderType = ref('');//訂單類型(中文)
const orderSource = ref(0)//判斷訂單來源
const posStoreNo = ref('');//pos訂單來源門市編號
const receiverName = ref('');//收貨人
const receiverMobile = ref('');//收貨人電話
const storeNo = ref('');//門市編號 
const storeNoAddress = ref('');//門市地址
const receiverAddress = ref('');//地址
const paymentMethod = ref('');//付款方式
const totalProductAmount = ref('');//商品總金額
const totalEbtiPayment = ref('');//eb出錢
const totalWhPayment = ref('');//wh出錢
const shippingFee = ref('');//運費
const orderStatus = ref('');//訂單狀態
const orderMap = ref('');//訂單狀態MAP
// //const coupon = ref('');//折價卷//先隱藏第一階段不用
const totalbonusPoints =ref('');//紅利點數
const totalVoucher = ref(); //購物金
const totalMilitaryPoints = ref('');//核配額度
const totalPayment = ref('');//商品總額 
const totalDiscountPrice = ref(); //訂單折扣總金額
const isMeasured = ref(false);//判斷是否為量身訂單
const isMilitaryOrder = ref(false); //判斷是否為軍品訂單
const productDetailList = ref([]);
const productResultDetailList = ref([]);
const orderLogisticsDetailList = ref([]);//物流的列表
//const orderLogisticsDetailListSize = ref('');//物流列表的長度
const shippingMethod = ref(0);//訂單是否已送達
const orderCancelDate = ref("");
const orderCancelTime = ref("");
const orderStatus1text = ref("未付款");//未付款 or 已申請
const orderStatus1Date = ref("");
const orderStatus1Time = ref("");
const orderStatus2text = ref("已付款");//已付款 or 已返修
const orderStatus2Date = ref("");
const orderStatus2Time = ref("");
const orderStatus2Show = ref(true); // 已付款 or 已返修 物流條顯示
const orderStatus3Date = ref("");
const orderStatus3Time = ref("");
const orderStatus3Show = ref(true); //已出貨 物流條顯示
const orderStatus4Date = ref("");
const orderStatus4Time = ref("");
const orderStatus4Show = ref(true); //已送達 物流條顯示
const orderStatus5Date = ref("");
const orderStatus5Time = ref("");
const orderStatus5Show = ref(true); //已取貨 物流條顯示
const orderStatus6Show = ref(true); //揀貨 or 訂製  //換貨取消用
const orderStatus6text = ref("揀貨");//揀貨 or 訂製 or 預購
const orderStatus6Date = ref("");
const orderStatus6Time = ref("");
const orderStatus7Date = ref("");//量身
const orderStatus7Time = ref("");
const orderStatus8Date = ref("");//確認
const orderStatus8Time = ref("");
const orderStatus9Date = ref("");//換貨訂單-已回收
const orderStatus9Time = ref("");
const orderStatus9Show = ref(false); //換貨訂單-已回收 物流條顯示
const orderStatus10Date = ref("");//未取貨退貨-以退貨
const orderStatus10Time = ref("");
const orderStatus10Show = ref(false); //未取貨退貨-以退貨 物流條顯示
const orderStatus11Show = ref(false);//換貨單/返修單 取消
const orderStatus11Date = ref("");//未取貨退貨-以退貨
const orderStatus11Time = ref("");
const orderStatusMap = new Map();
orderStatusMap.set(101,"待付款");
orderStatusMap.set(110,"已付款，收到訂單");
orderStatusMap.set(120,"配送中");
orderStatusMap.set(130,"已送達");
//取消物流
const isPayment = ref(false);
const isOrderLogistics = ref(true);//顯示一般物流資訊
const isOrderCancelLogistics = ref(false);//顯示取消物流資訊
const isMeasureType5 = ref(false);//顯示訂單備註 & 判斷是否只有名條商品
//量身用
const DBisMeasured = ref(""); //是否已量身
const DBisCurrentSize = ref(false); //是否使用當前身形資訊
const DBMeasurementsTime = ref(); //量身時間
const DBMeasurementsDataConfirmStatus = ref(); //量身數據確認狀態
const DBMeasurementsDataConfirmTime = ref(); //量身數據確認最後確認時間
const DBOrderType = ref();//訂單類型(值)
const DBmeasurementsData = ref();
const upperMeasurementsDataList = ref([]); //上身資料
const lowerMeasurementsDataList = ref([]); //下身資料
const coatMeasurementsDataList = ref([]); //外套資料
const otherMeasurementsDataList = ref([]); //其他資料
const orderPaymentMethod = ref(0);
const isMeasureToday = ref(""); //量身時間是否為今天
const ReservationTime = ref();// 預定量身時間

// 訂單明細 查詢
const getOrderDetail = async()=>{
    try{
        const response = await axios.post('/api/public/orders/query/detail',{
            "apiToken":apiToken.value,
            "orderNo":order.value
        });
        console.log("訂單明細", response.data);
        if(response.data.success){
            orderInformation.value = response.data.data.order;
            productDetailList.value = response.data.data.orderProductDetailList
            buyerName.value = orderInformation.value.buyerName;
            createdOn.value = orderInformation.value.createdOn?orderInformation.value.createdOn.substring(0,4)-1911+orderInformation.value.createdOn.substring(4,19).replace("T"," "):"";
            preOrderShippingDate.value = orderInformation.value.preOrderShippingDate?orderInformation.value.preOrderShippingDate.substring(0,4)-1911+orderInformation.value.preOrderShippingDate.substring(4,10).replace("T"," "):"";
            orderNo.value = orderInformation.value.orderNo;
            orderPaymentMethod.value = orderInformation.value.paymentMethod;            
            orderStatus.value = orderInformation.value.orderStatus;

            const regex = /^[1-3]$/;
            isMilitaryOrder.value = regex.test(orderInformation.value.orderType);

            if(response.data.data.posPC) {
                posStoreNo.value = response.data.data.posPC.pC_Name;
            }
            DBOrderType.value = orderInformation.value.orderType;
            // orderType.value = DBOrderType.value == 0 ? '換貨訂單' : DBOrderType.value == 1 ? '一般商品' : DBOrderType.value == 2 ? "量身商品":"預購商品";

            switch (DBOrderType.value) {
                case 0 :
                    orderType.value = '換貨訂單';
                    break;
                case 1 :
                    orderType.value = '一般軍品';
                    break;
                case 2 :
                    orderType.value = '量身軍品';
                    break;
                case 3 :
                    orderType.value = '預購軍品';
                    break;
                case 4 :
                    orderType.value = '一般商品';
                    break;
                case 5 :
                    orderType.value = '量身商品';
                    break;
                case 6 :
                    orderType.value = '預購商品';
                    break;
            }
            
            //物流流程圖其中一個狀態，因是否為量身訂單而有所不同，量身商品 -> 訂製，其他 -> 揀貨
            if(DBOrderType.value % 3 == 2){
                DBisMeasured.value = orderInformation.value.isMeasured;
                DBisCurrentSize.value = orderInformation.value.isCurrentSize;
                DBMeasurementsTime.value = orderInformation.value.measurementsTime;
                DBMeasurementsDataConfirmStatus.value = orderInformation.value.measurementsDataConfirmStatus;
                DBMeasurementsDataConfirmTime.value = orderInformation.value.measurementsDataConfirmTime;
                DBmeasurementsData.value = JSON.parse(orderInformation.value.measurementsData); //轉換JSON格式為物件
                isMeasured.value = true;
                ReservationTime.value = new Date(orderInformation.value.reservationTime);
                var today = new Date();
                // console.log("TEST0="+ ReservationTime.value+","+DBisMeasured.value+","+DBisCurrentSize.value+","+orderStatus.value);
                if(!DBisMeasured.value && !DBisCurrentSize.value && orderStatus.value == 101){
                    if (today.getFullYear() == ReservationTime.value.getFullYear() && today.getMonth() == ReservationTime.value.getMonth() && today.getDate() == ReservationTime.value.getDate()){
                        isMeasureToday.value = true;
                        // console.log("TEST1");
                    }
                    else
                    {
                        isMeasureToday.value = false;
                        // console.log("TEST2");
                    }
                }

                //基本資料
                if (DBmeasurementsData.value != null) {
                    bodyData.value.height = DBmeasurementsData.value.Height, //身高
                    bodyData.value.weight = DBmeasurementsData.value.Weight, //體重
                    bodyData.value.shoe = DBmeasurementsData.value.Shoe, //鞋號
                    bodyData.value.head = DBmeasurementsData.value.Head, //頭圍
                    bodyData.value.neck = DBmeasurementsData.value.Neck, //脖圍
                    bodyData.value.sleeve = DBmeasurementsData.value.Sleeve, //袖長
                    bodyData.value.waist = DBmeasurementsData.value.Waist, //腰圍
                    bodyData.value.hip = DBmeasurementsData.value.Hip, //臀圍
                    bodyData.value.thigh = DBmeasurementsData.value.Thigh, //腿圍
                    bodyData.value.inseam = DBmeasurementsData.value.Inseam //褲長
                }
                response.data.data.orderClothingSizeList.forEach(x => {
                    // console.log(x);
                    if (x.measrueType === 2) {
                        //上身資料
                        upperMeasurementsDataList.value.push(x);
                    } else if (x.measrueType === 3) {
                        //下身資料
                        lowerMeasurementsDataList.value.push(x);
                    } else if (x.measrueType === 4) {
                        //外套資料
                        coatMeasurementsDataList.value.push(x);
                    } else if (x.measrueType === 5) {
                        //其他資料
                        otherMeasurementsDataList.value.push(x);
                    }
                });

                if(!orderInformation.value.isCurrentSize){
                    if (orderInformation.value.reservationTime){
                        measuredDate.value = orderInformation.value.reservationTime.substring(0,10);
                        measuredTime.value = orderInformation.value.reservationTime;
                    }
                    if(response.data.data.mpc){
                        measuredStoreNo.value = response.data.data.mpc.pC_Name;
                        measuredAddress.value = response.data.data.mpc.address;
                    }
                }
                
                orderStatus6text.value = '訂製中'

                if (DBisMeasured.value && DBMeasurementsTime.value != null){
                    orderStatus7Date.value = formatDate(DBMeasurementsTime.value);
                    orderStatus7Time.value = formatTime(DBMeasurementsTime.value);
                }
                if (DBMeasurementsDataConfirmStatus.value == 2 && DBMeasurementsDataConfirmTime.value != null) {
                    orderStatus8Date.value = formatDate(DBMeasurementsDataConfirmTime.value);
                    orderStatus8Time.value = formatTime(DBMeasurementsDataConfirmTime.value);
                }
            }else if(DBOrderType.value % 3 == 0){
                orderStatus6text.value = '預購中'
            } else {
                orderStatus6text.value = '揀貨中'
            }
            receiverName.value = orderInformation.value.receiverName;
            receiverMobile.value = orderInformation.value.receiverMobile;
            //門市
            if(response.data.data.pc && response.data.data.pc.pC_Name !== null && response.data.data.pc.pC_Name.trim() !== ''){
                storeNo.value = response.data.data.pc.pC_Name;
                storeNoAddress.value =  response.data.data.pc.address;
            }
            receiverAddress.value = orderInformation.value.receiverAddress;
            paymentMethod.value =  PaymentMethodConvert(orderInformation.value.paymentMethod);

            totalProductAmount.value = orderInformation.value.totalProductAmount;
            totalEbtiPayment.value = orderInformation.value.totalEbtiPayment || 0;
            totalWhPayment.value = orderInformation.value.totalWhPayment || 0;

            shippingFee.value = orderInformation.value.shippingFee;
            totalMilitaryPoints.value = orderInformation.value.totalMilitaryPoints;
            totalbonusPoints.value = orderInformation.value.totalBonus;
            totalPayment.value = orderInformation.value.totalPayment;
            totalDiscountPrice.value = orderInformation.value.totalDiscountPrice;
            totalVoucher.value = orderInformation.value.totalVoucherDiscountPrice;
            
            orderMap.value = getStatusMap(orderInformation.value.orderStatus);
            
            if (Math.floor(orderInformation.value.orderStatus / 100) != 3){
                orderStatus2text.value = '已付款';
            } else {
                if (DBOrderType.value % 3 == 2) {
                    orderStatus2text.value = '已返修';
                } else {
                    orderStatus2text.value = '已確認';
                    orderStatus2Show.value = false;
                }
            }

            orderSource.value = orderInformation.value.orderSource;
            invoiceDetail.value.InvoiceNo = orderInformation.value.invoiceNo;
            invoiceDetail.value.InvoiceAmount = orderInformation.value.invoiceAmount;
            invoiceDetail.value.InvoiceTime = orderInformation.value.invoiceTime;
            invoiceDetail.value.RandomNumber = orderInformation.value.randomNumber;
            invoiceDetail.value.InvoiceType = orderInformation.value.invoiceType==1?"個人發票":orderInformation.value.invoiceType==2?"開立公司統編":orderInformation.value.invoiceType==3?"手機載具":"捐贈碼";
            invoiceDetail.value.InvoiceMobileCarrierNumber = orderInformation.value.invoiceMobileCarrierNumber;
            invoiceDetail.value.InvoiceTitle = orderInformation.value.invoiceTitle;
            invoiceDetail.value.InvoiceUniformNumbers = orderInformation.value.invoiceUniformNumbers;
            invoiceDetail.value.InvoiceDonate = orderInformation.value.invoiceDonate;
            invoiceDetail.value.InvoiceDonateName = invoiceMap.get(orderInformation.value.invoiceDonate);
            if(orderStatus.value == 101 || orderStatus.value == 102 || orderStatus.value == 110){
                //判斷取消按鈕
                isShowCancelBtn.value = true;
            }
            if((orderStatus.value == 115 || orderStatus.value == 120 || orderStatus.value == 130) && !isMeasured.value){
                //未收貨的退貨按鈕
                const hasValue190 = productDetailList.value.some(item => item.logisticsStatusCode == 190);
                if(!hasValue190){
                    isShowReturnAllBtn.value = true;
                }
            } else if (orderStatus.value == 190 && !isMeasured.value){
                //判斷訂單顯示退貨按鈕
                isShowReturnBtn.value = true;
            } else if (orderStatus.value == 100){
                //將訂單的物流資訊改成取消的物流資訊
                isOrderLogistics.value = false;
                isOrderCancelLogistics.value = true;
            } else if ((orderStatus.value == 190 || orderStatus.value == 390) && isMeasured.value){
                //狀態已取貨打開返修按鈕
                isShowRepairBtn.value = true;
            } else if ((orderStatus.value == 390 || orderStatus.value == 396)) {
                //打開換貨按鈕
                isShowExchangeBtn.value = true;
            } else if ((orderStatus.value == 101 || orderStatus.value == 102 || orderStatus.value == 301) && DBisMeasured.value && DBisCurrentSize.value == false){//待修正
                //打開量身資訊的同意與取消的按鈕
                isCheckMeasurements.value = true;
            }

            //顯示量身付款按鈕
            if ( DBMeasurementsDataConfirmStatus.value == 2 && (orderStatus.value === 101 || orderStatus.value === 102 || orderStatus.value === 301)) {
                isShowRepayBtn.value = true;
            }

            //console.log(isMeasured.value);
            //productDetail
            productDetailList.value = response.data.data.orderProductDetailList;
            //console.log(productDetailList.value);
            orderLogisticsDetailList.value = response.data.data.orderLogisticsDetailList;
            //orderLogisticsDetailListSize.value = response.data.data.orderLogisticsDetailList.length;
            shippingMethod.value = orderInformation.value.shippingMethod;
            //console.log(orderLogisticsDetailList.value);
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
                else if(logisticsStatusCode == 101 || logisticsStatusCode == 301){
                    orderStatus1Date.value = formattedDate.value;
                    orderStatus1Time.value = formattedTime.value;
                    if (logisticsStatusCode == 101){
                        orderStatus1text.value = '未付款'
                    } else if (logisticsStatusCode == 301){
                        orderStatus1text.value = '已申請'
                    }
                }
                else if(logisticsStatusCode == 110 || logisticsStatusCode == 310){
                    orderStatus2Date.value = formattedDate.value;
                    orderStatus2Time.value = formattedTime.value;
                    isPayment.value = true;
                }
                else if(logisticsStatusCode == 115 || logisticsStatusCode == 116 || logisticsStatusCode == 315){
                    orderStatus6Date.value = formattedDate.value;
                    orderStatus6Time.value = formattedTime.value;
                }
                else if(logisticsStatusCode == 120 || logisticsStatusCode == 320){
                    orderStatus3Date.value = formattedDate.value;
                    orderStatus3Time.value = formattedTime.value;
                }
                else if(logisticsStatusCode == 130 || logisticsStatusCode == 330){
                    orderStatus4Date.value = formattedDate.value;
                    orderStatus4Time.value = formattedTime.value;
                }
                else if(logisticsStatusCode == 190 || logisticsStatusCode == 390){
                    orderStatus5Date.value = formattedDate.value;
                    orderStatus5Time.value = formattedTime.value;
                }
                else if(logisticsStatusCode == 396){
                    orderStatus9Date.value = formattedDate.value;
                    orderStatus9Time.value = formattedTime.value;
                }
                else if(logisticsStatusCode == 192){
                    orderStatus10Date.value = formattedDate.value;
                    orderStatus10Time.value = formattedTime.value;
                }
                else if(logisticsStatusCode == 300){
                    orderStatus11Date.value = formattedDate.value;
                    orderStatus11Time.value = formattedTime.value;
                }
            }

            //物流條顯示判斷 未收貨退貨
            if (orderStatus.value === 192){
                orderStatus10Show.value = true; //192
                orderStatus5Show.value = false; //190
                if(!isHasLogisticsStatus(orderLogisticsDetailList.value, [115])){
                    orderStatus6Show.value = false; //115
                }
                if(!isHasLogisticsStatus(orderLogisticsDetailList.value, [120])){
                    orderStatus3Show.value = false; //120
                }
                if(!isHasLogisticsStatus(orderLogisticsDetailList.value, [130])){
                    orderStatus4Show.value = false; //130
                }
            }

            // 換貨物流調顯示
            if (Math.floor(orderStatus.value / 100) === 3 && DBOrderType.value % 3 != 2){
                orderStatus9Show.value = true;
            }

            //物流條換貨取消用
            if( orderStatus.value === 300 ){
                orderStatus11Show.value = true; //300
                if(!isHasLogisticsStatus(orderLogisticsDetailList.value, [310])){
                    orderStatus2Show.value = false; //310
                }
                if(!isHasLogisticsStatus(orderLogisticsDetailList.value, [315])){
                    orderStatus6Show.value = false; //315
                }
                if(!isHasLogisticsStatus(orderLogisticsDetailList.value, [320])){
                    orderStatus3Show.value = false; //320
                }
                if(!isHasLogisticsStatus(orderLogisticsDetailList.value, [330])){
                    orderStatus4Show.value = false; //330
                }
                if(!isHasLogisticsStatus(orderLogisticsDetailList.value, [390])){
                    orderStatus5Show.value = false; //390
                }
                if(!isHasLogisticsStatus(orderLogisticsDetailList.value, [396])){
                    orderStatus9Show.value = false; //396
                }
            }

            //用狀態跟物流找取貨期限
            if(orderStatus.value == 130){
                const logisticsDetail = orderLogisticsDetailList.value.find(item => item.logisticsStatusCode === 130);
                const pickupTime = logisticsDetail.logisticsTime;
                const pickDate = new Date(pickupTime);
                pickDate.setDate(pickDate.getDate()+3);
                const formattedDate = pickDate.toISOString().split('T')[0];
                pickupDeadline.value = formattedDate;
            }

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
            
            isMeasureType5.value = orderInformation.value.orderMeasrueType === "5";

            //tagTime YYYY
            //console.log("productResultDetailList.value",productResultDetailList.value);
            
            //退換單資訊
            response.data.returnData.forEach(order => {
                //console.log("退換單資訊 order", order)
                if(order.order.transactionType == 2) {
                    returnDetail.value.push(order);
                }
            })
            //console.log("退貨單資訊:", returnDetail.value);
            productResultDetailList.value.forEach(x => {
                if(x.isReturn){
                    returnDetail.value.forEach(y => {
                        y.orderProductDetailList.forEach(z => {
                            // console.log("z", z);
                            if (z.productId == x.productId)
                            {
                                x.returnReason = z.returnReason;
                                if(y.orderLogisticsDetailList.length == 2){
                                    tagReturnTime.value = y.orderLogisticsDetailList[0].logisticsTime.substring(5,10).replace(/-/g, '/');
                                    x.receivedTime = y.orderLogisticsDetailList[1].logisticsTime.substring(5,10).replace(/-/g, '/');
                                    x.isReceived = true;
                                }else if(y.orderLogisticsDetailList.length == 1){
                                    tagReturnTime.value = y.orderLogisticsDetailList[0].logisticsTime.substring(5,10).replace(/-/g, '/');
                                }else if(y.orderLogisticsDetailList.length == 3){
                                    tagReturnTime.value = y.orderLogisticsDetailList[0].logisticsTime.substring(5,10).replace(/-/g, '/');
                                    x.receivedTime = y.orderLogisticsDetailList[1].logisticsTime.substring(5,10).replace(/-/g, '/');
                                    x.returnOverTime = y.orderLogisticsDetailList[2].logisticsTime.substring(5,10).replace(/-/g, '/');
                                    x.isReceived = true;
                                    x.isReturnOver = true;
                                }
                                x.returnNo = z.orderNo;
                            }
                        })
                    })
                }
                
            })
            //console.log(productResultDetailList.value);
            //TTTT
            //returnData groupby
            
            returnDetail.value.forEach(y => {
                const returnMap = {};
                const returnResultDetailList = ref([]);
                y.orderProductDetailList.forEach(z => {
                    const productId = z.productId;
                    if (!returnMap[productId]) {
                        returnMap[productId] = { ...z, totalQuantity: 0, detailTotalPayment: 0 ,detailTotalMilitaryPoints:0,oriQuantity:0,detailTotalDiscountPrice:0,detailTotalBonus:0,detailBonusDiscountPrice:0,detailVoucherDiscountPrice:0};
                        returnResultDetailList.value.push(returnMap[productId]);
                    }
                    returnMap[productId].oriQuantity += 1;
                    returnMap[productId].totalQuantity += z.saleQuantity;
                    returnMap[productId].detailTotalPayment += z.detailTotalPayment;
                    returnMap[productId].detailTotalMilitaryPoints += z.detailTotalMilitaryPoints;
                    returnMap[productId].detailTotalDiscountPrice += z.detailTotalDiscountPrice;
                    returnMap[productId].detailBonusDiscountPrice += z.detailBonusDiscountPrice;
                    returnMap[productId].detailTotalBonus += z.detailTotalBonus;
                    returnMap[productId].detailVoucherDiscountPrice += z.detailVoucherDiscountPrice;
                })
                y.returnResultDetailList = returnResultDetailList;
            })

            // console.log("productResultDetailList.value", productResultDetailList.value);
            // console.log("returnDetail.value", returnDetail.value);
        }else{
            showErrorMessage(response.data.message);
        }
    }catch(error){
        if (!isNetworkError(error)) {
            console.error('API 請求失敗', error);
        }
    }
}
const isToday = () =>{
    showErrorMessage("真抱歉，預約量身不可修改當天預約時段。");
}
const getStatusMap = (status) =>{
    if (status === 115){
        switch (DBOrderType.value % 3) {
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

const orderProductDetailStatus = ref(0); //訂單商品明細狀態 1. 退貨 2. 換貨 3. 返修
const getOrderProductDetailStatus = (productDetail) => {
    if (DBOrderType.value % 3 == 2 && productDetail.isReturn && productDetail.isExchange) {
        orderProductDetailStatus.value = 3;
        return '已申請返修';
    } else if (productDetail.isReturn && productDetail.isExchange) {
        orderProductDetailStatus.value = 2;
        return '已申請換貨';
    } else if (productDetail.isReturn) {
        orderProductDetailStatus.value = 1;
        return '已申請退貨';
    }
};

//量身訂單結帳按鈕
const isCheckMeasurements = ref(false);//量身訂單身形確認
const isShowRepayBtn = ref(false);//量身訂單結帳按鈕


//判斷取消、退貨、返修按鈕
const isShowCancelBtn = ref(false);
const isShowReturnBtn = ref(false);//訂單已取貨的退貨
const isShowReturnAllBtn = ref(false);//訂單未取貨的退貨
const isShowExchangeBtn = ref(false);//換貨
const isShowRepairBtn = ref(false);//返修
const isShowCancelDialog = ref(false);//取消
const isShowMeasuredCancel = ref(false);
const showOrderCancel = ()=>{
    if((DBOrderType.value == 2 || DBOrderType.value == 5) && orderStatus.value >= 110){
        isShowMeasuredCancel.value = true;
        return;
    }
    isShowCancelDialog.value = true;
}

const isShowMeasuredType5Cancel = ref(false);
const showMeasuredType5Cancel = ()=>{
    isShowMeasuredType5Cancel.value = true;
}

//取消訂單
// const cancelReason = ref('');
const orderCancel = async()=>{
    if(isRun.value){
		return;
	}
	isRun.value = true;
    try{
        // if(cancelReason.value == ''){
        //     showErrorMessage('請填寫取消原因');
        //     return;
        // }
        const response = await axios.post("/api/public/orders/cancel", {
            "apiToken":apiToken.value,
            "orderNo": order.value,
            // "reason":cancelReason.value
        });
        // console.log(response.data);
        if(response.data.success){
            showSuccessMessage(response.data.message, () => { execReloadCurrPage() });
        }else{
            showErrorMessage(response.data.message, () => { execReloadCurrPage() });
        }

    }catch(error){
        if (!isNetworkError(error)) {
        console.error('API 請求失敗', error);
        }
    }
    isRun.value = false;
}

const hideCancelDialog = ()=>{
    isShowCancelDialog.value = false;

}

onBeforeUnmount(() => {
    clearInterval(timer);
    clearInterval(returnTimer);
})

//身形資料
const bodyData = ref({
    // apiToken: token,
    height: 0, //身高
    weight: 0, //體重
    shoe: 0, //鞋號
    head: 0, //頭圍
    neck: 0, //脖圍
    sleeve: 0, //袖長
    waist: 0, //腰圍
    hip: 0, //臀圍
    thigh: 0, //腿圍
    inseam: 0 //褲長
});

//尺寸資訊
const checkMeasureType = ref(1);

const changeMeasureType = (type) => {
    checkMeasureType.value = type;
}

//取得目前登入的使用者Id
const userId = ref('');
const userDetail = ref([]);
const getUser = async()=>{
    userDetail.value = shared.userInfo;
    userId.value = userDetail.value.userId;
    checkOrderAgent(order.value);
}

//判斷訂單代領人資料
const agentId = ref('');
const showAgentReply = ref(false);
const agentDetail = ref([]);
const pickupDeadline = ref('');
const checkOrderAgent = async(orderNO)=>{
    try{
        const response = await axios.post("/api/public/orders/pickup/agentStatus" ,{
            "orderNo":orderNO,
        });
        //console.log(response.data);
        if(response.data.success){
            agentId.value = response.data.data.agentId;
            agentDetail.value = response.data.data;
            showAgentReply.value = true;
            isOrderAgentDetail();
            getAgentNickName(agentId.value);
        }else{
            // showErrorMessage(response.data.message);
        }
    }catch(error){
        if (!isNetworkError(error)) {
            console.log('API 請求失敗', error);
            console.log('此訂單'+orderNO+'查無代領人');
        }
    }
}

//判斷是否要導頁至訂單代領人明細
const isOrderAgentDetail = ()=>{
    if(userId.value == agentId.value){
        router.push({
            name:'orderAgentDetail', 
            query: { orderNo: order.value}
        });
    }
}

//取得代領人的nickName
const agentNickname = ref('');
const getAgentNickName = async(agentId)=>{
    // console.log(agentId);
    try{
        const response = await axios.post("/api/public/member/getNickname" ,{
            "userId":agentId,
        });
        if(response.data.success){
            agentNickname.value = response.data.nickname;
        }else{
            showErrorMessage(response.data.message);
        }
    }catch(error){
        if (!isNetworkError(error)) {
        console.log('API 請求失敗', error);
        }
    }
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

//確認是否有這個物流明細狀態
const isHasLogisticsStatus = (list, codes) => {
  return list.some(item => codes.includes(item.logisticsStatusCode));
};

//取得物流明細的時間
const getFormattedTime = (list, code, formatter) => {
  let itemIndex = -1;

  const hasCode = list.some((item, index) => {
    if ([code].includes(item.logisticsStatusCode)) {
      itemIndex = index;
      return true;
    }
    return false;
  });

  return hasCode ? formatter(list[itemIndex].logisticsTime) : "";
};

const order = ref('');
const apiToken = ref("");

onMounted(()=>{
    order.value = route.query.orderNo;
    apiToken.value = getCookie("cookie_token");
    getOrderDetail(order.value);
    getUser();
    orderIsReaded();
    initCheckExchange();
    initCheckReturn();
    initCheckRepair();

    requestDevGetVersion();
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

const execReloadCurrPage = () => {
    var checkDeviceResult = getDevicePlatform();
    console.log("-- checkDeviceResult: " + checkDeviceResult);
    if (checkDeviceResult == "android") {
        if (window.armyECApp != null) {
            window.armyECApp.reqDevReload();
        } else {
            window.location.reload();
        }
    } else {
        window.location.reload();
    }
}

const orderIsReaded = ()=> {
    axios.post('/api/public/orders/orderIsReaded', {
        "apiToken":apiToken.value,
        "orderNo":order.value
    }).then(res => {
        requestDevUpdateBadge(res.data.nonReadCount);
        //console.log(res.data.message);
    }).catch(function (error) {
        if (!isNetworkError(error)) {
        console.log(error);
        }
    })
}

const PaymentMethodConvert = (paymentMethod) => {
    switch (paymentMethod) {
        case 0:
            return "使用核配點數";
        case 1:
            return "信用卡";
        case 2:
            return "LINE PAY";
        case 3:
            return "現金";
        case 4:
            return "iCash Pay";
        default:
            return "其他支付方式";
    }
}

const newCheckReturnBtn = () => {
  if (!orderInformation.value.createdOn) {
    return false;
  }

  const orderYear = new Date(orderInformation.value.createdOn).getFullYear();
  const currentYear = new Date().getFullYear();
  const currentDate = new Date();

  // 條件 1：檢查訂單建立的年度是否與現在年度相同
  if (orderYear !== currentYear) {
    textType.value = 1;
    return true;
  }

  // 條件 2：檢查當前日期是否在 12/15 23:59 ~ 12/31 23:59 之間
  const startRange = new Date(`${currentYear}-12-15T23:59:59`);
  const endRange = new Date(`${currentYear}-12-31T23:59:59`);
  if (currentDate >= startRange && currentDate <= endRange) {
    textType.value = 2;
    return true;
  }

  // 如果都不符合，回傳 false
  return false;
};


const isShowReturnOrderAlertModel = ref(false);
const textType = ref(0);
function showReturnOrderAlertModal() {
    isShowReturnOrderAlertModel.value = !isShowReturnOrderAlertModel.value;
}

function goOrderReturnOrExchange() {
    router.push({ 
        name: 'orderReturnOrExchange', 
        query: { 
            orderNo: order.value,
            resultDetail: productResultDetailList.value
        } 
    })
}

//重新付款
const isShowPaymentMethod = ref(false);
const rePay = (orderNo) => {
    if(isRun.value){
        return;
    }
    isRun.value = true;
    var checkDeviceResult = getDevicePlatform();
    //前端付款功能
    if (orderPaymentMethod.value == 1) {
        if (checkDeviceResult == "ios") {
            if (appVersion.value < 12) {
                showErrorMessage("您所使用的APP不是最新的版本，無法使用信用卡付款功能；\n\n請您盡速至APP Store進行更新，待更新完畢，再進入APP使用信用卡付款功能，謝謝。");
            } else {
                router.push({ name:"orderPayment", params: { paymentMethod: 'ecpay', orderNo: orderNo }});
            }
        } else {
            router.push({ name:"orderPayment", params: { paymentMethod: 'ecpay', orderNo: orderNo }});
        }
    } else if (orderPaymentMethod.value == 2) {
        console.log("-- checkDeviceResult: " + checkDeviceResult);
        if (checkDeviceResult == "ios") {
            if (appVersion.value < 11) {
                showErrorMessage("您所使用的APP不是最新的版本，無法使用Line Pay付款功能；\n\n請您盡速至APP Store進行更新，待更新完畢，再進入APP使用Line Pay付款功能，謝謝。");
            } else {
                router.push({ name:"orderPayment", params: { paymentMethod: 'linepay', orderNo: orderNo }});
            }
        } else {
            router.push({ name:"orderPayment", params: { paymentMethod: 'linepay', orderNo: orderNo }});
        }
    } else if (orderPaymentMethod.value == 4) {
        console.log("-- checkDeviceResult: " + checkDeviceResult);
        if (checkDeviceResult == "ios") {
            if (appVersion.value < 14) {
                showErrorMessage("您所使用的APP不是最新的版本，無法使用iCash Pay付款功能；\n\n請您盡速至APP Store進行更新，待更新完畢，再進入APP使用iCash Pay付款功能，謝謝。");
            } else {
                router.push({ name:"orderPayment", params: { paymentMethod: 'icashpay', orderNo: orderNo }});
            }
        } else {
            router.push({ name:"orderPayment", params: { paymentMethod: 'icashpay', orderNo: orderNo }});
        }
    }
    
    //關閉付款功能
    // axios.get('/api/public/ecpay/skip-pay?orderNo=' + orderNo).then(()=>{
    //     router.push({ name:"main", query: { orderNo: orderNo }});
    // });
    isRun.value = false;
};

const changePaymentMethod = async(paymentMethod) =>{
    const paymentCashList = [1, 2, 4];
	if (paymentCashList.includes(paymentMethod)) {
		showErrorMessage("目前為測試環境，無法使用第三方支付！");
		return;
	}
    
    if(isRun.value){
        return;
    }
    isRun.value = true;
    try {
        const res = await axios.post('/api/public/orders/ChangePaymentMethod', {
            "apiToken": apiToken.value,
            "orderNo": order.value,
            "paymentMethod": paymentMethod
        });
        console.log("Change Payment Method", res.data);
        if (res.data.success){
            console.log("Change Payment Method success!");
            isRun.value = false;
            orderPaymentMethod.value = paymentMethod;
            rePay(order.value);
        } else {
            if (res.data.code === 701) {
                router.push({name:"login"});
            } else {
                isRun.value = false;
                showErrorMessage(res.data.message);
            }
        }
    } catch (error) {
        isRun.value = false;
        if (!isNetworkError(error)) {
            console.log('API 請求失敗', error);
        }
    }
}


/**
 * 向設備發送訊息未讀數量
 */
 const requestDevUpdateBadge = (badgeCount) =>{
	var checkDeviceResult = getDevicePlatform();
	if (checkDeviceResult == "android") {
		if (window.armyECApp != null) {
			window.armyECApp.reqDevUpdateBadge(badgeCount);
		}
	} else if (checkDeviceResult == "ios") {
		if (window.webkit != null) {
			window.webkit.messageHandlers.reqDevUpdateBadge.postMessage(badgeCount);
		}
	}
}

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

const appVersion = ref(0);
/**
 * 收到設備回應APP版本號碼
 */
window.responseDevGetVersion = (versionName) => {
    var subVersion = versionName.split(".")[1]
    appVersion.value = parseInt(subVersion);
}
</script>

<style scoped>
.modal-background {
	position:absolute;
	top: 0;
	left: 0;
	right: 0;
	bottom: 0;
}

.item {
	font-size: 16px;
}
.price {
	color: #F7931E;
    text-align: right;
}
.divider {
	border-bottom: 1px solid #dee2e6;
	padding-top: 5px;
	margin: 0 0.5rem 5px;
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
    color: #212529;
    padding: 16px;
}

.modal-content-text {
	background-color: #ffffff;
    position: absolute;
	z-index: 2000;
    width: 90%;
	border-radius: 10px;
    margin-top: 10%;
    top: 0;
    left: auto;
    right: auto;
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

.modal-footer-gray {
    background-color: #C3C3C3;
}

.modal-footer-blue {
    background-color: #2B897B;
}

.modal-body{
    font-family: Noto Sans;
    letter-spacing: 0em;
}

.modal-content-text {
	background-color: #ffffff;
    position: absolute;
	z-index: 2000;
    width: 90%;
	border-radius: 10px;
    margin-top: 10%;
    top: 0;
    left: auto;
    right: auto;
}

.modal-space {
	position:absolute;
	top: 0;
	left: 0;
	right: 0;
	bottom: 0;
	opacity: 0.5;
	background-color: #000000;
	z-index:1900;
}

.clothing {
    font-size: 14px;
    text-align: center;
}

.clothing .start {
    border-radius: 10px 0px 0px 10px;
}

.clothing .end {
    border-radius: 0 10px 10px 0;
}

.modal-space-terms {
    position:absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    opacity: 0.5;
    background-color: #000000;
    z-index:1900;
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
.terms-service-text-agent {
    background-color: #ffffff;
    position: absolute;
    z-index: 2000;
    width: 90%;
    border-radius: 10px;
    margin-top: 10%;
    top: 0;
    left: auto;
    right: auto;
}

.payment-method {
	margin-bottom: 1rem;
}
</style>