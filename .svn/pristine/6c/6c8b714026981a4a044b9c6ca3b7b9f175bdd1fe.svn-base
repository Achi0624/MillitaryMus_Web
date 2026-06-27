<template>
	<LayoutWeb :active="4" :pageTitle="`${3 !== userInfo.memberTypeCode ? '' : '軍眷'}會員資料`" :showGoBack="true" :goBackRoute="{ name: 'sysUser' }">
        <div class="container py-3 bg-white" style="width: 100%;">
            <div class="row mx-0">
                <div class="fs-4 fw-bold">
                    會員身分
                    <img src="@/assets/img/icon/eye-fill.svg" class="icon-eye" alt="" v-if="isView" @click="changeIsView">
                    <img src="@/assets/img/icon/eye-slash-fill.svg" class="icon-eye" alt="" v-else @click="changeIsView">
                </div>
                <hr>
                <div v-if="userInfo.memberTypeCode === 3" class="row col-12 mt-3 mx-0">
                    <div class="row mx-0 col-12 pe-0">
                            <div class="col-12 px-0 font font-bold font-size-16">姓名</div>
                            <div class="col-9 px-0 font-size-14"><span>–</span><span class="ms-3">{{userInfo.userName}}</span></div>                       
                    </div>
                </div>
                <div v-else class="row col-12 mt-3 mx-0">
                    <div class="row mx-0 col-12 pe-0">
                            <div class="col-12 px-0 font font-bold font-size-16">國軍個人代碼</div>
                            <div class="col-9 px-0 font-size-14"><span>–</span><span class="ms-3">{{ isView ? userInfo.militaryNumber : maskCode(userInfo.militaryNumber) }}</span></div>                       
                    </div>
                </div>
                <div v-if="userInfo.memberTypeCode === 3" class="row col-12 mt-3 mx-0">
                    <div class="row mx-0 col-12 pe-0">
                            <div class="col-12 px-0 font font-bold font-size-16">身分證字號</div>
                            <div class="col-9 px-0 font-size-14"><span>–</span><span class="ms-3">{{ isView ? userInfo.idNumber : maskCode(userInfo.idNumber) }}</span></div>                       
                    </div>
                </div>
                <div class="row col-12 mt-3 mx-0">
                    <div class="row mx-0 col-12 pe-0">
                        <div class="col-12 px-0 font font-bold font-size-16">生日</div>
                        <div class="col-12 px-0 font-size-14"><span>–</span><span class="ms-3">{{userInfo.birthday}}</span></div>
                    </div>
                </div>
                <div class="fs-4 fw-bold mt-3">基本資料</div>
                <hr>
                <!-- <div class="row col-12 mt-3 mx-0">
                    <div class="row mx-0 col-12 pe-0">
                        <div class="col-12 px-0 font font-bold font-size-16">市話</div>
                        <div class="col-9 px-0 font-size-14"><span>–</span><span class="ms-3">{{maskCode(userInfo.telephone)}}</span></div>
                        <div class="col-3 px-0">
                            <button v-if="!isChangetelephone" class="btn btn-white py-0 px-0" @click="telephoneEdit">編輯</button>
                            <button v-if="isChangetelephone" class="btn btn-white py-0 px-0" @click="telephoneEditCancel">取消</button>
                        </div>
                        <div v-if="isChangetelephone" class="col-9 py-2" >
                            <input type="text" class="" style="width: 100%;" v-model="telephoneNumber" placeholder="請輸入 telephone" maxlength="50">
                        </div>
                        <div v-if="isChangetelephone" class="col-3 px-0 py-2">
                            <button class="btn btn-white py-0 px-0" @click="changetelephone">確認</button>
                        </div>
                    </div>
                </div> -->
                <div v-if="userInfo.memberTypeCode !== 3" class="row col-12 mx-0">
                    <div class="row mx-0 col-12 pe-0">
                        <div class="col-12 px-0 font font-bold font-size-16">暱稱</div>
                        <!-- <div class="col-9 px-0 font-size-14"><span>–</span><span class="ms-3">{{ userInfo.nickName ? userInfo.nickName : userInfo.userName }}</span></div> -->
                        <!-- <div class="col-3 px-0">
                            <button v-if="!isChangenickName" class="btn btn-white py-0 px-0" @click="nickNameEdit">編輯</button>
                            <button v-if="isChangenickName" class="btn btn-white py-0 px-0" @click="nickNameEditCancel">取消</button>
                        </div> -->
                        <div class="col-12 px-0" >
                            <input type="text" class="bg-light" style="width: 100%;" v-model="userInfo.nickName" maxlength="50" @input="handleInput">
                        </div>
                        <!-- <div v-if="isChangenickName" class="col-3 px-0 py-2">
                            <button class="btn btn-white py-0 px-0" @click="changenickName">確認</button>
                        </div> -->
                    </div>
                </div>
                <div v-else class="row col-12 mt-3 mx-0">
                    <div class="row mx-0 col-12 pe-0">
                        <div class="col-12 px-0 font font-bold font-size-16">地址</div>
                        <div class="col-5 px-0" >
                            <select class="form-select cart-select" aria-label="請選擇縣市" v-model="addressCityId" style="width: 100%;" @input="handleInput">
                                <option v-for="(item, index) in cityList" :value="item.id" :key="index">{{ item.value }}</option>
                            </select>
                        </div>
                        <div class="col-5 px-0">
                            <select class="form-select cart-select" aria-label="請選擇鄉鎮市區" v-model="addressAreaId" style="width: 100%;" @input="handleInput">
                                <option v-for="(item, index) in districtMap[addressCityId]" :value="item.id" :key="index">{{ item.value }}</option>
                            </select>
                        </div>
                        <div class="col-12 px-0 mt-3">
                            <input type="text" class="bg-light" v-model="addressDetail"  maxlength="50" @input="handleInput"  style="width: 100%;">
                        </div>
                    </div>
                </div>
                <div class="row col-12 mt-3 mx-0">
                    <div class="row mx-0 col-12 pe-0">
                        <div class="col-12 px-0 font font-bold font-size-16">手機載具</div>
                        <!-- <div class="col-9 px-0 font-size-14"><span>–</span><span class="ms-3">{{maskCode(userInfo.commonMobileCarrier)}}</span></div> -->
                        <!-- <div class="col-3 px-0">
                            <button v-if="!isChangeMobileCarrier" class="btn btn-white py-0 px-0" @click="mobileCarrierEdit">編輯</button>
                            <button v-if="isChangeMobileCarrier" class="btn btn-white py-0 px-0" @click="mobileCarrierEditCancel">取消</button>
                        </div> -->
                        <div class="col-12 px-0" >
                            <input type="text" class="bg-light" style="width: 100%;" v-model="userInfo.commonMobileCarrier"  maxlength="50" @input="handleInput">
                        </div>
                        <!-- <div v-if="isChangeMobileCarrier" class="col-3 px-0 py-2">
                            <button class="btn btn-white py-0 px-0" @click="changeMobileCarrier">確認</button>
                        </div> -->
                    </div>
                </div>
                <div class="row col-12 mt-3 mx-0">
                    <div class="row mx-0 col-12 pe-0">
                        <button class="btn btn-primary fs-5" @click="changeSave" :disabled="isSaveDisabled">確認變更</button>
                    </div>
                </div>
            </div>
        </div>
        <div class="container bg-white mt-2 py-2">
            <div class="row mx-0 col-12 pe-0">
                <div class="col-8 px-0 fs-4 fw-bold">手機號碼</div>
                <div class="col-4 ps-2" v-if="userInfo.phoneNumber">
                    <img src="@/assets/img/navy/CheckCircle.png" style="width: 1.5rem;padding-bottom: 4px;">
                    <span>已認證</span>
                </div>
                <hr>
                <div class="col-8 px-0 font-size-14">
                    <span>{{ userInfo.phoneNumber !== null ? isView ? userInfo.phoneNumber : maskCode(userInfo.phoneNumber) : '尚未設定手機號碼' }}</span>
                </div>
                <div class="col-4 px-0">
                    <router-link :to="{ name: 'changePhoneNumber' }">
                        <button v-if="!isChangePhone" class="btn btn-primary py-0 px-0 col-12">編輯</button>
                    </router-link>
                    <!-- <button v-if="isChangePhone" class="btn btn-white py-0 px-0" @click="phoneEditCancel">取消</button> -->
                </div>
                <!-- <div v-if="isChangePhone" class="col-8 py-2">
                    <input type="text" class="" style="width: 100%;" v-model="phoneNumber" placeholder="請輸入您的手機號碼" maxlength="20">
                </div>
                <div v-if="isChangePhone" class="col-4 px-0 py-2">
                    <button class="btn btn-white py-0 px-0" type="button" :class="{ 'btn-disabled': shouldDisableButtonBySendVC }" :disabled="shouldDisableButtonBySendVC" @click="sendResetAuthCode()">
                        {{sendOrResend}}
                        <div v-if="shouldDisableButtonBySendVC">{{ formattedTimeBySendVC }}</div>
                    </button>
                </div>
                <div v-if="isChangePhone" class="col-8 py-2">
                    <input type="text" class="" style="width: 100%;" v-model="SMSVerificationCode" placeholder="請輸入簡訊驗證碼" maxlength="6">
                </div>
                <div v-if="isChangePhone" class="col-4 px-0 py-2">
                    <button class="btn btn-white py-0 px-0" @click="verify()">確認驗證碼</button>
                </div> -->
            </div>
        </div>
        <div class="container bg-white mt-2 py-2">
            <div class="row mx-0 col-12 pe-0">
                <div class="col-8 px-0 fs-4 fw-bold">電子信箱</div>
                <div class="col-4 ps-2" v-if="userInfo.email">
                    <img src="@/assets/img/navy/CheckCircle.png" style="width: 1.5rem;padding-bottom: 4px;">
                    <span>已認證</span>
                </div>
                <hr>
                <div class="col-8 px-0 font-size-14">
                    <span>{{ userInfo.email !== null ? isView ? userInfo.email : maskCode(userInfo.email) : '尚未設定電子信箱' }}</span>
                </div>
                <div class="col-4 px-0">
                    <router-link :to="{name:'changeEmail'}">
                        <button v-if="!isChangeMail" class="btn btn-primary py-0 px-0 col-12">編輯</button>
                    </router-link>
                    <!-- <button v-if="isChangeMail" class="btn btn-white py-0 px-0" @click="mailEditCancel">取消</button> -->
                </div>
                <!-- <div v-if="isChangeMail" class="col-9 py-2">
                    <input type="text" class="" style="width: 100%;" v-model="handleMail" placeholder="請輸入電子信箱" maxlength="50">
                </div>
                <div v-if="isChangeMail" class="col-3 px-0 py-2">
                    <button class="btn btn-white py-0 px-0" @click="changeMail">確認</button>
                </div> -->
            </div>
        </div>
        <div class="container bg-white mt-2 py-2">
            <!-- <div class="page mt-3">
                <div class="page-title">
                    常用收件地址
                    
                </div>
            </div> -->
            <div class="row mx-0">
                <div class="col-8 address-title px-0">
                    常用收件地址
                </div>
                <div class="col-2 px-0">
                    <button class="btn btn-primary" @click="openEditModal(1, null)">新增</button>
                </div>
            </div>
        </div>
        
        <div class="container bg-white mt-2 py-2" v-for="(value, key) in addressList" :key="key">
            <div class="row mx-0">
                <div class="col-8 address-title px-0">
                    常用收件地址 {{ key + 1}} <span v-if="value.isDefaultShippingAddress">(預設)</span>
                </div>
                <div v-if="!isObjectEmpty(value)" class="col-2 px-0">
                    <button class="btn btn-primary" @click="openEditModal(2, value)">編輯</button>
                </div>
                <div v-if="!isObjectEmpty(value)" class="col-2 px-0">
                    <button class="btn btn-danger" @click="openDeleteModal(value.userAddressId)">刪除</button>
                </div>
            </div>
            
            <div class="row mx-0" v-if="!isObjectEmpty(value)">
                <div class="col-4 font-size-16">收件人姓名:</div>
                <div class="col-8 font-size-14">{{ value.contactName }}</div>

                <div class="col-4 font-size-16">收件人手機:</div>
                <div class="col-8 font-size-14">{{ maskCode(value.phone) }}</div>

                <!-- <div class="col-4">收件人電話:</div>
                <div class="col-8">{{ maskCode(value.phone) }}</div> -->

                <div class="col-4 font-size-16">收件人地址:</div>
                <div class="col-8 font-size-14" >{{ value.city + value.area + value.addressLine1 }}</div>
            </div>
        </div>

        <div class="container bg-white pt-1 mt-3 mb-3"> 
			<div class="row mt-3 mx-0">
				<div class="col-12 px-0 pb-2 font-size-16" style="font-weight: bold; border-bottom: 2px #dee2e6 solid;">
					快速登入
				</div>
				<div class="row justify-content-center px-0">
					<div class="col-8 px-0 pt-3 pb-3 font font-bold font-size-16 font-vertical-center"  >
						生物識別(臉部/指紋識別)
					</div>
					<div class="col-3 px-0 pt-3 pb-3">
						<button type="button" v-if="!checkDeviceIsRegistied" class="w-100 btn btn-primary font font-bold font-size-18" @click="requestDevHasBiometric">設定</button>
						<button type="button" v-if="checkDeviceIsRegistied" class="w-100 btn btn-gary font font-bold font-size-18" @click="requestDevUnregister">停用</button>
					</div>
					<div class="col-8 px-0 pt-3 pb-3 font font-bold font-size-16 font-vertical-center">
						圖形認證
					</div>
					<div class="col-3 px-0 pt-3 pb-3">
						<button type="button" v-if="!checkDeviceKeySecyRegistied" class="w-100 btn btn-primary font font-bold font-size-18" @click="requestDevHasKeySecy">設定</button>
						<button type="button" v-if="checkDeviceKeySecyRegistied" class="w-100 btn btn-gary font font-bold font-size-18" @click="requestDevKeySecyUnregister">停用</button>
					</div>
				</div>
			</div>
		</div>

        <div class="container bg-white">
            <div class="row mt-3 mb-3 mx-0 py-3 text-center">
                <router-link :to="{name:'passwordEdit'}">
                    <button class="btn btn-primary font font-bold font-size-18">密碼變更</button>
                </router-link>
            </div>
        </div>

        <div class="container bg-white">
            <div class="row mt-3 mb-3 mx-0 py-3 text-center d-flex align-items-center justify-content-center">
                <button class="col-4 px-0 btn btn-danger font font-bold font-size-18" @click="membershipModelOpen()">刪除帳號</button>
            </div>
        </div>

        <!-- 常用收件地址刪除 easy modal -->
		<div v-if="checkDeleteModal" class="d-flex justify-content-center">
			<div class="modal-space-delete" @click="hideDeleteModal()">

			</div>
			<div class="modal-content-delete">
				<div class="modal-header-delete color-white py-3">
					<h5 class="modal-title-delete">訊息</h5>
					<button type="button" class="btn-close me-3" aria-label="Close" @click="hideDeleteModal()" style="font-size: 1.5rem;"></button>
				</div>
				<div class="modal-body-delete font-size-20"> 確定要刪除常用收件地址嗎？</div>
				<div class="row mx-0 mt-3">
					<div class="col-6 px-0 py-3 modal-footer-gray text-center font font-bold font-size-20 " @click="hideDeleteModal()">
                        否
                    </div>
                    <div class="col-6 px-0 py-3 modal-footer-blue color-white text-center font font-bold font-size-20 " @click="deleteAddress()">
                        是
                    </div>
				</div>
			</div>
		</div>

        <!-- 常用收件地址新增or編輯 easy modal -->
		<div v-if="isEditOpen" class="d-flex justify-content-center">
			<div class="modal-space-delete" @click="hideEditModal()">

			</div>
			<div class="modal-content-delete">
				<div class="modal-header-delete color-white py-3">
					<h5 class="modal-title-delete">訊息</h5>
					<button type="button" class="btn-close me-3" aria-label="Close" @click="hideEditModal()" style="font-size: 1.5rem;"></button>
				</div>
				<div class="modal-body-delete font-size-18 row mx-0"> 
                    <div class="col-4 px-0">收件人姓名:</div>
                    <div class="col-8">
                        <input type="text" v-model="editName" style="width: 100%;">
                    </div>

                    <div class="col-4 px-0">收件人手機:</div>
                    <div class="col-8">
                        <input type="text" v-model="editPhone" style="width: 100%;">
                    </div>

                    <!-- <div class="col-4">收件人電話:</div>
                    <div class="col-8">
                        <input type="text" v-model="editName">
                    </div> -->

                    <div class="col-4 px-0">收件人地址:</div>
                    <div class="col-4 px-0">
                        <select class="form-select cart-select" aria-label="請選擇縣市" v-model="editCityId" style="width: 100%;">
                            <option v-for="(item, index) in cityList" :value="item.id" :key="index">{{ item.value }}</option>
                        </select>
                    </div>
                    <div class="col-4 px-0">
                        <select class="form-select cart-select" aria-label="請選擇鄉鎮市區" v-model="editAreaId" style="width: 100%;">
                            <option v-for="(item, index) in districtMap[editCityId]" :value="item.id" :key="index">{{ item.value }}</option>
                        </select>
                    </div>
                    <div class="col-12 px-0">
                        <input type="text" id="recipient-address" class="form-control form-control-checkout" aria-label="請輸入地址" v-model="editAddress"> 
                    </div>
                    <div v-if="editUserAddressId" class="col-12 px-0" style="text-align: left">
                        <input type="checkbox" id="flexCheckDefault" value="true" v-model="editIsDefault">
                        <label for="flexCheckDefault">
                            是否設成預設收件地址
                        </label> 
                    </div>
                </div>
				<div class="row mx-0 mt-3">
					<div class="col-6 px-0 py-3 modal-footer-gray text-center font font-bold font-size-20 " @click="hideEditModal()">
                        否
                    </div>
                    <div class="col-6 px-0 py-3 modal-footer-blue color-white text-center font font-bold font-size-20 " @click="editAddAddress()">
                        是
                    </div>
				</div>
			</div>
		</div>

        <!--membership terms service modal-->
        <div v-if="membershipModel" class="d-flex justify-content-center">
            <div class="modal-space-text">

            </div>
            <div class="terms-service-text">
                <div class="modal-body-text">
                    <div class="modal-header-deepblue row mx-0 px-0 mb-3 d-flex align-items-end justify-content-end">
                        <div class="col-10 ps-0 pe-3 terms-service-title justify-content-center font font-bold font-size-24">
                            會員服務條款
                        </div>
                        <div class="col-1 ps-0 pe-3 terms-service-title text-right font font-bold font-size-24">
                            <button type="button" class="modal-hide-text btn-close" aria-label="Close" @click="membershipModelOpen()" style="font-size: 1.5rem;"></button>
                        </div>
                    </div>
                    <div class="row mx-0 px-0 mb-3 terms-service-overflow">
                        <div class="col-12 px-2 d-flex justify-content-center">
                            <div class="px-3" v-html="membershipContent"></div>
                        </div>
                        <div class="col-12 px-3 mt-3 d-flex ">
                            <!-- <input type="checkbox" class="form-check-input" id="removeCheck1" v-model="removeCheck1" @change="removeCheck1Change()"> -->
                            <input type="checkbox" class="form-check-input checkbox-border" id="removeCheck1" v-model="removeCheck1">
                            <label for="removeCheck1" class="text-red font font-bold">
                                我了解如果刪除帳號後，我在服裝供售站系統內所有資料都將立即刪除，不會保存(含帳號、點數、交易紀錄及其他與我個人相關之資料)。我亦不會向服裝供售站營運商或相關單位要求復原已刪除資料。
                            </label>
                        </div>
                        <div class="col-12 px-3 mt-3 d-flex ">
                            <!-- <input type="checkbox" class="form-check-input" id="removeCheck2" v-model="removeCheck2" @change="removeCheck2Change()"> -->
                            <input type="checkbox" class="form-check-input checkbox-border" id="removeCheck2" v-model="removeCheck2">
                            <label for="removeCheck2" class="text-red font font-bold">我了解刪除帳號後，若需要重新註冊時，我必須以電話聯絡服裝供售站客服人員，無法自行註冊。</label>
                        </div>
                        <div class="col-12 px-3 mt-3 d-flex ">
                            <!-- <input type="checkbox" class="form-check-input" id="removeCheck3" v-model="removeCheck3" @change="removeCheck3Change()"> -->
                            <input type="checkbox" class="form-check-input checkbox-border" id="removeCheck3" v-model="removeCheck3">
                            <label for="removeCheck3" class="text-red font font-bold">我了解以上規範及說明，並同意刪除我個人在服裝供售站的帳號及資料。</label>
                        </div>
                        
                        
                        <!-- <div class="col-12 px-2 mt-3 d-flex justify-content-center">
                            <span class="text-danger">*若需要重新註冊請聯繫客服人員</span>
                        </div> -->
                        <div class="col-12 px-2 mt-3 d-flex justify-content-center">
                            <button v-if="(removeCheck1==true && removeCheck2 == true && removeCheck3 == true)" class="btn btn-danger font font-bold font-size-18" @click="removeNextStep()">確認</button>
                            <button v-if="!(removeCheck1==true && removeCheck2 == true && removeCheck3 == true)" class="btn btn-danger font font-bold font-size-18" :disabled="'disabled'">確認</button>
                        </div>
                    </div>
                </div>
            </div>
        </div>

        <!--remove account modal-->
        <div v-if="removeAccountModel" class="d-flex justify-content-center">
            <div class="modal-space-text">

            </div>
            <div class="delete-service-text">
                <div class="modal-body-text">
                    <div class="modal-header-deepblue row mx-0 px-0 mb-3 d-flex align-items-end justify-content-end">
                        <div class="col-10 ps-0 pe-3 terms-service-title justify-content-center font font-bold font-size-24">
                            刪除帳號
                        </div>
                        <div class="col-1 ps-0 pe-3 terms-service-title text-right font font-bold font-size-24">
                            <button type="button" class="modal-hide-text btn-close" aria-label="Close" @click="removeAccountModelOpen()" style="font-size: 1.5rem;"></button>
                        </div>
                    </div>
                    <div class="row mx-0 px-0 mb-3 d-flex justify-content-center">
                        <div class="col-8 px-2 d-flex justify-content-center">
                            <input class="form-control py-1" type="text" id="account" autocomplete="off" placeholder="個人代碼/手機/電子信箱" v-model="account">
                        </div>
                        <div class="col-8 px-2 mt-3 d-flex justify-content-center row-pw">
                            <input id="hash" class="form-control py-1" autocomplete="off" :type="isPasswordVisible ? 'text' : 'password'" placeholder="請輸入密碼" v-model="hash">
                            <span class="toggle-pw" style="cursor: pointer;">
                                <img v-if="isPasswordVisible" src="@/assets/img/navy/openPassword.png" @click="togglePassword()">
                                <img v-if="!isPasswordVisible" src="@/assets/img/navy/hidePassword.png" @click="togglePassword()">
                            </span>
                        </div>
                        <div class="col-8 px-2 mt-3 d-flex justify-content-center">
                            <div class="input-group">
                                <input type="text" autocomplete="off" class="form-control" alt="請輸入圖形驗證碼" title="請輸入圖形驗證碼" placeholder="請輸入圖形驗證碼" v-model="checkCode" />
                                <img class="captchaImage" :src="'/captcha/img/' + sessId" />
                                <button class="btn btn-primary" type="button" alt="重新取得驗證碼" title="重新取得驗證碼" @click="reloadCaptcha"><i class="anticon anticon-reload"><svg viewBox="64 64 896 896" class="" data-icon="reload" width="1em" height="1em" fill="currentColor" aria-hidden="true" focusable="false"><path d="M909.1 209.3l-56.4 44.1C775.8 155.1 656.2 92 521.9 92 290 92 102.3 279.5 102 511.5 101.7 743.7 289.8 932 521.9 932c181.3 0 335.8-115 394.6-276.1 1.5-4.2-.7-8.9-4.9-10.3l-56.7-19.5a8 8 0 0 0-10.1 4.8c-1.8 5-3.8 10-5.9 14.9-17.3 41-42.1 77.8-73.7 109.4A344.77 344.77 0 0 1 655.9 829c-42.3 17.9-87.4 27-133.8 27-46.5 0-91.5-9.1-133.8-27A341.5 341.5 0 0 1 279 755.2a342.16 342.16 0 0 1-73.7-109.4c-17.9-42.4-27-87.4-27-133.9s9.1-91.5 27-133.9c17.3-41 42.1-77.8 73.7-109.4 31.6-31.6 68.4-56.4 109.3-73.8 42.3-17.9 87.4-27 133.8-27 46.5 0 91.5 9.1 133.8 27a341.5 341.5 0 0 1 109.3 73.8c9.9 9.9 19.2 20.4 27.8 31.4l-60.2 47a8 8 0 0 0 3 14.1l175.6 43c5 1.2 9.9-2.6 9.9-7.7l.8-180.9c-.1-6.6-7.8-10.3-13-6.2z"></path></svg></i></button>
                            </div>
                        </div>
                        <div class="col-12 px-2 mt-3 d-flex justify-content-center">
                            <div class="row jutify-content-center align-items-center">
                                <div class="col pe-0">
                                    <input type="text" class="form-control w-90" placeholder="請輸入簡訊認證碼" v-model="removeCode">
                                </div>
                                <div class="col-auto ps-0">
                                    <button type="button" class="btn btn-primary" @click="sendRemoveVerificationCode" :disabled="shouldDisableButtonBySendVC">{{sendOrResend}}<div v-if="shouldDisableButtonBySendVC">{{ formattedTime }}</div></button>
                                </div>
                            </div>
                        </div>

                        <div class="col-12 px-2 mt-3 d-flex justify-content-center">
                            <button class="btn btn-danger font font-bold font-size-18" @click="removeAccount()">確認刪除帳號</button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
	</LayoutWeb>
</template>

<script setup>
import { inject, ref, onMounted, computed } from 'vue';
import LayoutWeb from '@/components/LayoutWeb.vue';
import { useRouter } from 'vue-router';
import { getDevicePlatform } from '@/assets/js/common.js';

const showErrorMessage = inject('showErrorMessage');
const showSuccessMessage = inject('showInfoMessage');
const router = useRouter();
const shared = inject('shared');
const axios = inject('axios');
const token = inject('token');
const isNetworkError = inject('isNetworkError');
const isRun =ref(false);

const removeCheck1 = ref(false);//
const removeCheck2 = ref(false);//
const removeCheck3 = ref(false);//

const isView = ref(false);

//驗證按鈕到計時2分鐘
let timer;//計時2分鐘的計時器
let countdownTime = 120; //計時2分鐘
const formattedTime = ref([]);//顯示在畫面的時間
const countDown = ()=>{
    const minutes = Math.floor(countdownTime / 60);
    const seconds = countdownTime % 60;
    formattedTime.value = `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
    countdownTime--;
    if (countdownTime < 0) {
        shouldDisableButtonBySendVC.value = false;
        clearInterval(timer);
        sendOrResend.value = "發送驗證碼";
    }
}

const userInfo = ref({
	userId: "",
    memberType: "",
    memberTypeCode: 1,
    sex: "",
    militaryNumber: "",
    userName: "",
    birthday: "",
    idNumber: "",
    email: "",
    phoneNumber: "",
    telephone: "",
    defaultUserAddress: "",
    availableMilitaryPoints: "",
    commonMobileCarrier: "",
    nickName:""
});

//取得會員資料
const getInfo = async() => {
    userInfo.value = shared.userInfo;
    if(userInfo.value.memberTypeCode == 3){
        getMilitaryDependentsAddress();
    }

    userInfo.value.birthday = convertToMinguoDate(userInfo.value.birthday);
}

function convertToMinguoDate(dateString) {
    const date = new Date(dateString);
    const year = date.getFullYear() - 1911;
    const month = date.getMonth() + 1;
    const day = date.getDate();
    return `${year}.${month < 10 ? '0' : ''}${month}.${day < 10 ? '0' : ''}${day}`;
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

// function  nickNameEdit(){
//     isChangenickName.value = true;
// }
// function nickNameEditCancel()
// {
//     isChangenickName.value = false;
// }
// const isChangenickName = ref(false);
//  const handlenickName =ref();
// const changenickName = async() => {
//    if(isRun.value){
//     return;
//    }
//    isRun.value=true;
//     try {
//         const response = await axios.post('/api/public/member/user/edit', {
//             "apiToken": token,
//             "nickName": handlenickName.value,
//             "userName": userInfo.value.userName,
//             "email": userInfo.value.email,
//             "phoneNumber": userInfo.value.phoneNumber,
//             "telephone": userInfo.value.telephone ,
//             "mobileCarrier":  userInfo.value.commonMobileCarrier 
//         });
//         showSuccessMessage(response.data.message);
//         isChangenickName.value = false;
//         handlenickName.value = "";
//         SMSVerificationCode.value = "";
//         await getInfo();
//     } catch (error) {
//         if (!isNetworkError(error)) {
//         console.log('changePhone API error', error)
//         }
//     }
//     isRun.value=false;    
// };

const inputChanged = ref(false);

const isSaveDisabled = computed(() => {
  return !inputChanged.value || (userInfo.value.nickName === '' && userInfo.value.commonMobileCarrier === '');
});

const handleInput = () => {
  inputChanged.value = true;
};

const changeSave = async()=>{
    if(userInfo.value.commonMobileCarrier){
        console.log("mobileCarrier:", userInfo.value.commonMobileCarrier);
        var tempMobileCarrier = userInfo.value.commonMobileCarrier.replaceAll('+', '@PlusSign@');
        console.log("tempMobileCarrier:", tempMobileCarrier);
        console.log("userInfo.value.nickName:", userInfo.value.nickName);

        try{
            const response = await axios.get('/api/public/invoice/CheckBarcode?Barcode=' + tempMobileCarrier);
            if(!response.data.success){
                showErrorMessage(response.data.message);
                return;
            }
        }catch(error){
            if (!isNetworkError(error)) {
                console.log('changeMobileCarrier API error', error)
            }
        }
    }
    
    if(userInfo.value.memberTypeCode === 3){
        try {
            const response = await axios.post("/api/public/member/militaryDependents/edit", {
                "apiToken": token,
                "userAddrId": addressUserAddressId.value,
                "address": addressDetail.value,
                "cityId": addressCityId.value,
                "areaId": addressAreaId.value
            });
            if(!response.data.success){
                showErrorMessage(response.data.message);
            }
        } catch (error) {
            if (!isNetworkError(error)) {
                console.log('getAddress api error : ', error)
            }
        }
    }

    if(isRun.value){
        return;
    }
    isRun.value=true;
    try {
        const response = await axios.post('/api/public/member/user/edit', {
            "apiToken": token,
            "nickName": userInfo.value.nickName,
            "userName": userInfo.value.userName,
            "email": userInfo.value.email,
            "phoneNumber": userInfo.value.phoneNumber,
            "telephone": userInfo.value.telephone ,
            "mobileCarrier":  userInfo.value.commonMobileCarrier 
        });
        showSuccessMessage(response.data.message);
        // isChangenickName.value = false;
        // handlenickName.value = "";
        SMSVerificationCode.value = "";
        await getInfo();
    } catch (error) {
        if (!isNetworkError(error)) {
        console.log('changePhone API error', error)
        }
    }
    isRun.value=false;    
}

const isChangeMail = ref(false);
// const handleMail = ref();
// const emailRegex = /^([a-zA-Z\d._%-]+@[a-zA-Z\d.-]+\.[a-zA-Z]{2,6})*$/;
/*const changeMail = async() => {
    if(isRun.value){
        return;
    }
    isRun.value=true;
    try {
        if (emailRegex.test(handleMail.value)){
            const response = await axios.post('/api/public/member/user/edit', {
                "apiToken": token,
                "nickName": userInfo.value.nickName,
                "email": handleMail.value,
                "phoneNumber": userInfo.value.phoneNumber,
                "telephone": userInfo.value.telephone,
                "mobileCarrier":  userInfo.value.commonMobileCarrier 
            });
            showSuccessMessage(response.data.message);
            if (response.data.success) {
                isChangeMail.value = false;
                handleMail.value = "";
                getInfo();
            }
        } else {
            showErrorMessage('Mail 格式不相符');
        }
    } catch (error) {
        if (!isNetworkError(error)) {
        console.log('changeMail API error', error)
        }
    }
    isRun.value=false;
}*/


// function mailEdit() {
//     isChangeMail.value = true;
// } 
/*function mailEditCancel() {
    isChangeMail.value = false;
} */

const isChangePhone = ref(false); //編輯手機開關
// const phoneNumber = ref(); //手機號碼
const SMSVerificationCode = ref("");//簡訊驗證碼
// const changePhone = async() => {
//     if(isRun.value){
//         return;
//     }
//     isRun.value=true;
//     try {
//         const response = await axios.post('/api/public/member/user/edit', {
//             "apiToken": token,
//             "userName": userInfo.value.userName,
//             "nickName": userInfo.value.nickName,
//             "email": userInfo.value.email,
//             "phoneNumber": phoneNumber.value,
//             "telephone": userInfo.value.telephone ,
//             "mobileCarrier":  userInfo.value.commonMobileCarrier 
//         });
//         showSuccessMessage(response.data.message);
//         isChangePhone.value = false;
//         phoneNumber.value = "";
//         SMSVerificationCode.value = "";
//         getInfo();
//     } catch (error) {
//         if (!isNetworkError(error)) {
//         console.log('changePhone API error', error)
//         }
//     }
//     isRun.value=false;
// }

// function phoneEdit() {
//     isChangePhone.value = true;
// } 
// function phoneEditCancel() {
//     isChangePhone.value = false;
// } 
// const isChangetelephone = ref(false); //編輯市話開關
// const telephoneNumber = ref(); //市話號碼
// const changetelephone = async() => {
//     if(isRun.value){
//         return;
//     }
//     isRun.value=true;
//     try {
//         const response = await axios.post('/api/public/member/user/edit', {
//             "apiToken": token,
//             "userName": userInfo.value.userName,
//             "nickName": userInfo.value.nickName,
//             "email": userInfo.value.email,
//             "phoneNumber": userInfo.value.phoneNumber,
//             "telephone": telephoneNumber.value ,
//             "mobileCarrier":  userInfo.value.commonMobileCarrier 
//         });
//         showSuccessMessage(response.data.message);
//         isChangetelephone.value = false;
//         telephoneNumber.value = "";
//         SMSVerificationCode.value = "";
//         getInfo();
//     } catch (error) {
//         if (!isNetworkError(error)) {
//         console.log('changetelephoneNumber API error', error)
//         }
//     }
//     isRun.value=false;
// }

// function telephoneEdit() {
//     isChangetelephone.value = true;
// } 
// function telephoneEditCancel() {
//     isChangetelephone.value = false;
// } 
//常用手機載具
// const isChangeMobileCarrier = ref(false); //編輯常用手機載具開關
// const mobileCarrier = ref(''); //常用手機載具
// const changeMobileCarrier = async() => {
//     console.log("mobileCarrier:", mobileCarrier);
//     var tempMobileCarrier = mobileCarrier.value.replaceAll('+', '@PlusSign@');
//     console.log("tempMobileCarrier:", tempMobileCarrier);
//     console.log("userInfo.value.nickName:", userInfo.value.nickName);
//     try{
//         const response = await axios.get('/api/public/invoice/CheckBarcode?Barcode=' + tempMobileCarrier);
//         if(!response.data.success){
//             showErrorMessage(response.data.message);
//             return;
//         }
//     }catch(error){
//         if (!isNetworkError(error)) {
//             console.log('changeMobileCarrier API error', error)
//         }
//     }

//     if(isRun.value){
//         return;
//     }
//     isRun.value=true;
//     try {
//         console.log(mobileCarrier.value);
//         const response = await axios.post('/api/public/member/user/edit', {
//             "apiToken": token,
//             "userName": userInfo.value.userName,
//             "nickName": userInfo.value.nickName,
//             "email": userInfo.value.email,
//             "phoneNumber": userInfo.value.phoneNumber,
//             "telephone": userInfo.value.telephone,
//             "mobileCarrier":  mobileCarrier.value 
//         });
//         showSuccessMessage(response.data.message);
//         isChangeMobileCarrier.value = false;
//         mobileCarrier.value = "";
//         SMSVerificationCode.value = "";
//         getInfo();
//     } catch (error) {
//         if (!isNetworkError(error)) {
//             console.log('changeMobileCarrier API error', error)
//         }
//     }
//     isRun.value=false;
// }
// function mobileCarrierEdit() {
//     isChangeMobileCarrier.value = true;
// } 
// function mobileCarrierEditCancel() {
//     isChangeMobileCarrier.value = false;
// }

//寄送驗證碼
const sendOrResend = ref("發送驗證碼");//發送驗證碼的按鈕文字
const shouldDisableButtonBySendVC = ref(false)//發送驗證碼按鈕的停用
// const sendResetAuthCode = async()=>{
//     if(phoneNumber.value == ""){
//         showErrorMessage("請輸入手機號碼");
//         return;
//     }
//     var mobileReg = /^09[0-8]{1}[0-9]{1}[0-9]{1}\d{5}$/;
//     if(!mobileReg.test(phoneNumber.value)){
//         showErrorMessage("手機號碼格式錯誤");
//         return;
//     }
  
//     try{
//         const response = await axios.post('/api/public/member/registerVerificationCode?MilitaryNumber='+ userInfo.value.militaryNumber +'&PhoneNumber='+phoneNumber.value)
//         const message = response.data.message;
//         if (response.data.success) {
//             showSuccessMessage(message);
//             sendOrResend.value = "重新發送";//改按鈕上文字
//             shouldDisableButtonBySendVC.value = true;//停用寄送驗證碼的按鈕
//             timerBySendVC = setInterval(countDownBySendVC,1000);//計時2分鐘
//         }else{
//             showErrorMessage(message);
//         }
//         // timer = setInterval(countDown,1000);
//     }catch(error){
//         if (!isNetworkError(error)) {
//         console.log("API請求失敗",error)
//         }
//     }
// }

//驗證按鈕到計時2分鐘
// let timerBySendVC;//計時2分鐘的計時器
// let countdownTimeBySendVC = 120; //計時2分鐘
// const formattedTimeBySendVC = ref([]);//顯示在畫面的時間
// const countDownBySendVC = ()=>{
//     const minutes = Math.floor(countdownTimeBySendVC / 60);
//     const seconds = countdownTimeBySendVC % 60;
//     formattedTimeBySendVC.value = `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
//     countdownTimeBySendVC--;
//     if (countdownTimeBySendVC < 0) {
//         shouldDisableButtonBySendVC.value = false;
//         clearInterval(timerBySendVC); 
//         sendOrResend.value = "發送驗證碼";
//     }
// }

//驗證碼確認
// const verify = async()=>{  
//     try{
//         const response = await axios.get('/api/public/member/checkVerificationCode?user='+userInfo.value.militaryNumber+'&code='+SMSVerificationCode.value+'&type=3')
//         const message = response.data.message;
//         if (response.data.success) {
//             changePhone()
//         } else {
//             showErrorMessage(message);
//         }
//     }
//     catch(error){
//         if (!isNetworkError(error)) {
//         console.log("API請求失敗",error)
//         }
//     }
// }

const membershipModel = ref(false);
let membershipModelOpen = async()=>{
    membershipModel.value = !membershipModel.value;
}
const membershipContent = ref("");
let getMembershipData = async()=>{
    try{
        const response = await axios.get('/api/public/member/membership');
        membershipContent.value = response.data.content;
    } catch(error) {
        if (!isNetworkError(error)) {
            console.error('API請求失敗', error);
        }
    }
}

const removeAccountModel = ref(false);
let removeAccountModelOpen = async()=>{
    removeAccountModel.value = !removeAccountModel.value;
}
let removeNextStep = async()=>{
    membershipModel.value = false;
    removeAccountModel.value = true;
    reloadCaptcha();
}

const isPasswordVisible = ref(false);
const togglePassword = () => {
    isPasswordVisible.value = !isPasswordVisible.value;
};

const account = ref('');
const hash = ref('');
const sessId = ref('');
const checkCode = ref('');
const removeCode = ref('');

//刪除帳號
const removeAccount = async()=>{
    var err = "";
    if(isRun.value){
            return;
        }
    if(account.value == "") err += "請輸入帳號\n";
    if(hash.value == "") err += "請輸入密碼\n";
    if(removeCode.value == "")err += "請輸入簡訊驗證碼\n";
    if(err.length > 0){
        showErrorMessage(err);
        return;
    }
    requestDevLogout();
    
    // isRun.value=true;
    // try {
    //     const response = await axios.post('/api/public/member/removeAccount', {
    //         "account": account.value,
    //         "hash": hash.value,
    //         "code": removeCode.value
    //     });
    //     const message = response.data.message;
    //     if (response.data.success) {
    //         //刪除成功後
    //         let param = '?apiToken=' + token;
    //         axios.get('/api/public/member/apiLogout'+param).then(res => {
    //             console.log(res);
    //             var Cookies = document.cookie.split(';');
    //             for (var i = 0; i < Cookies.length; i++) {
    //                 document.cookie = Cookies[i] + "=;expires=" + new Date(0).toUTCString();
    //             }
    //             requestDevLogout();
    //         }).catch(function (error) {
    //             if (!isNetworkError(error)) {
    //                 console.log(error);
    //             }
    //         }).finally(function () {
    //         });
    //     }else{
    //         showErrorMessage(message);
    //     }
    // } catch(error) {
    //     if (!isNetworkError(error)) {
    //         console.log("api請求失敗",error)
    //     }
    // }
    // isRun.value=false;
}

const requestDevLogout = () => {
    console.log("----- requestDevLogout");

    showErrorMessage("很抱歉，系統刪除帳號不成功。\n\n若　您真的需要刪除帳號，請聯繫客服進行處理。\n客服電話:02-2391-6421");
}

//刪除前的驗證碼按鈕
const sendRemoveVerificationCode = async()=>{
    var err = "";
    if(account.value == "") err += "請輸入帳號\n";
    if(hash.value == "") err += "請輸入密碼\n";
    if(checkCode.value == "") err += "請輸入圖形驗證碼\n";
    if(isRun.value){
            return;
        }
    if(err.length > 0){
        showErrorMessage(err);
        return;
    }
    
    isRun.value=true;
    try {
        const formData = new FormData();
        formData.append('Account', account.value);
        formData.append('Hash', hash.value);
        formData.append('SessId', sessId.value);
        formData.append('CheckCode', checkCode.value);
        const response = await axios.post('/api/public/member/removeVerificationCode',formData);
        const message = response.data.message;
        if (response.data.success) {
            showSuccessMessage(message);
            //正式之後再用
            // shouldDisableButton.value = false;
            shouldDisableButtonBySendVC.value = true;//停用寄送驗證碼的按鈕
            countdownTime = 120;
            timer = setInterval(countDown,1000);//計時2分鐘
        } else {
            showErrorMessage(message);
        }
        sendOrResend.value = "重新發送";//改按鈕上文字
    } catch(error) {
        if (!isNetworkError(error)) {
            console.log("api請求失敗",error)
        }
    }
    isRun.value=false;
}

const addressList = ref([]);

//常用收件資訊
const editName = ref('');
const editPhone = ref('');
// const editTelephone = ref('');
const editAddress = ref('');
const editCityId = ref();
const editAreaId = ref();
const editUserAddressId = ref();
const editIsDefault = ref(false);

//新增編輯 開關
const isEditOpen = ref(false);
//新增編輯-彈跳視窗顯示
const openEditModal = (isEdit, item) => {
    isEditOpen.value = true;
    //isEdit == 1 新增 \ isEdit == 2 編輯
    if (isEdit == 1 ){
        editName.value = '';
        editPhone.value = '';
        editAddress.value = '';
        editCityId.value = '';
        editAreaId.value = '';
        editUserAddressId.value = null;
    } else {
        editName.value = item.contactName;
        editPhone.value = item.phone;
        editAddress.value = item.addressLine1;
        editCityId.value = item.cityId;
        editAreaId.value = item.areaId;
        editUserAddressId.value = item.userAddressId;
        editIsDefault.value = item.isDefaultShippingAddress;
    }
}
//新增編輯-彈跳視窗隱藏
const hideEditModal = () => {
    isEditOpen.value = false;
}

//刪除 
const checkDeleteModal = ref(false);
//刪除-彈跳視窗顯示
const openDeleteModal = (userAddressId) => {
    checkDeleteModal.value = true;
    editUserAddressId.value = userAddressId;
}
//刪除-彈跳視窗隱藏
const hideDeleteModal = () => {
    checkDeleteModal.value = false;
    editUserAddressId.value = null;
}


const addressCityId = ref("");
const addressAreaId = ref("");
const addressDetail = ref("");
const addressUserAddressId = ref("");
//軍眷用地址
const getMilitaryDependentsAddress = async() => {
    try{
        const response = await axios.post('/api/public/member/getMilitaryDependentsAddress',{apiToken: token});
        // console.log(response.data);
        if(response.data.success){
            addressCityId.value = response.data.userAddr[0].cityId;
            addressAreaId.value = response.data.userAddr[0].areaId;
            addressDetail.value = response.data.userAddr[0].addressLine1;
            addressUserAddressId.value = response.data.userAddr[0].userAddressId;
        }
    }catch (error) {
        if (!isNetworkError(error)) {
            console.log('getMilitaryDependentsAddress api error : ', error)
        }
    }
}

//取得常用收件地址列表
const getAddress = async() => {
    try {
        const response = await axios.post('/api/public/member/userAddress',{apiToken: token});
        // console.log(response.data.userAddr);

        for(let i = 0 ; i < response.data.userAddr.length ; i++) {
            addressList.value.push(response.data.userAddr[i]);
        }
        // console.log(addressList.value);

    } catch (error) {
        if (!isNetworkError(error)) {
            console.log('getAddress api error : ', error)
        }
    }
}

//編輯/新增 常用收件地址列表
const editAddAddress = async() => {
    if (editName.value && editPhone.value && editAddress.value && editCityId.value && editAreaId.value) {
        if(isRun.value){
            return;
        }
        isRun.value=true;

        if(editPhone.value == ""){
            showErrorMessage("請輸入手機號碼");
            isRun.value=false;
            return;
        }
        var mobileReg = /^09[0-8]{1}[0-9]{1}[0-9]{1}\d{5}$/;
        if(!mobileReg.test(editPhone.value)){
            showErrorMessage("手機號碼格式錯誤");
            isRun.value=false;
            return;
        }
        
        try {
            let res = true;
            const response = await axios.post("/api/public/member/userAddress/edit", {
                "apiToken": token,
                "userAddrId": editUserAddressId.value,
                "contactName": editName.value,
                "phone": editPhone.value,
                "address": editAddress.value,
                "cityId": editCityId.value,
                "areaId": editAreaId.value
            });
            
            //設定為預設收件地址
            if (editUserAddressId.value && editIsDefault.value) {
                const responseSetDefault = await axios.post("/api/public/member/userAddress/setAsDefault", {
                    "apiToken": token,
                    "userAddressId": editUserAddressId.value,
                })
                console.log(responseSetDefault.data);
                if (responseSetDefault.data.success){
                    console.log(responseSetDefault.data.message);
                } else {
                    res = false;
                    showErrorMessage("不好意思，設定預設常用收件資訊發生錯誤，請聯繫客服人員");
                }
            }
            if (response.data.success && res) {
                showSuccessMessage(response.data.message, null, () => {
                    reload();
                });
            }
        } catch (error) {
            if (!isNetworkError(error)) {
                console.log('getAddress api error : ', error)
            }
        }
        isRun.value=false;
    } else {
        isRun.value=false;
        showErrorMessage("非常抱歉，不可以有空的欄位！")
    }
}

//刪除 常用收件地址列表
const deleteAddress = async() => {
    if(isRun.value){
        return;
    }
    isRun.value=true;
    try {
        console.log(token);
        console.log(editUserAddressId.value);
        const response = await axios.post('/api/public/member/userAddress/delete', {
            "apiToken": token,
            "userAddressId": editUserAddressId.value
        });
        if(response.data.success){
            showSuccessMessage('常用收件地址刪除成功', null, () => {
                checkDeleteModal.value = false;
                editUserAddressId.value = null;
                reload();
            });
        } else {
            showErrorMessage("不好意思，常用收件地址刪除失敗，請聯繫客服人員");
        }
    } catch (error) {
        if (!isNetworkError(error)) {
            console.log('getAddress api error : ', error)
        }
    }
    isRun.value=false;
}

//縣市列表
const cityList = ref([]);
const areaList = ref([]);
//鄉鎮市區
const districtMap = ref({});
const getCityArea = () => {
	axios.get("/api/public/member/getCityArea").then(res => {
		cityList.value = res.data.city;
		areaList.value = res.data.area;
		districtMap.value = areaList.value.reduce((map, obj) => {
			if (map[obj.parent]) {
				map[obj.parent].push(obj);
			} else {
				map[obj.parent] = [obj];
			}
			return map;
		}, {});
	}).catch(function (error) {
		if (!isNetworkError(error)) {
		console.log(error);
		}
	}).finally(function () {
	});
};

//判斷物件是否為空
const isObjectEmpty = (obj) => {
    // return Object.keys(obj).length === 0;
    if (obj == null || obj == undefined) {
        return true
    } else {
        return Object.keys(obj).length === 0;
    }
};

//畫面重新整理
const reload = () => {
    let routeUrl = router.resolve({
        name: 'userInfo'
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

// const removeCheck1Change = () => {
//     removeCheck1.value = !removeCheck1.value;
// }

// const removeCheck2Change = () => {
//     removeCheck2.value = !removeCheck2.value;
// }

// const removeCheck3Change = () => {
//     removeCheck3.value = !removeCheck3.value;
// }

// import { useRouter } from 'vue-router';
// const router = useRouter();
const checkDeviceIsRegistied = ref(false);		// 判斷設備是否已註冊過生物辨識
const checkDeviceKeySecyRegistied = ref(false);		// 判斷設備是否已註冊過圖形辨識



/**
 * 向設備發送是否已註冊過生物辨識請求
 */
const requestDevHasRegistered = () => {
	var checkDeviceResult = getDevicePlatform();
	if (checkDeviceResult == "android") {
		if (window.armyECApp != null) {
			window.armyECApp.reqDevHasRegistered();
		}
	} else if (checkDeviceResult == "ios") {
		if (window.webkit != null) {
			window.webkit.messageHandlers.reqDevHasRegistered.postMessage("sysUser.devHasRegistered");
		}
	}
}

/**
 * 收到設備確認是否已註冊過生物辨識回應
 */
window.responseDevHasRegistered = (hasRegister) => {
    var result = (hasRegister === 'true');
	checkDeviceIsRegistied.value = result;
}

/**
 * 向設備發送是否具備生物辨識請求
 */
const requestDevHasBiometric = () =>{
	var checkDeviceResult = getDevicePlatform();
	if (checkDeviceResult == "android") {
		if (window.armyECApp != null) {
			window.armyECApp.reqDevHasBiometric();
		}
	} else if (checkDeviceResult == "ios") {
		if (window.webkit != null) {
			window.webkit.messageHandlers.reqDevHasBiometric.postMessage("sysUser.devHasBiometric");
		}
	}
}

/**
 * 收到設備確認是否具備生物辨識回應
 */
window.responseDevHasBiometric = (hasBiometric) => {
	var result = Number(hasBiometric);
	console.log("result:" + result);
	if (result != "NaN") {
		switch (result) {
			case 0:
				requestDevRegister();
				break;
			case -1:
				showErrorMessage("生物辨識註冊失敗，設備尚未註冊任何生物辨識資訊");
				break;
			case -2:
				showErrorMessage("生物辨識註冊失敗，生物辨識硬體暫不可使用，請稍後再試");
				break;
			default:
				showErrorMessage("生物辨識註冊失敗，設備無生物辨識相關硬體或功能");
				break;
		}
    } else {
		showErrorMessage("生物辨識註冊失敗，設備無生物辨識相關硬體或功能");
	}
} 

/**
 * 向設備發送生物辨識註冊請求
 */
const requestDevRegister = () => {
	var checkDeviceResult = getDevicePlatform();
	try {
		var token = getCookie("cookie_token");
		console.log("token:" + token);
		if (token == "" || token == undefined) {
			showErrorMessage("生物辨識註冊失敗，無法取得執行金鑰");
		} else {
			if (checkDeviceResult == "android") {
				if (window.armyECApp != null) {
					window.armyECApp.reqDevRegister(token);
				}
			} else if (checkDeviceResult == "ios") {
				if (window.webkit != null) {
					window.webkit.messageHandlers.reqDevRegister.postMessage(token);
				}
			}
		}
	} catch(error) {
		if (!isNetworkError(error)) {
		console.log(error)
		}
	}
}

/**
 * 向設備發送生物辨識註銷請求
 */
const requestDevUnregister = () => {
	var checkDeviceResult = getDevicePlatform();
	if (checkDeviceResult == "android") {
		if (window.armyECApp != null) {
			window.armyECApp.reqDevUnregister();
		}
	} else if (checkDeviceResult == "ios") {
		if (window.webkit != null) {
			window.webkit.messageHandlers.reqDevUnregister.postMessage("sysUser.devUnregister");
		}
	}
}

/**
 * 收到設備生物辨識註冊狀態變化回應
 */
window.responseDevChangeBio = () => {
	requestDevHasRegistered();
} 

/**
 * 向設備發送是否已註冊過圖形辨識請求
 */
const requestDevHasKeySecyReg = () =>{
	var checkDeviceResult = getDevicePlatform();
	console.log("checkDeviceResult:" + checkDeviceResult);
	if (checkDeviceResult == "android") {
		if (window.armyECApp != null) {
			window.armyECApp.reqDevHasKeySecyReg();
		}
	} else if (checkDeviceResult == "ios") {
		if (window.webkit != null) {
			window.webkit.messageHandlers.reqDevHasKeySecyReg.postMessage("sysUser.devHasKeySecyReg");
		}
	}
}

/**
 * 收到設備確認是否已註冊過圖形辨識回應
 */
window.responseDevHasKeySecyReg = (hasKeySecyReg) => {
	var result = (hasKeySecyReg === 'true');
	console.log("hasKeySecyReg:" + result);
	checkDeviceKeySecyRegistied.value = result;
} 

/**
 * 向設備發送是否具備圖形辨識請求
 */
const requestDevHasKeySecy = () =>{
	var checkDeviceResult = getDevicePlatform();
	if (checkDeviceResult == "android") {
		if (window.armyECApp != null) {
			window.armyECApp.reqDevHasKeySecy();
		}
	} else if (checkDeviceResult == "ios") {
		if (window.webkit != null) {
            window.webkit.messageHandlers.reqDevHasKeySecy.postMessage("sysUser.devHasKeySecy");
		}
	}
}

/**
 * 收到設備確認是否具備圖形辨識回應
 */
window.responseDevHasKeySecy = (hasKeySecy) => {
	var result = (hasKeySecy === 'true');
	console.log("hasKeySecy:" + result);
	if (result) {
		requestDevKeySecyRegister();
	} else {
		showErrorMessage("圖形辨識註冊失敗，設備尚未開啟其相關功能");
	}
} 

/**
 * 向設備發送圖形辨識註冊請求
 */
const requestDevKeySecyRegister = () => {
	var checkDeviceResult = getDevicePlatform();
	try {
		var token = getCookie("cookie_token");
		console.log("token:" + token);
		if (token == "" || token == undefined) {
			showErrorMessage("生物辨識註冊失敗，無法取得執行金鑰");
		} else {
			if (checkDeviceResult == "android") {
				if (window.armyECApp != null) {
					window.armyECApp.reqDevKeySecyRegister(token);
				}
			} else if (checkDeviceResult == "ios") {
				if (window.webkit != null) {
					window.webkit.messageHandlers.reqDevKeySecyRegister.postMessage(token);
				}
			} else {
				console.log("executeRegister Nothing");
			}
		}
	} catch(error) {
		if (!isNetworkError(error)) {
			console.log(error)
		}
	}
}

/**
 * 向設備發送生物辨識註銷請求
 */
const requestDevKeySecyUnregister = () => {
	var checkDeviceResult = getDevicePlatform();
	if (checkDeviceResult == "android") {
		if (window.armyECApp != null) {
			window.armyECApp.reqDevKeySecyUnregister();
		}
	} else if (checkDeviceResult == "ios") {
		if (window.webkit != null) {
			window.webkit.messageHandlers.reqDevKeySecyUnregister.postMessage("sysUser.devKeySecyUnregister");
		}
	} else {
		console.log("Nothing");
	}
}

/**
 * 收到設備圖形辨識註冊狀態變化回應
 */
window.responseDevChangeKeySecy = () => {
	requestDevHasKeySecyReg();
} 

/**
 * 收到設備圖形辨識(OLD)註冊狀態變化回應
 */
window.responseDevKeySecyVerifyResult = (requestCode, resultCode) => {
	console.log("requestCode:" + requestCode + ", resultCode:" + resultCode);
	var checkDeviceResult = getDevicePlatform();
	if (checkDeviceResult == "android") {
		if (window.armyECApp != null) {
			window.armyECApp.reqDevKeySecyOldVerifyResult(requestCode, resultCode);
		}
	}
} 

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

function changeIsView() {
    isView.value = !isView.value;
}

onMounted(() => {
    getInfo();
    getMembershipData();
    getCityArea();
    getAddress();

    requestDevHasRegistered();
	requestDevHasKeySecyReg();
});

const reloadCaptcha = () => {
    axios.get('/captcha/gen/rmAccount').then(res => {
        if(res.data.success) {
            sessId.value = res.data.sessId;
        }           
    }).catch(function (error) {
        if (!isNetworkError(error)) {
            console.log(error);
        }
    }).finally(function () {
    });
}
</script>

<style scoped>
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

.terms-service-title {
    display: flex;
    justify-content: right;
    color: #FFF;
    padding: 16px;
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

.delete-service-text {
	background-color: #ffffff;
    position: absolute;
	z-index: 2000;
    width: 90%;
	border-radius: 10px;
    margin-top: 10%;
    top: 0;
    left: auto;
    right: auto;
    height: calc(100vh - 420px)
}

.terms-service-overflow {
    overflow-y: auto;
    height: calc(100vh - 318px)
}

.row-pw {
    position: relative;
}
.toggle-pw {
    position: absolute;
    width: 25px;
    height: 25px;
    top: 4px;
    right: 5px;
    padding: 0;
    background-color: transparent;
}
.toggle-pw img {
    max-height: 25px;
    max-width: 20px;
}

.address-title {
    display: flex;
    align-items: center;
    font-size: 16px;
    font-weight: bold;
}
.modal-space-delete {
	position:absolute;
	top: 0;
	left: 0;
	right: 0;
	bottom: 0;
	opacity: 0.5;
	background-color: #000000;
	z-index:2900;
}
.modal-content-delete {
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
.modal-header-delete {
	display: flex;
    align-items: flex-start;
    justify-content: space-between;
    padding-left: 1rem;
    border-top-left-radius: calc(0.3rem - 1px);
    border-top-right-radius: calc(0.3rem - 1px);
    background-color: #2B897B;
    color: #FFF;
}
.modal-body-delete {
	position: relative;
    -webkit-box-flex: 1;
    -ms-flex: 1 1 auto;
    flex: 1 1 auto;
    padding: 1rem;
	text-align: center;
}
.modal-body-delete p {
	margin-top: 0;
    margin-bottom: 1rem;
}
.modal-title-delete {
    margin-bottom: 0;
    line-height: 1.5;
}
.modal-footer-gray {
    background-color: #c3c3c3;
}
.modal-footer-blue {
    background-color: #2B897B;
}
.modal-header-deepblue {
    background-color: #2B897B;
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

.text-red {
    color: red;
}

.checkbox-border {
    border:1px solid #999999;
}

.icon-eye {
    width: 20px;
    margin-bottom: 5px;
}
</style>