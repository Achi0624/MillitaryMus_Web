<template>
    <LayoutWeb :active="4" pageTitle="常用代領人" :showGoBack="true" :goBackRoute="{ name: 'sysUser' }">
        <div class="agent-container p-2" style="font-size:13px">
            1. 本功能是讓您設定親友到門市幫您代領購買的商品.<br>
            2. 您設定的代領人必須是已註冊會員.<br>
            3. 請您按下「設定」按鈕,並輸入親友的手機號碼.<br>
            4. 請親友開啟APP,進入「會員中心」,「常用代領人」頁面,按下同意後,就完成設定了.<br>

            <!-- 1. 本功能是讓您設定同袍到門市幫您代領購買的商品.<br>
            2. 您設定的代領人必須是已註冊會員,並且身分為現役軍人.<br>
            3. 麻煩您先請同袍用他的APP,進入會員中心後按下右上角QRCode圖示以顯示他的會員條碼.<br>
            4. 請您按下代領人(1-4任一個)的「QR掃碼」按鈕,並用您的APP掃描同袍的QR Code.<br>
            5. 請同袍離開進入「會員中心」,「常用代領人」頁面,按下同意後,就完成設定了.<br>
            6. 您必須在您的手機上設定,允許APP使用相機功能.<br> -->

            <!-- 1.代領人必須為已註冊會員，並且身分為現役軍人
            2.請代領人於會員中心按下QRCode顯示條碼
            3.按下QR掃碼(請允許行動裝置使用相機功能)，掃描代領人的QRCode
            4.請代領人點擊推播或至會員中心常用代領人頁面，按下同意後才能設定成功 -->

            <!-- 點擊QR掃碼掃描對方QRCode,對方將會成為您的常用代領人
            2.常用代領人最多可以設定4位
            3.訂單成立後再訂單明細點擊委託代領人將會出現您的常用代領人列表
            4.點擊確認後此筆訂單將由代領人領取
            5.被委託的代領人將會收到訊息通知以及可以查詢訂單明細 -->
        </div>
        <div class="container agent-container" v-for="(value, key) in agentList" :key="key">
            <div class="row mx-0 agent-row" >
                <div class="col-4 px-1 agent-title">代領人{{ key + 1 }}</div>
                <div class="col-5 mt-1 px-1">
                    <div v-if="value">
                        <span v-if="value.status === 2 && value.isDeleted == false" class="accept-text px-2 py-2 font-size-18 text-center">已接受</span>
                        <span v-if="value.status === 1 && value.isDeleted == true" class="cancel-text px-2 py-2 font-size-18 text-center">待回覆</span>
                    </div>
                </div>
                <div class="col-3 px-1" style="text-align: right">
                    <button v-if="isObjectEmpty(value)" class="w-100 btn btn-primary agent-btn" @click="openAgentPhoneModal(key+1)">設定</button>
                    <img v-if="!isObjectEmpty(value)" src="@/assets/img/navy/del.png" @click="openDeleteMoal(value.agentId)">
                </div>
                <!-- <div class="col-3 px-1" style="text-align: right">
                    <button v-if="isObjectEmpty(value)" class="w-100 btn btn-primary agent-btn" @click="requestDevScanQRCode(key+1)">QR掃碼</button>
                    <img v-if="!isObjectEmpty(value)" src="@/assets/img/navy/del.png" @click="openDeleteMoal(value.agentId)">
                </div> -->
            </div>
            <div v-if="!isObjectEmpty(value)" class="row mx-0 agent-row agent-text agent-line"> 
                <div class="col-6">
                    <span v-if="userInfo.militaryMemberTypeList.some(item => item === value.memberType)">國軍個人代碼</span>
                    <span v-else>個人代碼</span>
                </div>
                <div class="col-6" style="text-align: right;">
                    {{ maskCode(value.militaryNumber) }}
                </div>
                <div class="col-6">
                    暱稱
                </div>
                <div class="col-6" style="text-align: right;">
                    {{ value.name }}
                </div>
                <div class="col-6">
                    手機號碼
                </div>
                <div class="col-6" style="text-align: right;">
                    {{ maskCode(value.phoneNumber) }}
                </div>
                <!-- <div class="col-6">
                    電話號碼
                </div>
                <div class="col-6" style="text-align: right;">
                    {{ maskCode(value.telephone) }}
                </div> -->
            </div>
        </div>

        <!--待回覆訊息-->
        <div class="page">
            <div class="page-title">
                待回覆訊息
            </div>
        </div>
        <div v-if="waitList.length > 0">
            <div class="container agent-container" v-for="(value, key) in waitList" :key="key">
                <div class="row mx-0 agent-row" >
                    <div class="col-12 agent-title">{{ value.settingNickName }} 設定您成為代領人</div>
                </div>
                <div class="row mx-0 agent-row agent-text agent-line"> 
                    <div class="col-6">
                        <span v-if="userInfo.militaryMemberTypeList.some(item => item === value.settingMemberType)">國軍個人代碼</span>
                        <span v-else>個人代碼</span>
                    </div>
                    <div class="col-6" style="text-align: right;">
                        {{ maskCode(value.settingMilitaryNumber) }}
                    </div>
                    <div class="col-6">
                        手機號碼
                    </div>
                    <div class="col-6" style="text-align: right;">
                        {{ maskCode(value.settingPhoneNumber) }}
                    </div>
                    <!-- <div class="col-6">
                        電話號碼
                    </div>
                    <div class="col-6" style="text-align: right;">
                        {{ maskCode(value.settingTelephone) }}
                    </div> -->
                </div>
                <div class="row mx-0 py-2">
                    <div class="col-6">
                        <button class="w-100 btn btn-primary agent-btn" @click="agentReply(value, true)">同意</button>
                    </div>
                    <div class="col-6">
                        <button class="w-100 btn btn-secondary cancel-btn" @click="agentReply(value, false)">拒絕</button>
                    </div>
                </div>
            </div>
        </div>
        <div v-else class="container agent-container font-size-24 text-center">
            目前暫無等待回覆的訊息
        </div>
        

        <!--接受代領人紀錄-->
        <div class="page">
            <div class="page-title">
                已接受代領人紀錄
            </div>
        </div>
        <div v-if="acceptList.length > 0">
            <div class="container agent-container" v-for="(value, key) in acceptList" :key="key">
                <div class="row mx-0 agent-row" >
                    <div class="col-12 agent-title">{{ value.settingNickName }} 設定您成為代領人</div>
                </div>
                <div class="row mx-0 agent-row agent-text agent-line"> 
                    <div class="col-6">
                        <span v-if="userInfo.militaryMemberTypeList.some(item => item === value.settingMemberType)">國軍個人代碼</span>
                        <span v-else>個人代碼</span>
                    </div>
                    <div class="col-6" style="text-align: right;">
                        {{ maskCode(value.settingMilitaryNumber) }}
                    </div>
                    <div class="col-6">
                        手機號碼
                    </div>
                    <div class="col-6" style="text-align: right;">
                        {{ maskCode(value.settingPhoneNumber) }}
                    </div>
                    <!-- <div class="col-6">
                        電話號碼
                    </div>
                    <div class="col-6" style="text-align: right;">
                        {{ maskCode(value.settingTelephone) }}
                    </div> -->
                </div>
            </div>
        </div>
        <div v-else class="container agent-container font-size-24 text-center">
            目前沒有已接受的代領人設定
        </div>

        <!--delete modal-->
        <div v-if="checkDeleteModal" class="modal-background-text d-flex justify-content-center">
			<div class="modal-space-text" @click="hideDeleteModal()">

			</div>
			<div class="modal-content-text">
				<div class="modal-header-text color-white py-3">
					<h5 class="modal-title-text">訊息</h5>
					<button type="button" class="btn-close me-3" aria-label="Close" @click="hideDeleteModal()" style="font-size: 1.5rem;"></button>
				</div>
				<div class="modal-body-text font-size-20">
					請確認是否要停用此代領人
				</div>
                <div class="row mx-0 mt-3">
                    <div class="col-6 px-0 py-3 modal-footer-gray text-center font-size-20 fw-bold" @click="hideDeleteModal()">
                        取消
                    </div>
                    <div class="col-6 px-0 py-3 modal-footer-blue color-white text-center font-size-20 fw-bold" @click="deleteAgent(deleteId)">
                        確定
                    </div>
				</div>
			</div>
		</div>

        <!--phone modal-->
        <div v-if="agentPhoneModal" class="modal-background-text d-flex justify-content-center">
			<div class="modal-space-text" @click="hideAgentPhoneModal()">

			</div>
			<div class="modal-content-text">
				<div class="modal-header-text color-white py-3">
					<h5 class="modal-title-text">輸入手機號碼</h5>
					<button type="button" class="btn-close me-3" aria-label="Close" @click="hideAgentPhoneModal()" style="font-size: 1.5rem;"></button>
				</div>
				<div class="modal-body-text font-size-20">
					<input type="text" class="" v-model="agentPhoneForm.phoneNumber" placeholder="請輸入代領人手機號碼" maxlength="10">
				</div>
                <div class="row mx-0 mt-3">
                    <div class="col-6 px-0 py-3 modal-footer-gray text-center font-size-20 fw-bold" @click="hideAgentPhoneModal()">
                        取消
                    </div>
                    <div class="col-6 px-0 py-3 modal-footer-blue color-white text-center font-size-20 fw-bold" @click="addAgentPhone()">
                        確定
                    </div>
				</div>
			</div>
		</div>
    </LayoutWeb>
</template>

<script setup>
    import { inject, ref, onMounted} from 'vue';
    import LayoutWeb from '@/components/LayoutWeb.vue';
    import { useRouter } from 'vue-router';
    import axios from 'axios';
import { getDevicePlatform } from '@/assets/js/common.js';

    const showErrorMessage = inject('showErrorMessage');
    const showSuccessMessage = inject('showInfoMessage');
    const router = useRouter();
    const shared = inject('shared');
    const token = inject('token');
    const isNetworkError = inject('isNetworkError');
    const isRun =ref(false);

    const userInfo = ref();
    const getInfo = async() => {
        userInfo.value = shared.userInfo;
    }

    const agentList = ref([]);
    // 初始化大小為 4 的陣列
    const filledAgentList = new Array(4).fill([]);

    //取得代領人資訊
    const getAgent = async() => {
        agentList.value = ref([]);
        try {
            const response = await axios.post('/api/public/member/user/agent/get', {
                "apiToken" : token 
            });

            if (response.data.UserAgent != null ) {
                // 將 response.data.UserAgent 的元素按照 sort 排序
                response.data.UserAgent.sort((a, b) => a.sort - b.sort);

                // 將 response.data.UserAgent 的元素填充進去
                response.data.UserAgent.forEach((agent) => {
                    filledAgentList[agent.sort - 1] = agent;
                });
            }
            agentList.value = filledAgentList;
            console.log("使用者的代領人", agentList.value);
        } catch (error){
            if (!isNetworkError(error)) {
                console.log('getAgent api error : ', error)
            }
        }
    }

    const deleteAgent = async(agentId) => {
        try {
            const response = await axios.post('/api/public/member/user/agent/delete', {
                "apiToken": token,
                "agentId": agentId,
                "status": 2,
                "isDeleted": true
            })
            if (response.data.success){
                //新增成功，進行推播
                showSuccessMessage(response.data.message, function(){
                    reload()
                });
            } else {
                //新增失敗，跳出錯誤訊息
                showErrorMessage(response.data.message, function(){
                    reload()
                });
            }
            checkDeleteModal.value = false;
        } catch (error) {
            if (!isNetworkError(error)) {
                console.log('getAgent api error : ', error)
            }
        }
    }

    //判斷物件是否為空
    const isObjectEmpty = (obj) => {
        //console.log("isObjectEmpty");
        // return Object.keys(obj).length === 0;
        if (obj == null || obj == undefined) {
            return true
        } else {
            return Object.keys(obj).length === 0;
        }
    };

    const maskCode = (value)=> {
        if (value === undefined || value == null) {
            return "";
        } else {
            let prefix = value.substring(0, 3);
            let profix = value.substring(value.length-3, value.length);
            let mask = '';
            for(let i = 0; i < value.length-6; i++){
                mask = mask + '*';
            }
            return prefix + mask + profix;
        }
    }

    //查詢 等待回覆的清單
    const waitList = ref([]);
    const getWaitList = async() => {
        try {
            const res = await axios.post('/api/public/member/user/agent/Query', {
                "apiToken": token,
                "isDelete": true,
                "status": 1
            });
            console.log("待回覆訊息", res.data);
            if ( res.data.UserAgent != null) {
                waitList.value = res.data.UserAgent;
            }
        } catch (error) {
            if (!isNetworkError(error)) {
                console.log('getAgent api error : ', error)
            }
        }
    }

    //查詢 已接受的清單
    const acceptList = ref([]);
    const getAcceptList = async() => {
        try {
            const res = await axios.post('/api/public/member/user/agent/Query', {
                "apiToken": token,
                "isDetele": false,
                "status": 2
            });
            console.log("已接受的清單", res.data);
            if ( res.data.UserAgent != null) {
                acceptList.value = res.data.UserAgent;
            }
        } catch (error) {
            if (!isNetworkError(error)) {
                console.log('getAgent api error : ', error);
            }
        }
    }

    //回覆代領人設定
    const agentReply = async(settingUser, isAccept) => {
        if(isRun.value){
            return;
        }
        isRun.value=true;
        try {
            const res = await axios.post('/api/public/member/user/agent/Reply', {
                "apiToken": token,
                'settingUserId': settingUser.settingUserId,
                "isAccept": isAccept
            });
            if (res.data.success){
                if (isAccept) {
                    pushAgnetToSettingUser(2, settingUser.settingUserId)
                    showSuccessMessage('已接受'+ settingUser.settingNickName + '的代領人設定', function(){
                        reload()
                    });
                }else {
                    pushAgnetToSettingUser(3, settingUser.settingUserId)
                    showSuccessMessage('已拒絕'+ settingUser.settingNickName + '的代領人設定', function(){
                        reload()
                    });
                }
                
            } else {
                console.log(res.data.message);
            }
            
        } catch (error) {
            if (!isNetworkError(error)) {
                console.log('agentReply api error : ', error)
            }
        }
        isRun.value=false;
    }

    //畫面重新整理
    const reload = () => {
        let routeUrl = router.resolve({
            name: 'userAgent'
        });
        window.open(routeUrl.href, '_self');
        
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
    };

    //刪除提示訊息
    const deleteId = ref();
    const checkDeleteModal = ref(false);

    const hideDeleteModal = () => {
        checkDeleteModal.value = false;
    }

    const openDeleteMoal = (id) => {
        checkDeleteModal.value = true;
        deleteId.value = id
    }

    //代領人推播 設定人 to 代領人 ，新增/刪除
    //在後台執行

    //代領人設定通知 代領人 to 設定人
    const pushAgnetToSettingUser = async(cls, settingUserId) => {
        const response = await axios.post('/api/public/member/agentResp', {
            "apiToken": token,
            "class": cls,
            "isPush": true,
            "isSms": true,
            "isEmail": true,
            "isRightNow": true,
            "scheduledDate": formattedDateTime(),
            "nickNameId": settingUserId
        })
        if (response.data.success) {
            console.log(response.data.message);
        } else {
            console.log(response.data.message);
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

    onMounted(async()=>{
        getInfo();
        await getAgent();
        getWaitList();
        getAcceptList();
    })

    const tempAddAgent = ref({
        apiToken : "",
        memberDataAuthorization : "",
        sort : 0
    });

    /**
     * 向設備發送掃描QR Code請求
     */
    // const requestDevScanQRCode = (sortValue) => {
    //     tempAddAgent.token = token;
    //     tempAddAgent.sort = sortValue;
    //     var checkDeviceResult = getDevicePlatform();
    //     if (checkDeviceResult == "android") {
    //         if (window.armyECApp != null) {
    //             window.armyECApp.reqDevScanQRCode();
    //         } else {
    //             showErrorMessage("此功能僅限手機或平板使用");
    //             clearTempAddAgentDate();
    //         }
    //     } else if (checkDeviceResult == "ios") {
    //         console.log("device is ios");
    //         if (window.webkit != null) {
    //             window.webkit.messageHandlers.reqDevScanQRCode.postMessage("userAgent.devScanQRCode");
    //         } else {
    //             showErrorMessage("此功能僅限手機或平板使用");
    //             clearTempAddAgentDate();
    //         }
    //     } else {
    //         showErrorMessage("此功能僅限手機或平板使用");
    //         clearTempAddAgentDate();
    //     }
    // }

    const clearTempAddAgentDate = () => {
        tempAddAgent.token = "";
        tempAddAgent.memberDataAuthorization = "";
        tempAddAgent.sort = 0;
    }

    /**
     * 收到設備掃描QR Code結果回應
     */
    window.responseDevScanResult = async (qrCodeValue) => {
        console.log("---------------- qrCodeValue:" + qrCodeValue);
        console.log("---------------- tempAddAgent.token:" + tempAddAgent.token);
        console.log("---------------- tempAddAgent.sort:" + tempAddAgent.sort);
        tempAddAgent.value.memberDataAuthorization = qrCodeValue;
        try {
            const response = await axios.post('/api/public/member/user/agent/add', tempAddAgent.value)
            if (response.data.success){
                //新增成功，進行推播
                showSuccessMessage(response.data.message, function(){
                    reload()
                });
            } else {
                //新增失敗，跳出錯誤訊息
                showErrorMessage(response.data.message, function(){
                    reload()
                });
            }
            clearTempAddAgentDate();
            getAgent();
        } catch (error) {
            if (!isNetworkError(error)) {
            console.log('getAgent api error : ', error)
            }
        }
    }

    const agentPhoneModal = ref(false);

    const hideAgentPhoneModal = () => {
        agentPhoneModal.value = false;
    }

    const openAgentPhoneModal = (sort) => {
        //console.log("openAgentPhoneModal");
        agentPhoneModal.value = true;
        agentPhoneForm.value.sort = sort;
    }

    const agentPhoneForm = ref({
        apiToken : "",
        phoneNumber : "",
        sort : 0
    });

    const addAgentPhone = async() => {
        agentPhoneForm.value.apiToken = token;

        await axios.post('/api/public/member/user/agent/addPhone', agentPhoneForm.value).then((response)=>{
            if (response.data.success) {
                //新增成功，進行推播
                showSuccessMessage(response.data.message, function(){
                    reload()
                });
            } else {
                //新增失敗，跳出錯誤訊息
                showErrorMessage(response.data.message);
            }
            clearTempAddAgentDate();
            getAgent();
        }).catch(function (error) {
            if (!isNetworkError(error)) {
                console.log('getAgent api error : ', error)
            }
        });
}
</script>

<style scoped>
.agent-container {
    background-color: white;
    width: auto;
    margin: 10px;
    border-radius: 8px;
    font-size: 16px;
}

.agent-row {
    padding-top: 10px;
    padding-bottom: 10px;
}

.agent-line {
    border-top: 1px #666 solid;
}

.agent-title {
    display: flex;
    align-items: center;
    font-size: 16px;
    font-weight: bold;
}

.agent-text {
    color: #666;
    font-weight: bold;
    font-size: 14px;
}

.agent-btn,
.cancel-btn {
    --bs-btn-padding-x: 0;
    --bs-btn-padding-y: 0;
    --bs-border-radius: 0;

    font-size: 18px;
    font-weight: 600;
}

.cancel-text {
    background: #64BC64;
    color: var(--bs-white);
}

.accept-text {
    background: #E6E6E6;
    color: var(--bs-black);
}

.modal-background-text {
	position:absolute;
	top: 0;
	left: 0;
	right: 0;
	bottom: 0;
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
.modal-content-text {
	background-color: #ffffff;
    position: absolute;
	z-index: 3000;
    width: 90%;
	border-radius: 10px;
	margin-top: 30%;
    top: 0;
    left: auto;
    right: auto;
}
.modal-header-text {
	display: flex;
    align-items: flex-start;
    justify-content: space-between;
    padding-left: 1rem;
    border-top-left-radius: calc(0.3rem - 1px);
    border-top-right-radius: calc(0.3rem - 1px);
    background-color: #2B897B;
    color: #FFF;
}
.modal-body-text {
	position: relative;
    -webkit-box-flex: 1;
    -ms-flex: 1 1 auto;
    flex: 1 1 auto;
    padding: 1rem;
	text-align: center;
}
.modal-body-text p {
	margin-top: 0;
    margin-bottom: 1rem;
}
.modal-title-text {
    margin-bottom: 0;
    line-height: 1.5;
}
.modal-footer-gray {
    background-color: #c3c3c3;
}

.modal-footer-blue {
    background-color: #2B897B;
}
</style>