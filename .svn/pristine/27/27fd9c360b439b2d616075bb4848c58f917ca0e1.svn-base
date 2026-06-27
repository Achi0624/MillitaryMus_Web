<template>
    <LayoutWeb :active="4" pageTitle="眷屬名單" :showGoBack="true" :goBackRoute="{ name: 'sysUser' }">
        <div class="container agent-container">
            <div class="row mx-0 agent-row" >
                <div class="row col-12 mx-0 px-0 justify-content-center">
                    <div class="col-6 px-1" >
                        <button class="w-100 btn btn-primary agent-btn" @click="openAddModal(1)">新增眷屬</button>
                    </div>
                </div>
            </div>
        </div>
        <div v-for="(item, key) in familyList" :key="key" class="container agent-container">
            <div class="row mx-0 agent-row" >
                <div class="col-9 px-0" >
                    <b>眷屬</b>
                </div>
                <div v-if="item.familyUser.registrationTime == null" class="col-3 px-1 text-end">
                    <button class="w-100 btn btn-primary agent-btn me-2" @click="openEditModal(1, item)">編輯</button>
                </div>
            </div>
            <div class="row mx-0 agent-row" >
                <div class="col-4 px-0" >
                    <b>眷屬關係</b>
                </div>
                <div class="col-8 px-0 text-end" >
                    {{ item.relationship }}
                </div>
                <div class="col-4 px-0" >
                    <b>姓名</b>
                </div>
                <div class="col-8 px-0 text-end" >
                    {{ item.name }}
                </div>
                <div class="col-4 px-0" >
                    <b>手機號碼</b>
                </div>
                <div class="col-8 px-0 text-end" >
                    {{ maskCode(item.phone) }}
                </div>
                <div class="col-4 px-0" >
                    <b>電子信箱</b>
                </div>
                <div class="col-8 px-0 text-end" >
                    {{ item.email }}
                </div>
            </div>
            <div class="row mx-0 agent-row family-top-line justify-content-center" >
                <div v-if="item.familyUser.registrationTime == null" class="row col-12 px-1 justify-content-evenly">
                    <div class="col-6 px-2">
                        <button class="w-100 btn btn-primary agent-btn" @click="resendSms(item)">重新發送簡訊</button>
                    </div>
                    <div class="col-6 px-2">
                        <button class="w-100 btn btn-primary agent-btn" @click="resendEmail(item)">重新發送電子郵件</button>
                    </div>
                </div>
                <div v-if="item.familyUser.registrationTime != null" class="row col-12 px-1 justify-content-center">
                    <button class="w-50 btn btn-secondary complete-btn">已完成註冊</button>
                </div>
            </div>
        </div>

        <!--add family modal-->
        <div v-if="checkAddModal" class="modal-background-text d-flex justify-content-center">
			<div class="modal-space-text" @click="hideAddModal()">

			</div>
			<div class="modal-content-text">
				<div class="modal-header-text color-white py-3">
					<h5 class="modal-title-text">新增眷屬</h5>
					<button type="button" class="btn-close me-3" aria-label="Close" @click="hideAddModal()" style="font-size: 1.5rem;"></button>
				</div>
				<div class="modal-body-text font-size-20">
                    <div class="row align-items-center">
						<div class="col-4 ps-3 pe-0 text-start"><b>眷屬關係</b></div>
						<div class="col-8 px-0 form-inline">
							<input type="text" class="form-control" v-model="relationship" placeholder="請輸入眷屬關係" maxlength="10">
						</div>
					</div>
                    <div class="row align-items-center pt-2">
						<div class="col-4 ps-3 pe-0 text-start"><b>姓名</b></div>
						<div class="col-8 px-0 form-inline">
							<input type="text" class="form-control" v-model="name" placeholder="請輸入眷屬姓名" maxlength="20">
						</div>
					</div>
                    <div class="row align-items-center pt-2">
						<div class="col-4 ps-3 pe-0 text-start"><b>手機號碼</b></div>
						<div class="col-8 px-0 form-inline">
							<input type="text" class="form-control" v-model="phoneNumber" placeholder="請輸入眷屬的手機號碼" maxlength="10">
						</div>
					</div>
                    <div class="row align-items-center pt-2">
						<div class="col-4 ps-3 pe-0 text-start"><b>電子信箱</b></div>
						<div class="col-8 px-0 form-inline">
							<input type="text" class="form-control" v-model="email" placeholder="請輸入電子信箱" maxlength="100">
						</div>
					</div>
					
				</div>
                <div class="row mx-0 mt-3">
                    <div class="col-6 px-0 py-3 modal-footer-gray text-center font-size-20 fw-bold" @click="hideAddModal()">
                        取消
                    </div>
                    <div class="col-6 px-0 py-3 modal-footer-blue color-white text-center font-size-20 fw-bold" @click="addFamily(sort)">
                        新增
                    </div>
				</div>
			</div>
		</div>

        <!--edit family modal-->
        <div v-if="checkEditModal" class="modal-background-text d-flex justify-content-center">
			<div class="modal-space-text" @click="hideEditModal()">

			</div>
			<div class="modal-content-text">
				<div class="modal-header-text color-white py-3">
					<h5 class="modal-title-text">編輯眷屬</h5>
					<button type="button" class="btn-close me-3" aria-label="Close" @click="hideEditModal()" style="font-size: 1.5rem;"></button>
				</div>
				<div class="modal-body-text font-size-20">
                    <div class="row align-items-center">
						<div class="col-4 ps-3 pe-0 text-start"><b>眷屬關係</b></div>
						<div class="col-8 px-0 form-inline">
							<input type="text" class="form-control" v-model="relationship" placeholder="請輸入眷屬關係" maxlength="10">
						</div>
					</div>
                    <div class="row align-items-center pt-2">
						<div class="col-4 ps-3 pe-0 text-start"><b>姓名</b></div>
						<div class="col-8 px-0 form-inline">
							<input type="text" class="form-control" v-model="name" placeholder="請輸入眷屬姓名" maxlength="20">
						</div>
					</div>
                    <div class="row align-items-center pt-2">
						<div class="col-4 ps-3 pe-0 text-start"><b>手機號碼</b></div>
						<div class="col-8 px-0 form-inline">
							<input type="text" class="form-control" v-model="phoneNumber" placeholder="請輸入眷屬的手機號碼" maxlength="10">
						</div>
					</div>
                    <div class="row align-items-center pt-2">
						<div class="col-4 ps-3 pe-0 text-start"><b>電子信箱</b></div>
						<div class="col-8 px-0 form-inline">
							<input type="text" class="form-control" v-model="email" placeholder="請輸入電子信箱" maxlength="100">
						</div>
					</div>
					
				</div>
                <div class="row mx-0 mt-3">
                    <div class="col-6 px-0 py-3 modal-footer-gray text-center font-size-20 fw-bold" @click="hideEditModal()">
                        取消
                    </div>
                    <div class="col-6 px-0 py-3 modal-footer-blue color-white text-center font-size-20 fw-bold" @click="editFamily(sort)">
                        儲存
                    </div>
				</div>
			</div>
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
					請確認是否要刪除該眷屬資料
				</div>
                <div class="row mx-0 mt-3">
                    <div class="col-6 px-0 py-3 modal-footer-gray text-center font-size-20 fw-bold" @click="hideDeleteModal()">
                        取消
                    </div>
                    <div class="col-6 px-0 py-3 modal-footer-blue color-white text-center font-size-20 fw-bold" @click="deleteFamily(deleteId)">
                        確定
                    </div>
				</div>
			</div>
		</div>

        <!--release modal-->
        <div v-if="checkReleaseModal" class="modal-background-text d-flex justify-content-center">
			<div class="modal-space-text" @click="hideReleaseModal()">

			</div>
			<div class="modal-content-text">
				<div class="modal-header-text color-white py-3">
					<h5 class="modal-title-text">訊息</h5>
					<button type="button" class="btn-close me-3" aria-label="Close" @click="hideReleaseModal()" style="font-size: 1.5rem;"></button>
				</div>
				<div class="modal-body-text font-size-20">
					請確認是否要解除眷屬？(解除不會影響已註冊的眷屬帳號)
				</div>
                <div class="row mx-0 mt-3">
                    <div class="col-6 px-0 py-3 modal-footer-gray text-center font-size-20 fw-bold" @click="hideReleaseModal()">
                        取消
                    </div>
                    <div class="col-6 px-0 py-3 modal-footer-blue color-white text-center font-size-20 fw-bold" @click="releaseFamily(releaseId)">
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
    const token = inject('token');
    const isNetworkError = inject('isNetworkError');
    const isRun =ref(false);

    const familyList = ref([]);
    //刪除提示訊息
    // const deleteId = ref();
    // const checkDeleteModal = ref(false);

    // const hideDeleteModal = () => {
    //     checkDeleteModal.value = false;
    // }

    // const openDeleteModal = (familyUserId) => {
    //     checkDeleteModal.value = true;
    //     deleteId.value = familyUserId
    // }

    //解除
    // const releaseId = ref();
    // const checkReleaseModal = ref(false);

    // const hideReleaseModal = () => {
    //     checkReleaseModal.value = false;
    // }

    // const openReleaseModal = (familyUserId) => {
    //     checkReleaseModal.value = true;
    //     releaseId.value = familyUserId
    // }
    
    //新增
    const sort = ref();
    const relationship = ref("");
    const name = ref("");
    const phoneNumber = ref("");
    const email = ref("");
    const checkAddModal = ref(false);

    const hideAddModal = () => {
        checkAddModal.value = false;
    }

    const openAddModal = (s) => {
        checkAddModal.value = true;
        relationship.value = "";
        phoneNumber.value = "";
        name.value = "";
        email.value = "";
        sort.value = s;
    }

    //編輯
    const checkEditModal = ref(false);

    const hideEditModal = () => {
        checkEditModal.value = false;
    }

    const openEditModal = (s, family) => {
        checkEditModal.value = true;
        editId.value = family.id;
        familyUserId.value = family.familyUserId;
        phoneNumber.value = family.phone;
        relationship.value = family.relationship;
        name.value = family.name;
        email.value = family.email;
        sort.value = s;
    }

    //取得代領人資訊
    const getFamily = async() => {
        try {
            const response = await axios.post('/api/public/member/user/family/get', {
                "apiToken" : token 
            });
            if (response.data.success){
                familyList.value = response.data.familyList;
                
                console.log(response.data);
                
            } else {
                showErrorMessage(response.data.message);
            }
        } catch (error){
            if (!isNetworkError(error)) {
                console.log('getFamily api error : ', error)
            }
        }
    }

    // const deleteFamily = async() => {
    //     if(isRun.value){
    //         return;
    //     }
    //     isRun.value=true;
    //     try {
    //         const response = await axios.post('/api/public/member/user/family/delete', {
    //             "apiToken": token,
    //             "familyUserId": deleteId.value
    //         })
    //         if (response.data.success){
    //             //新增成功，進行推播
    //             showSuccessMessage(response.data.message, function(){
    //                 reload()
    //             });
    //         } else {
    //             //新增失敗，跳出錯誤訊息
    //             showErrorMessage(response.data.message, function(){
    //                 reload()
    //             });
    //         }
    //         checkDeleteModal.value = false;
    //     } catch (error) {
    //         if (!isNetworkError(error)) {
    //             console.log('deleteFamily api error : ', error)
    //         }
    //     }
    //     isRun.value=false;
    // }

    // const releaseFamily = async() => {
    //     if(isRun.value){
    //         return;
    //     }
    //     isRun.value=true;
    //     try {
    //         const response = await axios.post('/api/public/member/user/family/release', {
    //             "apiToken": token,
    //             "familyUserId": releaseId.value
    //         })
    //         if (response.data.success){
    //             //新增成功，進行推播
    //             showSuccessMessage(response.data.message, function(){
    //                 reload()
    //             });
    //         } else {
    //             //新增失敗，跳出錯誤訊息
    //             showErrorMessage(response.data.message, function(){
    //                 reload()
    //             });
    //         }
    //         checkDeleteModal.value = false;
    //     } catch (error) {
    //         if (!isNetworkError(error)) {
    //             console.log('releaseFamily api error : ', error)
    //         }
    //     }
    //     isRun.value=false;
    // }

    const addFamily = async(sort) => {
        if(isRun.value){
            return;
        }
        isRun.value=true;

        if(phoneNumber.value == null || phoneNumber.value == ""){
            phoneNumber.value = "";
        } else {
            var mobileReg = /^09[0-8]{1}[0-9]{1}[0-9]{1}\d{5}$/;
            if(!mobileReg.test(phoneNumber.value)){
                showErrorMessage("手機號碼格式錯誤");
                isRun.value=false;
                return;
            }
        }

        if(email.value == null || email.value == ""){
            email.value = "";
        } else {
            const emailRegex = /^([a-zA-Z\d._%-]+@[a-zA-Z\d.-]+\.[a-zA-Z]{2,6})*$/;
            if(!emailRegex.test(email.value)){
                showErrorMessage("電子信箱格式錯誤");
                isRun.value=false;
                return;
            }
        }
        
        try {
            const response = await axios.post('/api/public/member/user/family/create', {
                "apiToken": token,
                "phoneNumber": phoneNumber.value,
                "name": name.value,
                "relationship": relationship.value,
                "email": email.value,
                "sort": sort
            })
            if (response.data.success){
                //新增成功，進行推播
                checkAddModal.value = false;
                showSuccessMessage(response.data.message, function(){
                    reload()
                });
            } else {
                //新增失敗，跳出錯誤訊息
                checkAddModal.value = false;
                showErrorMessage(response.data.message, function(){
                    reload()
                });
            }
        } catch (error) {
            checkAddModal.value = false;
            if (!isNetworkError(error)) {
                console.log('addFamily api error : ', error)
            }
        }
        isRun.value=false;
    }
    
    const editId = ref(0);
    const familyUserId = ref(0);
    const editFamily = async(sort) => {
        if(isRun.value){
            return;
        }
        isRun.value=true;
        
        if(phoneNumber.value == null || phoneNumber.value == ""){
            phoneNumber.value = "";
        } else {
            var mobileReg = /^09[0-8]{1}[0-9]{1}[0-9]{1}\d{5}$/;
            if(!mobileReg.test(phoneNumber.value)){
                showErrorMessage("手機號碼格式錯誤");
                isRun.value=false;
                return;
            }
        }

        if(email.value == null || email.value == ""){
            email.value = "";
        } else {
            const emailRegex = /^([a-zA-Z\d._%-]+@[a-zA-Z\d.-]+\.[a-zA-Z]{2,6})*$/;
            if(!emailRegex.test(email.value)){
                showErrorMessage("電子信箱格式錯誤");
                isRun.value=false;
                return;
            }
        }

        try {
            const response = await axios.post('/api/public/member/user/family/edit', {
                "apiToken": token,
                "id": editId.value,
                "familyUserId": familyUserId.value,
                "phoneNumber": phoneNumber.value,
                "name": name.value,
                "relationship": relationship.value,
                "email": email.value,
                "sort": sort
            })
            if (response.data.success){
                //新增成功，進行推播
                checkEditModal.value = false;
                showSuccessMessage(response.data.message, function(){
                    reload()
                });
            } else {
                //新增失敗，跳出錯誤訊息
                showErrorMessage(response.data.message);
            }
        } catch (error) {
            checkEditModal.value = false;
            if (!isNetworkError(error)) {
                console.log('editFamily api error : ', error)
            }
        }
        isRun.value=false;
    }

    const resendEmail = async(family) => {
        if(isRun.value){
            return;
        }
        isRun.value=true;
        
        try {
            const response = await axios.post('/api/public/member/user/family/resendEmail', {
                "apiToken": token,
                "id": family.id,
                "familyUserId": family.familyUserId
            })
            if (response.data.success){
                showSuccessMessage(response.data.message);
            } else {
                showErrorMessage(response.data.message);
            }
        } catch (error) {
            checkAddModal.value = false;
            if (!isNetworkError(error)) {
                console.log('resendEmail api error : ', error)
            }
        }
        isRun.value=false;
    }

    const resendSms = async(family) => {
        if(isRun.value){
            return;
        }
        isRun.value=true;
        
        try {
            const response = await axios.post('/api/public/member/user/family/resendSms', {
                "apiToken": token,
                "id": family.id,
                "familyUserId": family.familyUserId
            })
            if (response.data.success){
                showSuccessMessage(response.data.message);
            } else {
                showErrorMessage(response.data.message);
            }
        } catch (error) {
            checkAddModal.value = false;
            if (!isNetworkError(error)) {
                console.log('resendSms api error : ', error)
            }
        }
        isRun.value=false;
    }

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

    //畫面重新整理
    const reload = () => {
        let routeUrl = router.resolve({
            name: 'userFamily'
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

    onMounted(async()=>{
        await getFamily();
    });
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

.agent-btn,
.complete-btn {
    --bs-btn-padding-x: 0;
    --bs-btn-padding-y: 0;
    --bs-border-radius: 0;

    font-size: 18px;
    font-weight: 600;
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

.family-top-line {
    border-top: 1px #666 solid;
}
</style>