<template>
	<LayoutWeb :active="4" pageTitle="身型資料" :showGoBack="true" :goBackRoute="{ name: 'sysUser' }">
        <div class="container mt-1 bg-white">
            <div class="row px-3 py-3 clothing text-primary">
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
        </div>

        <div class="container bg-white pb-3">
            <div v-if="checkMeasureType === 1" class="col-12 px-0 d-flex pt-1">
                <div class="row col-2 mt-3 mx-0 px-0 text-center">
                    <div class="row mx-0 col-12 px-0">
                        <div class="col-12 pe-0 font-bold font-size-16">
                            <span>身高</span>
                            <br>
                            <span v-if="!isChangeBodyData" class="ms-3">{{ bodyData.height }}</span>
                            <span v-if="isChangeBodyData" class="ms-3"><input type="text" class="input-text-bodyData" v-model="bodyData.height"/></span>
                            <span>cm</span>
                        </div>
                        <div class="col-12 pe-0 font-bold font-size-16">
                            <span>體重</span>
                            <br>
                            <span v-if="!isChangeBodyData" class="ms-3">{{ bodyData.weight }}</span>
                            <span v-if="isChangeBodyData" class="ms-3"><input type="text" class="input-text-bodyData" v-model="bodyData.weight"/></span>
                            <span>kg</span>
                        </div>
                        <div class="col-12 pe-0">
                            <br>
                            <br>
                            <br>
                        </div>
                        <div class="row mx-0 col-12 px-0">
                            <div class="col-12 px-0 font-bold font-size-16">
                                <span>腰圍</span>
                                <br>
                                <span v-if="!isChangeBodyData" class="ms-3">{{ bodyData.waist }}</span>
                                <span v-if="isChangeBodyData" class="ms-3"><input type="text" class="input-text-bodyData" v-model="bodyData.waist"/></span>
                                <span>吋</span>
                            </div>
                        </div>
                        <div class="col-12 pe-0 font-bold">
                            <br>
                            <br>
                            <br>
                        </div>
                        <div class="col-12 pe-0 font-bold font-size-16">
                            <span>鞋號</span>
                            <br>
                            <span v-if="!isChangeBodyData" class="ms-3">{{ bodyData.shoe }}</span>
                            <span v-if="isChangeBodyData" class="ms-3"><input type="text" class="input-text-bodyData" v-model="bodyData.shoe"/></span>
                        </div>
                    </div>
                </div>
                <div class="row col-8 mt-3 mx-0 px-0">
                    <div class="col-12 px-0 text-center">
                        <img v-if="userInfo.sex === '男'" class="px-0" alt="body" src="@/assets/img/navy/body-M.png" style="width: 75%;"/>
                        <img v-if="userInfo.sex === '女'" class="px-0" alt="body" src="@/assets/img/navy/body-W.png" style="width: 75%;"/>
                    </div>
                </div>
                <div class="row col-2 mt-3 mx-0 px-0 text-center">
                    <div class="row mx-0 col-12 px-0">
                        <div class="col-12 px-0 font-bold font-size-16">
                            <span>頭圍</span>
                            <br>
                            <span v-if="!isChangeBodyData" class="ms-3">{{ bodyData.head }}</span>
                            <span v-if="isChangeBodyData" class="ms-3"><input type="text" class="input-text-bodyData" v-model="bodyData.head"/></span>
                            <span>吋</span>
                        </div>
                    </div>
                    <div class="row mx-0 col-12 px-0">
                        <div class="col-12 px-0 font-bold font-size-16">
                            <span>脖圍</span>
                            <br>
                            <span v-if="!isChangeBodyData" class="ms-3">{{ bodyData.neck }}</span>
                            <span v-if="isChangeBodyData" class="ms-3"><input type="text" class="input-text-bodyData" v-model="bodyData.neck"/></span>
                            <span>吋</span>
                        </div>
                    </div>
                    <div class="row mx-0 col-12 px-0">
                        <div class="col-12 px-0 font-bold font-size-16">
                            <span>袖長</span>
                            <br>
                            <span v-if="!isChangeBodyData" class="ms-3">{{ bodyData.sleeve }}</span>
                            <span v-if="isChangeBodyData" class="ms-3"><input type="text" class="input-text-bodyData" v-model="bodyData.sleeve"/></span>
                            <span>吋</span>
                        </div>
                    </div>
                    <div class="row mx-0 col-12 px-0">
                        <div class="col-12 px-0 font-bold font-size-16">
                            <span>臀圍</span>
                            <br>
                            <span v-if="!isChangeBodyData" class="ms-3">{{ bodyData.hip }}</span>
                            <span v-if="isChangeBodyData" class="ms-3"><input type="text" class="input-text-bodyData" v-model="bodyData.hip"/></span>
                            <span>吋</span>
                        </div>
                    </div>
                    <div class="row mx-0 col-12 px-0">
                        <div class="col-12 px-0 font-bold font-size-16">
                            <span>腿圍</span>
                            <br>
                            <span v-if="!isChangeBodyData" class="ms-3">{{ bodyData.thigh }}</span>
                            <span v-if="isChangeBodyData" class="ms-3"><input type="text" class="input-text-bodyData" v-model="bodyData.thigh"/></span>
                            <span>吋</span>
                        </div>
                    </div>
                    <div class="row mx-0 col-12 px-0">
                        <div class="col-12 px-0 font-bold font-size-16">
                            <span>褲長</span>
                            <br>
                            <span v-if="!isChangeBodyData" class="ms-3">{{ bodyData.inseam }}</span>
                            <span v-if="isChangeBodyData" class="ms-3"><input type="text" class="input-text-bodyData" v-model="bodyData.inseam"/></span>
                            <span>吋</span>
                        </div>
                    </div>
                    <div class="col-12 pe-0 font-bold">
                        <br>
                        <br>
                        <br>
                    </div>
                </div>
            </div>
            <!--套量資料-->
            <div v-if="checkMeasureType === 4" class="col-12">
                <img class="img-fluid" src="@/assets/img/icon/SetAmount.png">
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
            <div v-if="checkMeasureType === 2" class="col-12 ">
                <img class="img-fluid" src="@/assets/img/icon/UpperBody.png">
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
            <div v-if="checkMeasureType === 3" class="col-12">
                <img class="img-fluid" src="@/assets/img/icon/LowerBody.png">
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
            <div v-if="checkMeasureType === 5" class="col-12">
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
        </div>

        <div class="container mt-0 bg-white">
            <div class="row text-center">
                <!-- <div class="col-12 font-size-16">
                    <span>最後更新人員：{{ latestUpdateId }}</span>
                </div> -->
                <div class="col-12 font-size-16">
                    <span>最後更新時間：{{ formattedDateStr }}</span>
                </div>
            </div>
            <div class="row" v-if="checkMeasureType === 1">
                <div class="col-12 text-center">
                    <button v-if="!isChangeBodyData" class="btn btn-primary btn-width-200 font-size-20 mb-3" @click="changeBodyDataOpen()">變更資料</button>
                    <button v-if="isChangeBodyData" class="btn btn-primary btn-width-100 font-size-20 mb-3" @click="changeBodyDataSave()">儲存</button>
                    <button v-if="isChangeBodyData" class="btn btn-gary btn-width-100 font-size-20 mb-3" @click="changeBodyDataHide()">取消</button>
                </div>
            </div>
        </div>
        <!--<div class="container mt-0 bg-white">
            <div class="row">
                <div class="col-12">
                    <span>上身尺寸：{{ bodyData.UpperMeasurementsData }}</span>
                </div>
                <div class="col-12">
                    <span>下身尺寸：{{ bodyData.LowerMeasurementsData }}</span>
                </div>
                <div class="col-12">
                    <span>外套尺寸：{{ bodyData.CoatMeasurementsData }}</span>
                </div>
                <div class="col-12">
                    <span>其他：{{ bodyData.OtherMeasurementsData }}</span>
                </div>
            </div>
        </div>-->
	</LayoutWeb>
</template>

<script setup>
import { inject, ref, onMounted } from 'vue';
import LayoutWeb from '@/components/LayoutWeb.vue';

const showErrorMessage = inject('showErrorMessage');
const showSuccessMessage = inject('showInfoMessage');
const shared = inject('shared');
const axios = inject('axios');
const token = inject('token');
const isNetworkError = inject('isNetworkError');

const isChangeBodyData = ref(false);

//身形資料
const changeBodyDataOpen = () => {
    isChangeBodyData.value = true;
}
const changeBodyDataHide = () => {
    isChangeBodyData.value = false;
    getUserbodyData();
    //call取得身形資料API 刷新BodyData
}
const changeBodyDataSave = async() => {
    //call變更身形資料API 再call取得身形資料API 刷新bodyData
    
    if (await changeUserBodyData()) {
        isChangeBodyData.value = false;
        getUserbodyData();
    }
}

//尺寸資訊
const checkMeasureType = ref(1);
const changeMeasureType = (type) => {
    checkMeasureType.value = type;
}

const bodyData = ref({
    apiToken: token,
    height: 0, //身高
    weight: 0, //體重
    shoe: 0, //鞋號
    head: 0, //頭圍
    neck: 0, //脖圍
    sleeve: 0, //袖長
    waist: 0, //腰圍
    hip: 0, //臀圍
    thigh: 0, //腿圍
    inseam: 0, //褲長
    // UpperMeasurementsData: null, //上身尺寸
    // LowerMeasurementsData: null, //下身尺寸
    // CoatMeasurementsData: null, //外套尺寸
    // OtherMeasurementsData: null, //其他尺寸
});

//取得身形資料API
const userInfo = ref({});
const latestUpdateId = ref();
const latestUpdateOn = ref();
const formattedDateStr = ref();
const upperMeasurementsDataList = ref([]); //上身資料
const lowerMeasurementsDataList = ref([]); //下身資料
const coatMeasurementsDataList = ref([]); //外套資料
const otherMeasurementsDataList = ref([]); //其他資料

//取得會員資料
const getInfo = async() => {
    userInfo.value = shared.userInfo;
}

const userBodyData = ref({});
const getUserbodyData = async() => {
    try {
        const response = await axios.post("/api/public/member/user/clothingSize",{apiToken: token});
        userBodyData.value = response.data.userClothingSize;
        console.log(userBodyData.value);
        if (userBodyData.value != null) {
            bodyData.value.height = userBodyData.value.height, //身高
            bodyData.value.weight = userBodyData.value.weight, //體重
            bodyData.value.shoe = userBodyData.value.shoe, //鞋號
            bodyData.value.head = userBodyData.value.head, //頭圍
            bodyData.value.neck = userBodyData.value.neck, //脖圍
            bodyData.value.sleeve = userBodyData.value.sleeve, //袖長
            bodyData.value.waist = userBodyData.value.waist, //腰圍
            bodyData.value.hip = userBodyData.value.hip, //臀圍
            bodyData.value.thigh = userBodyData.value.thigh, //腿圍
            bodyData.value.inseam = userBodyData.value.inseam //褲長

            //判斷會員自己更新的時間跟門市更新的時間
            if (userBodyData.value.latestUpdateOn == null && userBodyData.value.latestUpdatedByStoreOn != null) {
                //會員更新的資料等於Null
                const getStoreData = await axios.post("/api/public/measure/GetPhysicalChannelByStoreNo", {
                    "storeNo" : userBodyData.value.latestUpdatedByStoreNo
                })
                latestUpdateId.value = getStoreData.data.physicalChannel.pC_Name;
                latestUpdateOn.value = userBodyData.value.latestUpdatedByStoreOn;
            } else if (userBodyData.value.latestUpdateOn != null && userBodyData.value.latestUpdatedByStoreOn == null){
                const getNickName = await axios.post("/api/public/member/getNickname", {
                    "userId": userBodyData.value.latestUpdatedById
                })
                // console.log(getNickName.data.nickname);
                latestUpdateId.value = getNickName.data.nickname;
                latestUpdateOn.value = userBodyData.value.latestUpdateOn;
            } else {
                const dateById = new Date(userBodyData.value.latestUpdateOn);
                const dateByStore = new Date(userBodyData.value.latestUpdatedByStoreOn);
                if (dateById >= dateByStore) {
                    const getNickName = await axios.post("/api/public/member/getNickname", {
                        "userId": userBodyData.value.latestUpdatedById
                    });
                    console.log(getNickName.data.nickname);
                    latestUpdateId.value = getNickName.data.nickname;
                    latestUpdateOn.value = userBodyData.value.latestUpdateOn;
                } else {
                    const getStoreData = await axios.post("/api/public/measure/GetPhysicalChannelByStoreNo", {
                        "storeNo" : userBodyData.value.latestUpdatedByStoreNo
                    });
                    latestUpdateId.value = getStoreData.data.physicalChannel.pC_Name;
                    latestUpdateOn.value = userBodyData.value.latestUpdatedByStoreOn;
                }
            }
            const originalDate = new Date(latestUpdateOn.value);
            const year = (originalDate.getFullYear()-1911).toString() // 取得年份的後兩位
            const month = (originalDate.getMonth() + 1).toString().padStart(2, '0'); // 月份是從 0 開始的，加 1
            const day = originalDate.getDate().toString().padStart(2, '0');
            const hours = originalDate.getHours().toString().padStart(2, '0');
            const minutes = originalDate.getMinutes().toString().padStart(2, '0');
            const seconds = originalDate.getSeconds().toString().padStart(2, '0');
            formattedDateStr.value = `${year}-${month}-${day} ${hours}:${minutes}:${seconds}`;
        }

        if ( response.data.userExClothingSize.length > 0 ) {
            response.data.userExClothingSize.forEach(x => {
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
        }
        
    } catch (error) {
        if (!isNetworkError(error)) {
            console.log('getUserBodyData Api Error: ' + error);
        }
    }
}

//變更身形資料API
const changeUserBodyData = async() => {
    if (checkBodyData(bodyData.value.height) &&
    checkBodyData(bodyData.value.weight) &&
    checkBodyData(bodyData.value.shoe) &&
    checkBodyData(bodyData.value.head) &&
    checkBodyData(bodyData.value.neck) &&
    checkBodyData(bodyData.value.sleeve) &&
    checkBodyData(bodyData.value.waist) &&
    checkBodyData(bodyData.value.hip) &&
    checkBodyData(bodyData.value.thigh) &&
    checkBodyData(bodyData.value.inseam)) 
    {
        try {
            const response = await axios.post('/api/public/member/user/clothingSize/edit', bodyData.value);
            if (response.data.success) {
                showSuccessMessage(response.data.message);
                return true;
            } else {
                showErrorMessage(response.data.message);
                return false;
            }
        } catch (error) {
            if (!isNetworkError(error)) {
                showErrorMessage('非常抱歉，您的資料有誤，請重新確認');
                console.log('changeUserBodyData Api Error: ' + error);
            }
            return false;
        }
    }
}

const checkBodyData = (value) => {
    // 正規表達式：匹配整數或小數點後最多一位的小數
    const numberPattern = /^\d+(\.\d{1})?$/;

    if (!numberPattern.test(value.toString())) {
        showErrorMessage('非常抱歉，更新失敗，請輸入有效的數字（最多小數點後一位）');
        return false;
    }

    if (value < 0) {
        showErrorMessage('非常抱歉，更新失敗，資料不能為負數');
        return false;
    }

    if (value == 0) {
        showErrorMessage('非常抱歉，更新失敗，資料不能為零');
        return false;
    }

    return true;
};

onMounted(async() => {
    await getInfo();
    await getUserbodyData();
});
</script>

<style scoped>
    .input-text-bodyData {
        width: 3rem; 
        height: 2rem;
        text-align: center;
        margin-right: 5px;
    }
    .btn-width-100{
        width:100px;
    }
    .btn-width-200{
        width:200px;
    }
    .btn-gary {
        --bs-btn-color: #fff;
        --bs-btn-bg: #adb5bd;
        --bs-btn-border-color: #adb5bd;
        --bs-btn-hover-color: #fff;
        --bs-btn-hover-bg: #adb5bd;
        --bs-btn-hover-border-color: #adb5bd;
        --bs-btn-focus-shadow-rgb: 130,138,145;
        --bs-btn-active-color: #fff;
        --bs-btn-active-bg: #adb5bd;
        --bs-btn-active-border-color: #adb5bd;
        --bs-btn-active-shadow: inset 0 3px 5px rgba(0, 0, 0, 0.125);
        --bs-btn-disabled-color: #fff;
        --bs-btn-disabled-bg: #adb5bd;
        --bs-btn-disabled-border-color: #adb5bd;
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
</style>