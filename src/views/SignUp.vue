<template>
    <LayoutWeb>
        <div class="container bg-white">
            <div class="row align-items-center"> 
                <div class="col-2">    
                    <img class="img-fluid text-start" src="@/assets/img/icon/Back3.png" style="cursor: pointer; width: 24px; height: 35px;" @click="returnPage()">
                </div>
                <div class="col-8 py-3 text-center" style="font-size: 1.5rem;">{{title}}</div>
            </div>
        </div>
        <div class="container bg-white">
            <!-- 第一步 -->
            <div v-if="part1" class="pb-4">
                <div class="row justify-content-center mt-2 bg-white">
                    <div class="row mt-1 justify-content-center">
                        <div class="fa col-10 pb-2 mt-3 border-bottom border-primary text-center font-size-14pt text-primary">請選擇您的身分</div>
                    </div>
                    <div class="col-5 my-3">
                        <button class="btn" @click="step1(1)">
                            <img src="@/assets/img/navy/SignUp_Military.png" class="w-100" />
                        </button>
                    </div>
                    <div class="col-5 my-3">
                        <button class="btn" @click="step1(3)">
                            <img src="@/assets/img/navy/SignUp_Dependents.png" class="w-100" />
                        </button>
                    </div>
                </div>
            </div>

            <!-- 第二步 -->
            <div v-if="part2" class="pb-4">
                <div class="row justify-content-center mt-2 bg-white">
                    <div class="row mt-1 justify-content-center">
                        <div class="fa col-10 p-0 mt-3">個人代碼 <br/><span>{{ armyType == 1 ? accountNumberTextMilitary : accountNumberTextDependents }}</span></div>
                    </div>
                    <div class="row justify-content-center mt-2 mb-2">
                        <input class="col-10" type="text"  v-model="accountNumber" :disabled="!shouldDisableButton" style="background-color: rgb(234, 235, 235);" placeholder="請輸入您的個人代碼(8-12位英文數字)">
                    </div>
                    <div class="row justify-content-center mt-2 mb-2">
                        <div class="col-10 px-0">
                            <div class="input-group">
                                <input type="text" autocomplete="off" class="form-control" alt="請輸入圖形驗證碼" title="請輸入圖形驗證碼" placeholder="請輸入圖形驗證碼" v-model="checkCode" />
                                <img class="captchaImage" :src="'/captcha/img/' + sessId" />
                                <button class="btn btn-primary" type="button" alt="重新取得驗證碼" title="重新取得驗證碼" @click="reloadCaptcha"><i class="anticon anticon-reload"><svg viewBox="64 64 896 896" class="" data-icon="reload" width="1em" height="1em" fill="currentColor" aria-hidden="true" focusable="false"><path d="M909.1 209.3l-56.4 44.1C775.8 155.1 656.2 92 521.9 92 290 92 102.3 279.5 102 511.5 101.7 743.7 289.8 932 521.9 932c181.3 0 335.8-115 394.6-276.1 1.5-4.2-.7-8.9-4.9-10.3l-56.7-19.5a8 8 0 0 0-10.1 4.8c-1.8 5-3.8 10-5.9 14.9-17.3 41-42.1 77.8-73.7 109.4A344.77 344.77 0 0 1 655.9 829c-42.3 17.9-87.4 27-133.8 27-46.5 0-91.5-9.1-133.8-27A341.5 341.5 0 0 1 279 755.2a342.16 342.16 0 0 1-73.7-109.4c-17.9-42.4-27-87.4-27-133.9s9.1-91.5 27-133.9c17.3-41 42.1-77.8 73.7-109.4 31.6-31.6 68.4-56.4 109.3-73.8 42.3-17.9 87.4-27 133.8-27 46.5 0 91.5 9.1 133.8 27a341.5 341.5 0 0 1 109.3 73.8c9.9 9.9 19.2 20.4 27.8 31.4l-60.2 47a8 8 0 0 0 3 14.1l175.6 43c5 1.2 9.9-2.6 9.9-7.7l.8-180.9c-.1-6.6-7.8-10.3-13-6.2z"></path></svg></i></button>
                            </div>
                        </div>
                    </div>
                    <div class="row mt-4 justify-content-center">
                        <div class="fa col-10 p-0">開通密碼</div>
                    </div>
                    <div class="row  justify-content-center mt-2 mb-2">
                        <input  class="col-10" type="text" v-model="openPassword" :disabled="!shouldDisableButton" placeholder="請輸入開通密碼" style="background-color: rgb(234, 235, 235);">
                    </div>
                </div>
                <div class="row justify-content-center mt-2 ">
                    <button type="button" class="btn btn-primary col-10 mt-5 py-3" @click="openAccount">下一步</button>
                </div>
            </div>

            <!-- 軍人 -->
            <div v-if="part3_1" class="row bg-white pb-5">
                <div class="row mt-1 justify-content-center">
                    <div class="fa col-10 p-0">暱稱</div>
                </div>
                <div class="row justify-content-center mt-2">
                    <input class="col-10" type="text" v-model="userName" placeholder="請輸入您的暱稱">
                </div>
                <!-- <div class="row mt-3 justify-content-center">
                    <div class="fa col-10 p-0">性別</div>
                </div>
                <div class="row justify-content-center mt-2">
                    <div class="fa col-5 p-0">
                        <input type="radio" id="sex1" name="sex" :value="1" v-model="sex">
                        <label for="sex1" class="ms-2">男</label>
                    </div>
                    <div class="fa col-5 p-0">
                        <input type="radio" id="sex2" name="sex" :value="2" v-model="sex">
                        <label for="sex2" class="ms-2">女</label>
                    </div>
                    <select class="form-select" v-model="sex">
                        <option :value="1">男</option>
                        <option :value="2">女</option>
                    </select>
                </div> -->
                <div class="row mt-3 justify-content-center">
                    <div class="fa col-10 p-0">生日(請填民國年)</div>
                </div>
                <div class="row justify-content-center mt-2">
                    <!-- <input class="col-10" type="date" pattern="\d{4}-\d{2}-\d{2}" v-model="birthday" placeholder="YYYY-MM-DD" /> -->
                    <input type="text" id="birthday" class="flatpickr-datetimepicker col-10" style="height: 2.5rem;" placeholder="YYY-MM-DD" v-model="selectDateROC" autocomplete="off">
                </div>
                <div class="row mt-3 justify-content-center">
                    <div class="fa col-10 p-0">電子信箱</div>
                </div>
                <div class="row justify-content-center mt-2">
                    <input class="col-10" type="text" v-model="email" :disabled="!shouldDisableButtonStep3" placeholder="請輸入您的電子信箱">
                </div>
                <div class="row mt-3 justify-content-center">
                    <div class="fa col-10 p-0">登入密碼 <br/>
                        (登入密碼需12個字以上，須包含大小寫英文、數字、特殊符號；未來登入APP請用此密碼，而不是開通密碼)
                    </div>
                </div>
                <div class="row justify-content-center mt-2 row-pw">
                    <input class="col-10" :type="isPasswordVisible ? 'text' : 'password'" v-model="password" placeholder="請輸入您的登入密碼" maxlength="20">
                    <span class="toggle-pw" >
                        <img v-if="isPasswordVisible" src="@/assets/img/navy/openPassword.png" @click="isPasswordVisible = false" alt="Toggle Password" />
                        <img v-else src="@/assets/img/navy/hidePassword.png" @click="isPasswordVisible = true" alt="Toggle Password" />
                    </span>               
                 </div>
                <div class="row justify-content-center mt-2 row-pw">
                    <input class="col-10" :type="isPasswordVisible2 ? 'text' : 'password'" v-model="checkPassword" placeholder="請再次輸入您的登入密碼" maxlength="20">
                    <span class="toggle-pw" >
                        <img v-if="isPasswordVisible2" src="@/assets/img/navy/openPassword.png" @click="isPasswordVisible2 = false" alt="Toggle Password" />
                        <img v-else src="@/assets/img/navy/hidePassword.png" @click="isPasswordVisible2 = true" alt="Toggle Password" />
                    </span>      
                    
                </div>
                <div class="row mt-3 justify-content-center">
                    <div class="fa col-10 p-0">手機號碼</div>
                </div>
                <div class="row justify-content-center mt-2">
                    <input  class="col-6" type="text" v-model="phoneNumber" :disabled="!shouldDisableButtonStep3" placeholder="請輸入您的手機號碼">
                    <button type="button" class="btn btn-primary col-4" @click="sendResetAuthCode" :disabled="shouldDisableButtonBySendVC">{{sendOrResend}}<div v-if="shouldDisableButtonBySendVC">{{ formattedTimeBySendVC }}</div></button>
                </div>
                <div class="row mt-3 justify-content-center">
                    <div class="fa col-10 p-0">簡訊驗證碼</div>
                </div>
                <div class="row justify-content-center mt-2">
                    <input  class="col-6" type="text" v-model="SMSVerificationCode" :disabled="!shouldDisableButtonStep3" placeholder="請輸入簡訊驗證碼">
                    <button type="button" class="btn btn-primary col-4" @click="verify(3)">確認</button>
                </div>
                <!-- <div class="row justify-content-center align-items-center mt-3">
                    <input id="checkBox" class="col-3" type="checkbox" v-model="isAgree"/>
                    <label class="col-9">
                        我已閱讀並同意
                        <span style="color: orange;" @click="membershipModelOpen()">會員服務條款</span>
                        及
                        <span style="color: orange;" @click="privateProtectModelOpen()">隱私權保護政策</span>
                    </label>
                </div> -->
                <div class="row justify-content-center align-items-center mt-3">
                    <input id="checkBox" class="col-3" type="checkbox" v-model="isMemberAgree"/>
                    <label class="col-9">
                        我已閱讀並同意<span style="color: orange;" @click="membershipModelOpen()">會員服務條款</span>
                    </label>
                </div>
                <div class="row justify-content-center align-items-center mt-3">
                    <input id="checkBox" class="col-3" type="checkbox" v-model="isPrivateAgree"/>
                    <label class="col-9">
                        我已閱讀並同意<span style="color: orange;" @click="privateProtectModelOpen()">隱私權保護政策</span>
                    </label>
                </div>
                <div class="row justify-content-center align-items-center mt-3">
                    <input id="checkBox" class="col-3" type="checkbox" v-model="isPersonalAgree"/>
                    <label class="col-9">
                        我已閱讀並同意<span style="color: orange;" @click="personalModelOpen()">個人資料保護告知事項</span>
                    </label>
                </div>
                <div class="row justify-content-center mt-3">
                    <button type="button" class="btn btn-primary col-10 py-3" @click="step3_1" :disabled="shouldDisableButtonStep3">加入會員</button>
                </div>
            </div>

            <!-- 軍眷 -->
            <div v-if="part3_2" class="row bg-white pb-5">
                <div class="row mt-3 justify-content-center">
                    <div class="fa col-10 p-0">性別</div>
                </div>
                <div class="row justify-content-center mt-2">
                    <div class="fa col-5 p-0">
                        <input type="radio" id="sex1" name="sex" value=1 v-model="sex">
                        <label for="sex1" class="ms-2">男</label>
                    </div>
                    <div class="fa col-5 p-0">
                        <input type="radio" id="sex2" name="sex" value=2 v-model="sex">
                        <label for="sex2" class="ms-2">女</label>
                    </div>
                    <!-- <select class="form-select" v-model="sex">
                        <option :value="1">男</option>
                        <option :value="2">女</option>
                    </select> -->
                </div>
                <div class="row mt-2 justify-content-center">
                    <div class="fa col-10 p-0">姓名</div>
                </div>
                <div class="row justify-content-center mt-2">
                    <input class="col-10" type="text" v-model="userName" placeholder="請輸入您的姓名">
                </div>
                <div class="row mt-2 justify-content-center">
                    <div class="fa col-10 p-0">身分證字號</div>
                </div>
                <div class="row justify-content-center mt-2">
                    <input class="col-10" type="text" v-model="maskedId" placeholder="請輸入10碼身分證字號" @input="handleInput">
                </div>
                <div class="row mt-2 justify-content-center">
                    <div class="fa col-10 p-0">生日(請填民國年)</div>
                </div>
                <div class="row justify-content-center mt-2">
                    <!-- <input class="col-10" type="date" pattern="\d{4}-\d{2}-\d{2}" v-model="birthday" placeholder="YYYY-MM-DD" /> -->
                    <input type="text" id="birthday" class="flatpickr-datetimepicker col-10" style="height: 2.5rem;" placeholder="YYY-MM-DD" v-model="selectDateROC" autocomplete="off">
                </div>
                <div class="row mt-2 justify-content-center">
                    <div class="fa col-10 p-0">地址</div>
                </div>
                <div class="row justify-content-center mt-2">
                    <div class="row my-2">
                        <div class="col-5 pe-1">
                            <select class="form-select address-select" v-model="city" @change="cleanDistrict();">
                                <option value="" disabled selected>請選擇縣市</option>
                                <option v-for="(item, index) in cityList" :value="item.id" :key="index">{{ item.value }}</option>
                            </select>
                        </div>
                        <div class="col-7 ps-1">
                            <select class="form-select address-select" v-model="district">
                                <option value="" disabled selected>請選擇鄉鎮市區</option>
                                <option v-for="(item, index) in districtMap[city]" :value="item.id" :key="index">{{ item.value }}</option>
                            </select>
                        </div>
                    </div>
                    <div class="row">
                        <div class="col my-2">
                            <input type="text" id="recipient-address" class="form-control form-control-checkout" placeholder="請輸入完整地址" v-model="address">
                        </div>
                    </div>
                </div>
                <!-- <div class="row mt-2 justify-content-center">
                    <div class="fa col-10 p-0">電子信箱</div>
                </div>
                <div class="row justify-content-center mt-2">
                    <input class="col-10" type="text" v-model="email" placeholder="請輸入您的Email">
                </div> -->
                <div class="row mt-2 justify-content-center">
                    <div class="fa col-10 p-0">登入密碼 <br/>
                        (登入密碼需12個字以上，須包含大小寫英文、數字、特殊符號；未來登入APP請用此密碼，而不是開通密碼)
                    </div>
                </div>
                <div class="row justify-content-center mt-2 row-pw">
                    <input class="col-10" :type="isPasswordVisible ? 'text' : 'password'" v-model="password" placeholder="請輸入您的登入密碼" maxlength="20">
                    <span class="toggle-pw" >
                        <img v-if="isPasswordVisible" src="@/assets/img/navy/openPassword.png" @click="isPasswordVisible = false" alt="Toggle Password" />
                        <img v-else src="@/assets/img/navy/hidePassword.png" @click="isPasswordVisible = true" alt="Toggle Password" />
                    </span>               
                 </div>
                <div class="row justify-content-center mt-2 row-pw">
                    <input class="col-10" :type="isPasswordVisible2 ? 'text' : 'password'" v-model="checkPassword" placeholder="請再次輸入您的登入密碼" maxlength="20">
                    <span class="toggle-pw" >
                        <img v-if="isPasswordVisible2" src="@/assets/img/navy/openPassword.png" @click="isPasswordVisible2 = false" alt="Toggle Password" />
                        <img v-else src="@/assets/img/navy/hidePassword.png" @click="isPasswordVisible2 = true" alt="Toggle Password" />
                    </span>      
                    
                </div>
                <!-- 電子信箱 -->
                <div class="row mt-3 justify-content-center">
                    <div class="fa col-10 p-0">
                        電子信箱
                        <span class="ps-2" v-if="!shouldDisableButtonStep3EmailDependents">
                            <img src="@/assets/img/navy/CheckCircle.png" style="width: 1.5rem;padding-bottom: 4px;">
                            <span>已認證</span>
                        </span>
                    </div>
                </div>
                <div class="row justify-content-center mt-2">
                    <input  class="col-6" type="text" v-model="email" :disabled="!shouldDisableButtonStep3EmailDependents" placeholder="請輸入您的電子信箱">
                    <button type="button" class="btn btn-primary col-4" @click="sendResetAuthCodeEmailDependents" :disabled="shouldDisableButtonBySendVCEmailDependents">{{sendOrResendEmailDependents}}<div v-if="shouldDisableButtonBySendVCEmailDependents">{{ formattedTimeBySendVCEmailDependents }}</div></button>
                </div>
                <div class="row mt-3 justify-content-center">
                    <div class="fa col-10 p-0">電子信箱驗證碼</div>
                </div>
                <div class="row justify-content-center mt-2">
                    <input  class="col-6" type="text" v-model="EmailVerificationCode" :disabled="!shouldDisableButtonStep3EmailDependents" placeholder="請輸入電子信箱驗證碼">
                    <button type="button" class="btn btn-primary col-4" @click="verify(5)">確認</button>
                </div>
                <!-- 手機號碼 -->
                <div class="row mt-3 justify-content-center">
                    <div class="fa col-10 p-0">
                        手機號碼
                        <span class="ps-2" v-if="!shouldDisableButtonStep3SMSDependents">
                            <img src="@/assets/img/navy/CheckCircle.png" style="width: 1.5rem;padding-bottom: 4px;">
                            <span>已認證</span>
                        </span>
                    </div>
                </div>
                <div class="row justify-content-center mt-2">
                    <input  class="col-6" type="text" v-model="phoneNumber" :disabled="!shouldDisableButtonStep3SMSDependents" placeholder="請輸入您的手機號碼">
                    <button type="button" class="btn btn-primary col-4" @click="sendResetAuthCodeSMSDependents" :disabled="shouldDisableButtonBySendVC">{{sendOrResend}}<div v-if="shouldDisableButtonBySendVC">{{ formattedTimeBySendVC }}</div></button>
                </div>
                <div class="row mt-3 justify-content-center">
                    <div class="fa col-10 p-0">簡訊驗證碼</div>
                </div>
                <div class="row justify-content-center mt-2">
                    <input  class="col-6" type="text" v-model="SMSVerificationCode" :disabled="!shouldDisableButtonStep3SMSDependents" placeholder="請輸入簡訊驗證碼">
                    <button type="button" class="btn btn-primary col-4" @click="verify(6)">確認</button>
                </div>
                <div class="row justify-content-center align-items-center mt-3">
                    <input id="checkBox" class="col-3" type="checkbox" v-model="isMemberAgree"/>
                    <label class="col-9">
                        我已閱讀並同意<span style="color: orange;" @click="membershipModelOpen()">會員服務條款</span>
                    </label>
                </div>
                <div class="row justify-content-center align-items-center mt-3">
                    <input id="checkBox" class="col-3" type="checkbox" v-model="isPrivateAgree"/>
                    <label class="col-9">
                        我已閱讀並同意<span style="color: orange;" @click="privateProtectModelOpen()">隱私權保護政策</span>
                    </label>
                </div>
                <div class="row justify-content-center align-items-center mt-3">
                    <input id="checkBox" class="col-3" type="checkbox" v-model="isPersonalAgree"/>
                    <label class="col-9">
                        我已閱讀並同意<span style="color: orange;" @click="personalModelOpen()">個人資料保護告知事項</span>
                    </label>
                </div>
                <div class="row justify-content-center mt-3">
                    <button type="button" class="btn btn-primary col-10 py-3" @click="step3_2" :disabled="(shouldDisableButtonStep3EmailDependents && shouldDisableButtonStep3SMSDependents)">加入會員</button>
                </div>
            </div>

            <div v-if="part4" class="pb-5">
                <div class="row bg-white">
                    <div class="col-12 text-center mt-3" style="font-size: 1.5rem;color: orangered;">
                        歡迎加入服裝供售站會員
                    </div>
                    <div v-html="content" class="col-12 mt-2">
                        
                    </div>
                </div>
                <div v-if="false">
                    <div class="row mt-4 bg-white">
                        <div class="col-10 text-center mt-3" style="font-size: 1.5rem;">
                            登入眷屬名單
                        </div>
                        <button type="button" class="btn col-2" style="font-size: 2rem;">+</button>
                    </div>
                </div>
                <div class="row justify-content-center">
                    <button type="button" class="btn btn-primary col-10 mt-3 py-3" style="font-size: 1.5rem;" @click="toLogin">開始購物</button>
                </div>
            </div>
        </div>

        <!--membership terms service modal-->
        <div v-if="membershipModel" class="modal-background-text d-flex justify-content-center">
            <div class="modal-space-text">
            </div>
            <div class="terms-service-text">
                <div class="modal-header-text py-3">
                    <h5 class="title-font font-size-24"><b>訊息</b></h5>
                    <button type="button" class="btn-close me-3" aria-label="Close" @click="membershipModelOpen()" style="font-size: 1.5rem;"></button>
                </div>
                <div class="row mx-0 px-0 mb-3 terms-service-overflow">
                    <div class="col-12 px-2 d-flex justify-content-center">
                        <div class="px-3" v-html="membershipContent"></div>
                    </div>
                </div>
                <div class="modal-body text-center color-white font-size-24 mt-3 py-3 modal-footer-blue" @click="membershipModelOpen()">
                    我瞭解了
                </div>
            </div>
        </div>

        <!--private protect modal-->
        <div v-if="privateProtectModel" class="modal-background-text d-flex justify-content-center">
            <div class="modal-space-text">

            </div>
            <div class="terms-service-text">
                <div class="modal-body-text">
                    <div class="modal-header-text py-3">
                        <h5 class="title-font font-size-24"><b>訊息</b></h5>
                        <button type="button" class="btn-close me-3" aria-label="Close" @click="privateProtectModelOpen()" style="font-size: 1.5rem;"></button>
                    </div>
                    <div class="row mx-0 px-0 mb-3 terms-service-overflow">
                        <div class="col-12 px-2 d-flex justify-content-center">
                            <div class="px-3" v-html="privateProtectContent"></div>
                        </div>
                    </div>
                   <div class="modal-body text-center color-white font-size-24 mt-3 py-3 modal-footer-blue" @click="privateProtectModelOpen()">
                        我瞭解了
                    </div>
                </div>
            </div>
        </div>

        <!--personal modal-->
        <!-- 註冊用 easy modal -->
        <div v-if="personalModel" class="modal-background d-flex justify-content-center">
            <div class="modal-space">

            </div>
            <div class="modal-content-text">
                <div class="modal-header-text py-3">
                    <h5 class="title-font font-size-24"><b>訊息</b></h5>
                </div>
                <div v-if="userMemberType === 1" class="modal-body font-size-20 px-3 terms-service-overflow" v-html="personalContent">

                </div>
                <div v-else class="modal-body font-size-20 px-3 terms-service-overflow" v-html="personalContentDependents">

                </div>
                <div class="modal-body text-center color-white font-size-24 mt-3 py-3 modal-footer-blue" @click="personalModelOpen()">
                    我瞭解了
                </div>
            </div>
        </div>
    </LayoutWeb>
</template>

<script setup>
import { inject, ref, onMounted} from 'vue';
// import LayoutApp from '@/components/LayoutApp.vue';
import LayoutWeb from "@/components/LayoutWeb.vue";
import flatpickr from "flatpickr";
import "flatpickr/dist/flatpickr.css";
import { MandarinTraditional } from "flatpickr/dist/l10n/zh-tw.js"

const axios = inject('axios');
const router = inject('router');
const showErrorMessage = inject('showErrorMessage');
const showSuccessMessage = inject('showInfoMessage');
const isNetworkError = inject('isNetworkError');
const encrypt = inject('encrypt');
const decrypt = inject('decrypt');
// const shared = inject('shared');
const armyType = ref();//part1選擇的註冊身分
const accountNumber = ref(""); //個人代碼
const openPassword = ref("");//開通密碼
const sessId = ref("");
const checkCode = ref("");
const userMemberType = ref();//驗證身分後得到的註冊身分 !!以這個為主!!
const password = ref("");//密碼
const checkPassword = ref("");//確認密碼
const userName = ref("");//姓名
const userIdentity = ref("");//身分證字號
const sex = ref(1);//性別
const birthday = ref("");//生日
const email = ref("");//電子郵件
const phoneNumber = ref("");//手機號碼
const SMSVerificationCode = ref("");//簡訊驗證碼
const EmailVerificationCode = ref("");//Email驗證碼
const isMemberAgree = ref("");//同意會員條款按鈕
const isPrivateAgree = ref("");//同意隱私條款按鈕
const isPersonalAgree = ref("");//同意個人資料保護告知事項按鈕
const nowPage = ref("");//現在頁面返回鍵用
const shouldDisableButton = ref(true);//是否禁用下一步按鈕
const shouldDisableButtonStep3 = ref(true);//是否禁用加入會員按鈕
const shouldDisableButtonStep3EmailDependents = ref(true);//是否禁用加入會員按鈕
const shouldDisableButtonStep3SMSDependents = ref(true);//是否禁用加入會員按鈕
const isRun = ref(false);
const city = ref(0); //縣市
const district = ref(0); //鄉鎮市區
const address = ref(""); //詳細地址
const accountNumberTextMilitary = "(若 您尚未取得個人代碼，請向服務單位申辦)";
const accountNumberTextDependents = "(若 您尚未取得個人代碼，須請您的陸軍親友在APP設定眷屬，您將可收到邀請簡訊或電子郵件)";
const militaryMemberTypeList = ref([]);

//開通帳號
const openAccount = async() => {
    accountNumber.value = accountNumber.value.trim();
    openPassword.value = openPassword.value.trim();
    let err = "";
    if(accountNumber.value == "")err += "請輸入個人代碼\n";
    if(openPassword.value == "")err += "請輸入開通密碼\n";
    if(checkCode.value == "")err += "請輸入圖形驗證碼\n";
    if(err.length>0){
        showErrorMessage(err);
        return
    }
    if(isRun.value){
        return;
    }
    isRun.value=true;
    await axios.post("/api/public/member/registerCheck", {
        MilitaryNumber: accountNumber.value,
        MilitaryActivationPassword: openPassword.value,
        SessId: sessId.value,
        CheckCode: checkCode.value
    }).then((response) => {
        //console.log(response.data);
        const message = response.data.message;
        if (response.data.success) {
            showSuccessMessage("恭喜您，驗證成功，請按下方 \"下一步\" 按鈕輸入註冊資料。")
            //personalModelOpen();
            shouldDisableButton.value = false;
            userMemberType.value = response.data.memberType;
            armyType.value = response.data.memberType;
            militaryMemberTypeList.value = response.data.militaryMemberTypeList;
            window.localStorage.setItem('militaryMemberTypeList', JSON.stringify(militaryMemberTypeList.value));

            step2();
        }else{
            showErrorMessage(message);
        }
    }).catch((error) => {
        if (!isNetworkError(error)) {
            console.log("API請求失敗",error)
        }
    });
    isRun.value=false;
}

//步驟開關
let title = '註冊會員';
let part1 = ref(true);
let part2 = ref(false);
let part3_1 = ref(false);//軍人
let part3_2 = ref(false);//軍眷
let part4 = ref(false);

const step1 = (type) => {
    //part1 -> part2
    armyType.value = type
    part1.value = false;
    part2.value = true;
    nowPage.value = "part2"
    
    if (armyType.value == 1 || armyType.value == 2){
        title = "軍人註冊"
    } else {
        title = "軍眷註冊"
    }
}

//下一步
const step2 = ()=>{
    //part2 -> part3_1 || part3_2
    let err = "";

    if (militaryMemberTypeList.value.some(x => x === userMemberType.value)){
        title = "軍人註冊"
    } else if (userMemberType.value === 3) {
        title = "軍眷註冊"
    } else {
        title = "約聘人員註冊"
    }
   
    // if(armyType.value == "")err += "請輸入註冊身分\n";
    if(accountNumber.value == "")err += "請輸入個人代碼\n";
    if(err.length>0){
        showErrorMessage(err);
        return
    }   
    
    console.log(militaryMemberTypeList.value.some(x => x === armyType.value));
    //div顯示與關閉
    if (militaryMemberTypeList.value.some(x => x === armyType.value)){
        //軍人
        part1.value = false;
        part2.value = false;
        part3_1.value = true;
        nowPage.value = "part3_1";
    } else {
        //軍眷
        part1.value = false;
        part2.value = false;
        part3_2.value = true;
        nowPage.value = "part3_2";
    }

    setTimeout(() => {
		flatpickr("#birthday", {
			locale: MandarinTraditional,
			enableTime: false,
			time_24hr: true,
			disableMobile: true,
			formatDate: function(date) {
				var m = moment(date);
				return (m.year()-1911)+"/"+m.format("MM/DD");
			},
			onClose: function(selectedDates) {
				let s = "";
				if (selectedDates.length>0) {     
					s = moment(selectedDates[0]).format("YYYY/MM/DD");
				}
				birthday.value = s;
			},
			onOpen: function(selectedDates, dateStr, instance) {
				$(instance.currentYearElement).on("blur", function() {
					var y = parseInt(this.value);
					if (y < 1900) y = y + 1911;
					instance.changeYear(y);
				});
				setTimeout(() => {
					if (birthday.value) {
						instance.currentYearElement.value = moment(birthday.value).year() - 1911;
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

//寄送驗證碼-現役軍人
const sendOrResend = ref("發送驗證碼");//發送驗證碼的按鈕文字
const shouldDisableButtonBySendVC = ref(false)//發送驗證碼按鈕的停用
const sendResetAuthCode = async()=>{
    if(phoneNumber.value == ""){
        showErrorMessage("請輸入手機號碼");
        return;
    }
    if(email.value == ""){
        showErrorMessage("請輸入電子信箱");
        return;
    }
    var mobileReg = /^09[0-8]{1}[0-9]{1}[0-9]{1}\d{5}$/;
    if(!mobileReg.test(phoneNumber.value)){
        showErrorMessage("手機號碼格式錯誤");
        return;
    }
    const emailRegex = /^([a-zA-Z\d._%-]+@[a-zA-Z\d.-]+\.[a-zA-Z]{2,6})*$/;
    if(!emailRegex.test(email.value)){
        showErrorMessage("電子信箱格式錯誤");
        return;
    }

    try{
        //先更新Email
        const res = await axios.post("/api/public/member/updateEmail",{
            militaryNumber:accountNumber.value,
            email:email.value,
            phoneNumber: phoneNumber.value
        })
        if (res.data.success) {
            const response = await axios.post('/api/public/member/registerVerificationCode?MilitaryNumber='+accountNumber.value+'&PhoneNumber='+phoneNumber.value)
            const message = response.data.message;
            if (response.data.success) {
                showSuccessMessage("已用簡訊及電子信箱方式發出驗證碼，請在APP上填入驗證碼，謝謝。");
                sendOrResend.value = "重新發送";//改按鈕上文字
                shouldDisableButtonBySendVC.value = true;//停用寄送驗證碼的按鈕
                timerBySendVC = setInterval(countDownBySendVC,1000);//計時2分鐘

                //寫入判斷值，reload後可以回到第二頁
                window.localStorage.setItem('registerStep3', "yes");
                window.localStorage.setItem('userName', userName.value);
                window.localStorage.setItem('birthday', birthday.value);
                window.localStorage.setItem("memberType", userMemberType.value);

                var tempValue_101 = encrypt(accountNumber.value) + "(split)" + encrypt(email.value) + "(split)" + encrypt(password.value);
                var tempValue_102 = encrypt(checkPassword.value) + "(split)" + encrypt(phoneNumber.value);
                window.localStorage.setItem('uFormInfo', encrypt(tempValue_101));
                window.localStorage.setItem('sFormInfo', encrypt(tempValue_102));
            } else {
                console.log("registerVerificationCode 訊息")
                showErrorMessage(message);
            }
        } else {
            showErrorMessage(res.data.message);
        }
        // timer = setInterval(countDown,1000);
    } catch(error) {
        if (!isNetworkError(error)) {
            console.log("API請求失敗",error)
        }
    }
}

//寄送Email驗證碼-軍眷
const sendOrResendEmailDependents = ref("發送驗證碼");//發送驗證碼的按鈕文字
const shouldDisableButtonBySendVCEmailDependents = ref(false)//發送驗證碼按鈕的停用
const sendResetAuthCodeEmailDependents = async()=>{
    if(email.value == ""){
        showErrorMessage("請輸入電子信箱");
        return;
    }
    const emailRegex = /^([a-zA-Z\d._%-]+@[a-zA-Z\d.-]+\.[a-zA-Z]{2,6})*$/;
    if(!emailRegex.test(email.value)){
        showErrorMessage("電子信箱格式錯誤");
        return;
    }
    
    try{
        //先更新Email
        const res = await axios.post("/api/public/member/dependentsUpdateEmail",{
            militaryNumber:accountNumber.value,
            email:email.value,
            phoneNumber: phoneNumber.value
        })
        if (res.data.success) {
            const response = await axios.post('/api/public/member/registerVerificationCodeByEmail?MilitaryNumber='+accountNumber.value+'&Email='+email.value)
            const message = response.data.message;
            if (response.data.success) {
                showSuccessMessage("已用電子信箱方式發出驗證碼，請在APP上填入驗證碼，謝謝。");
                sendOrResendEmailDependents.value = "重新發送";//改按鈕上文字
                shouldDisableButtonBySendVCEmailDependents.value = true;//停用寄送驗證碼的按鈕
                timerBySendVCEmailDependents = setInterval(countDownBySendVCEmailDependents,1000);//計時2分鐘

                //寫入判斷值，reload後可以回到第二頁
                window.localStorage.setItem('registerStep3', "yes");
                window.localStorage.setItem('userName', userName.value);
                window.localStorage.setItem('sex', sex.value);
                window.localStorage.setItem('birthday', birthday.value);
                window.localStorage.setItem('city', city.value);
                window.localStorage.setItem('district', district.value);
                window.localStorage.setItem('address', address.value);
                window.localStorage.setItem("memberType", userMemberType.value);
                window.localStorage.setItem('maskedId', maskedId.value);

                var tempValue_101 = encrypt(accountNumber.value) + "(split)" + encrypt(email.value) + "(split)" + encrypt(password.value);
                var tempValue_102 = encrypt(checkPassword.value) + "(split)" + encrypt(phoneNumber.value);
                var tempValue_103 = encrypt(userIdentity.value) + "(split)" + encrypt(userName.value);
                window.localStorage.setItem('uFormInfo', encrypt(tempValue_101));
                window.localStorage.setItem('sFormInfo', encrypt(tempValue_102));
                window.localStorage.setItem('eFormInfo', encrypt(tempValue_103));
            } else {
                console.log("registerVerificationCode 訊息")
                showErrorMessage(message);
            }
        } else {
            showErrorMessage(res.data.message);
        }
        // timer = setInterval(countDown,1000);
    } catch(error) {
        if (!isNetworkError(error)) {
            console.log("API請求失敗",error)
        }
    }
}

//寄送簡訊驗證碼-軍眷
// const sendOrResendSMSDependents = ref("發送驗證碼");//發送驗證碼的按鈕文字
// const shouldDisableButtonBySendVCSMSDependents = ref(false)//發送驗證碼按鈕的停用
const sendResetAuthCodeSMSDependents = async()=>{
    if(phoneNumber.value == ""){
        showErrorMessage("請輸入手機號碼");
        return;
    }
    var mobileReg = /^09[0-8]{1}[0-9]{1}[0-9]{1}\d{5}$/;
    if(!mobileReg.test(phoneNumber.value)){
        showErrorMessage("手機號碼格式錯誤");
        return;
    }

    try{
        //先更新Email
        const res = await axios.post("/api/public/member/dependentsUpdatePhoneNumber",{
            militaryNumber:accountNumber.value,
            email:email.value,
            phoneNumber: phoneNumber.value
        })
        if (res.data.success) {
            const response = await axios.post('/api/public/member/registerVerificationCodeByPhoneNumber?MilitaryNumber='+accountNumber.value+'&PhoneNumber='+phoneNumber.value)
            const message = response.data.message;
            if (response.data.success) {
                showSuccessMessage("已用簡訊方式發出驗證碼，請在APP上填入驗證碼，謝謝。");
                sendOrResend.value = "重新發送";//改按鈕上文字
                shouldDisableButtonBySendVC.value = true;//停用寄送驗證碼的按鈕
                timerBySendVC = setInterval(countDownBySendVC,1000);//計時2分鐘

                //寫入判斷值，reload後可以回到第二頁
                window.localStorage.setItem('registerStep3', "yes");
                window.localStorage.setItem('userName', userName.value);
                window.localStorage.setItem('sex', sex.value);
                window.localStorage.setItem('birthday', birthday.value);
                window.localStorage.setItem("memberType", userMemberType.value);
                window.localStorage.setItem('city', city.value);
                window.localStorage.setItem('district', district.value);
                window.localStorage.setItem('address', address.value);
                window.localStorage.setItem('maskedId', maskedId.value);

                var tempValue_101 = encrypt(accountNumber.value) + "(split)" + encrypt(email.value) + "(split)" + encrypt(password.value);
                var tempValue_102 = encrypt(checkPassword.value) + "(split)" + encrypt(phoneNumber.value);
                var tempValue_103 = encrypt(userIdentity.value) + "(split)"+ encrypt(userName.value);
                window.localStorage.setItem('uFormInfo', encrypt(tempValue_101));
                window.localStorage.setItem('sFormInfo', encrypt(tempValue_102));
                window.localStorage.setItem('eFormInfo', encrypt(tempValue_103));
            } else {
                console.log("registerVerificationCodeByPhoneNumber 訊息")
                showErrorMessage(message);
            }
        } else {
            showErrorMessage(res.data.message);
        }
        // timer = setInterval(countDown,1000);
    } catch(error) {
        if (!isNetworkError(error)) {
            console.log("API請求失敗",error)
        }
    }
}

//簡訊驗證按鈕到計時2分鐘
let timerBySendVC;//計時2分鐘的計時器
let countdownTimeBySendVC = 120; //計時2分鐘
const formattedTimeBySendVC = ref([]);//顯示在畫面的時間
const countDownBySendVC = ()=>{
    const minutes = Math.floor(countdownTimeBySendVC / 60);
    const seconds = countdownTimeBySendVC % 60;
    formattedTimeBySendVC.value = `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
    countdownTimeBySendVC--;
    if (countdownTimeBySendVC < 0) {
        shouldDisableButtonBySendVC.value = false;
        clearInterval(timerBySendVC); 
        sendOrResend.value = "發送驗證碼";
    }
}

//Email驗證按鈕到計時2分鐘
let timerBySendVCEmailDependents;//計時2分鐘的計時器
let countdownTimeBySendVCEmailDependents = 120; //計時2分鐘
const formattedTimeBySendVCEmailDependents = ref([]);//顯示在畫面的時間
const countDownBySendVCEmailDependents = ()=>{
    const minutes = Math.floor(countdownTimeBySendVCEmailDependents / 60);
    const seconds = countdownTimeBySendVCEmailDependents % 60;
    formattedTimeBySendVCEmailDependents.value = `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
    countdownTimeBySendVCEmailDependents--;
    if (countdownTimeBySendVCEmailDependents < 0) {
        shouldDisableButtonBySendVCEmailDependents.value = false;
        clearInterval(timerBySendVCEmailDependents); 
        sendOrResendEmailDependents.value = "發送驗證碼";
    }
}

/** 驗證碼確認
 * type:
 *  3: 軍人註冊，需檢查電子信箱和手機號碼
 *  5: 軍眷註冊，只需檢查電子信箱
 *  6: 軍眷註冊，只需檢查手機號碼
 */
const verify = async(type)=>{
    var mobileReg = /^09[0-8]{1}[0-9]{1}[0-9]{1}\d{5}$/;
    const emailRegex = /^([a-zA-Z\d._%-]+@[a-zA-Z\d.-]+\.[a-zA-Z]{2,6})*$/;
    try{
        if(type === 3){
            if(phoneNumber.value == ""){
                showErrorMessage("請輸入手機號碼");
                return;
            }
            if(email.value == ""){
                showErrorMessage("請輸入電子信箱");
                return;
            }
            if(!mobileReg.test(phoneNumber.value)){
                showErrorMessage("手機號碼格式錯誤");
                return;
            }
            if(!emailRegex.test(email.value)){
                showErrorMessage("電子信箱格式錯誤");
                return;
            }
        } else if(type === 5) {
            if(email.value == ""){
                showErrorMessage("請輸入電子信箱");
                return;
            }
            if(!emailRegex.test(email.value)){
                showErrorMessage("電子信箱格式錯誤");
                return;
            }
        } else if(type === 6) {
            if(phoneNumber.value == ""){
                showErrorMessage("請輸入手機號碼");
                return;
            }
            if(!mobileReg.test(phoneNumber.value)){
                showErrorMessage("手機號碼格式錯誤");
                return;
            }
        }        

        let code = type === 5 ? EmailVerificationCode.value : SMSVerificationCode.value;
        const response = await axios.get('/api/public/member/checkVerificationCode?user='+accountNumber.value+'&code='+code+'&type='+type)
        const message = response.data.message;
        if (response.data.success) {
            if (type === 3){
                shouldDisableButtonStep3.value = false;
                window.localStorage.setItem('shouldDisableButtonStep3', shouldDisableButtonStep3.value.toString());
            } else if (type === 5){
                shouldDisableButtonStep3EmailDependents.value = false;
                window.localStorage.setItem('shouldDisableButtonStep3EmailDependents', shouldDisableButtonStep3EmailDependents.value.toString());
            } else if (type === 6){
                shouldDisableButtonStep3SMSDependents.value = false;
                window.localStorage.setItem('shouldDisableButtonStep3SMSDependents', shouldDisableButtonStep3SMSDependents.value.toString());
            }
            showSuccessMessage(message);
        }else{
            showErrorMessage(message);
        }
    } catch(error) {
        if (!isNetworkError(error)) {
            console.log("API請求失敗",error)
        }
    }
}

//軍人-加入會員
const step3_1 = async()=>{
    let err = "";
    if(userName.value == "")err += "請輸入暱稱\n";
    //if(sex.value < 1 || sex.value > 2)err += "請輸入性別\n";
    if(birthday.value == "")err += "請輸入生日\n";
    if(email.value == "")err += "請輸入電子信箱\n";
    if(password.value == "" || checkPassword.value == "")err += "請輸入登入密碼\n";
    if(password.value != checkPassword.value) err += "輸入的密碼不同\n";
    if(phoneNumber.value == "")err += "請輸入手機號碼\n";

    if(isMemberAgree.value == "")err += "請詳閱會員服務條款，同意後請在下方打勾。\n";
    if(isPrivateAgree.value == "")err += "請詳閱隱私權保護政策，同意後請在下方打勾。\n";
    if(isPersonalAgree.value == "")err += "請詳閱個人資料保護告知事項，同意後請在下方打勾。\n";
    // if(isPersonalAgree.value == false)err += "請詳閱並同意個人資料保護告知事項。\n";
    //判斷手機號碼跟簡訊驗證碼

    var mobileReg = /^09[0-8]{1}[0-9]{1}[0-9]{1}\d{5}$/;
    if(!mobileReg.test(phoneNumber.value))err += "手機號碼格式錯誤。\n";

    const emailRegex = /^([a-zA-Z\d._%-]+@[a-zA-Z\d.-]+\.[a-zA-Z]{2,6})*$/;
    if(!emailRegex.test(email.value))err += "電子信箱格式錯誤。\n";

    if(err.length>0){
        showErrorMessage(err);
        return
    }
    if(isRun.value){
        return;
    }
    isRun.value=true;
    try{
        const response = await axios.post("/api/public/member/registerUser",{
            militaryNumber:accountNumber.value,
            userName:userName.value,
            // sex:sex.value,
            birthday:birthday.value,
            email:email.value,
            password:password.value,
            checkPassword:checkPassword.value,
            phoneNumber:phoneNumber.value,
            memberType:userMemberType.value
        })
        const message = response.data.message;
        if (response.data.success) {
            showSuccessMessage(message);
            title = '註冊完成';
            part3_1.value = false;
            part4.value = true;
            nowPage.value = "part4";

            clearLocalStorage();
        } else {
            showErrorMessage(message);
        }
    } catch(error) {
        if (!isNetworkError(error)) {
            console.log("API請求失敗",error)
        }
    }
    isRun.value=false;
}

//軍眷-加入會員
const step3_2 = async()=>{
    let err = "";
    console.log(sex.value);
    if(userName.value == "")err += "請輸入姓名\n";
    if(birthday.value == "")err += "請輸入生日\n";
    if(password.value == "" || checkPassword.value == "")err += "請輸入登入密碼\n";
    if(password.value != checkPassword.value) err += "輸入的密碼不同\n";
    if(city.value == 0 || district.value == 0 || address.value === "")err += "請輸入地址\n";
    if(isMemberAgree.value == "")err += "請詳閱會員服務條款，同意後請在下方打勾。\n";
    if(isPrivateAgree.value == "")err += "請詳閱隱私權保護政策，同意後請在下方打勾。\n";
    if(isPersonalAgree.value == "")err += "請詳閱個人資料保護告知事項，同意後請在下方打勾。\n";

    if(userIdentity.value == "") {
        err += "請輸入身分證字號\n";
    } 
    else {
        await validateIdNumber();
        if(isValid == false) err += "身分證字號格式不符"
    }

    if(shouldDisableButtonStep3EmailDependents.value && shouldDisableButtonStep3SMSDependents.value){
        err += "手機號碼或是電子信箱，請擇一填寫驗證\n"
    } 
    if (!shouldDisableButtonStep3EmailDependents.value){
        const emailRegex = /^([a-zA-Z\d._%-]+@[a-zA-Z\d.-]+\.[a-zA-Z]{2,6})*$/;
        if(!emailRegex.test(email.value))err += "電子信箱格式錯誤。\n";
    } 
    if (!shouldDisableButtonStep3SMSDependents.value){
        var mobileReg = /^09[0-8]{1}[0-9]{1}[0-9]{1}\d{5}$/;
        if(!mobileReg.test(phoneNumber.value))err += "手機號碼格式錯誤。\n";
    }

    if(err.length>0){
        showErrorMessage(err);
        return
    }
    if(isRun.value){
        return;
    }
    isRun.value=true;
    try{
        const response = await axios.post("/api/public/member/registerDependentsUser",{
            militaryNumber:accountNumber.value,
            userName:userName.value,
            sex:sex.value,
            birthday:birthday.value,
            email:email.value,
            password:password.value,
            checkPassword:checkPassword.value,
            phoneNumber:phoneNumber.value,
            memberType:userMemberType.value,
            address: address.value,
            cityId: city.value,
            areaId: district.value,
            identity: userIdentity.value
        })
        const message = response.data.message;
        if (response.data.success) {
            showSuccessMessage(message);
            title = '註冊完成';
            part3_2.value = false;
            part4.value = true;
            nowPage.value = "part4";

            clearLocalStorage();
        } else {
            showErrorMessage(message);
        }
    } catch(error) {
        if (!isNetworkError(error)) {
            console.log("API請求失敗",error)
        }
    }
    isRun.value=false;
}

//返回按鈕
const returnPage = ()=>{
    if(nowPage.value === ""){
        window.history.back();
        clearLocalStorage();
        
    }
    if(nowPage.value === "part2"){
        part1.value = true;
        part2.value = false;
        nowPage.value = ""
        title = "會員註冊"

        //個人代碼 通關密碼 圖形驗證碼 清空
        shouldDisableButton.value = true;
        userMemberType.value = 0;
        accountNumber.value = "";
        openPassword.value = "";
        checkCode.value = "";
        reloadCaptcha();
    }
    if(nowPage.value === "part3_1" || nowPage.value === "part3_2"){
        part2.value = true;
        part3_1.value = false;
        part3_2.value = false;
        nowPage.value = "part2"
        reloadCaptcha();
    }
    if(nowPage.value === "part4"){
        toLogin();
    }
}

//註冊完成文案
const content = ref("");
let getData = async()=>{
    try {
        const response = await axios.get('/api/public/member/getRegistrationComplete');
        if (response.data.success) {
            content.value = response.data.content;
        } else {
            showErrorMessage(response.data.message);
        }
    } catch(error) {
        if (!isNetworkError(error)) {
            console.error('API 請求失敗', error);
        }
    }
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

const cleanDistrict = () => {
    district.value = null;
}

//會員條款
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

//隱私條款
const privateProtectModel = ref(false);
let privateProtectModelOpen = async()=>{
    privateProtectModel.value = !privateProtectModel.value;
}
const privateProtectContent = ref("");
let getPrivateProtectData = async()=>{
    try{
        const response = await axios.get('/api/public/member/privacy');
        privateProtectContent.value = response.data.content;
    } catch(error) {
        if (!isNetworkError(error)) {
            console.error('API請求失敗', error);
        }
    }
}

//個人資料保護告知事項
const personalModel = ref(false);
let personalModelOpen = async()=>{
    personalModel.value = !personalModel.value;
}

const personalContent = ref("");
let getPersonalData = async()=>{
    try{
        const response = await axios.get('/api/public/member/getNotice?type=notice');
        personalContent.value = response.data.content;
    } catch(error) {
        if (!isNetworkError(error)) {
            console.error('API請求失敗', error);
        }
    }
}

const personalContentDependents = ref("");
let getPersonalDataDependents = async()=>{
    try{
        const response = await axios.get('/api/public/member/getNotice?type=noticeDependents');
        personalContentDependents.value = response.data.content;
    } catch(error) {
        if (!isNetworkError(error)) {
            console.error('API請求失敗', error);
        }
    }
}

let isValid = false;
const validateIdNumber = () => {
    // 身分證字號正規表達式（僅檢查格式，不檢查真實性）
    console.log("進入身分證驗證");
    const regex = /^[A-Z][12]\d{8}$/;
    if (regex.test(userIdentity.value)) {
        const letterToNumber = {
            A: [1, 0], B: [1, 1], C: [1, 2], D: [1, 3], E: [1, 4],
            F: [1, 5], G: [1, 6], H: [1, 7], I: [3, 4], J: [1, 8],
            K: [1, 9], L: [2, 0], M: [2, 1], N: [2, 2], O: [3, 5],
            P: [2, 3], Q: [2, 4], R: [2, 5], S: [2, 6], T: [2, 7],
            U: [2, 8], V: [2, 9], W: [3, 2], X: [3, 0], Y: [3, 1], Z: [3, 3]
        };

        //取得英文字母轉成數字 A => [1, 0]
        const firstNumber = letterToNumber[userIdentity.value.charAt(0)];
        //取得英文字母後 8碼數字 [1,2,3,4,5,6,7,8]
        const idNumbers = Array.from(userIdentity.value.substring(1, 9), Number);
        //陣列相加 [1,0,1,2,3,4,5,6,7,8]
        const resultArray = firstNumber.concat(idNumbers);
        // 取得最後一碼 (檢查碼)
        const checkDigit = userIdentity.value[userIdentity.value.length - 1];
        const weightedNumbers = [1, 9, 8, 7, 6, 5, 4, 3, 2, 1];
        
        let sumTemp = 0
        for(let i = 0 ; i < resultArray.length ; i++){
            sumTemp += resultArray[i] * weightedNumbers[i];
        }
        if (checkDigit == 0) {
            isValid = sumTemp % 10 === 0;
        } else {
            isValid = (10 - sumTemp % 10).toString() === checkDigit; 
        }
    } else {
        isValid = false;
    }
};

const showMaskedId = ref(false);
const maskedId = ref("");

const handleInput = () => {
    userIdentity.value = maskedId.value;
    // console.log("userIdentity.value",userIdentity.value);
    // console.log("before maskedId.value",maskedId.value);
    showMaskedId.value = true;
    // 將前三碼和後三碼保留，其他隱碼
    if(userIdentity.value.length == 10){
        maskedId.value =
            userIdentity.value.substring(0, 3) +
            "*".repeat(userIdentity.value.length - 6) +
            userIdentity.value.substring(userIdentity.value.length-3, userIdentity.value.length);
    }
    // console.log("after maskedId.value",maskedId.value);
};

const toLogin = () => {
    router.push({name:"login"});
};

const selectDateROC = ref();
onMounted(()=>{
    reloadCaptcha();
    getMembershipData();
    getPrivateProtectData();
    getPersonalData();
    getPersonalDataDependents();
    getData();
    getCityArea();
    var checkRegisterSetp3 = window.localStorage.getItem('registerStep3');
    if (checkRegisterSetp3 != null && checkRegisterSetp3 !== 'undefined') {
        if (checkRegisterSetp3 == "yes") {
            var _userName = window.localStorage.getItem('userName');
            if (_userName != null && _userName !== 'undefined'){
                userName.value = _userName;
            }
            var _sex = window.localStorage.getItem('sex');
            if (_sex != null && _sex !== 'undefined'){
                sex.value = _sex;
            }
            var _birthday = window.localStorage.getItem('birthday');
            if (_birthday != null && _birthday !== 'undefined'){
                selectDateROC.value = _birthday;
                birthday.value = _birthday;
            }
            var _city = window.localStorage.getItem('city');
            if (_city != null && _city !== 'undefined'){
                city.value = _city;
            }
            var _district = window.localStorage.getItem('district');
            if (_district != null && _district !== 'undefined'){
                district.value = _district;
            }
            var _address = window.localStorage.getItem('address');
            if (_address != null && _address !== 'undefined'){
                address.value = _address;
            }
            var _userMemberType = window.localStorage.getItem('memberType');
            if (_userMemberType != null && _userMemberType !== 'undefined'){
                userMemberType.value = parseInt(_userMemberType, 10);
                armyType.value = parseInt(_userMemberType, 10);
            }
            var _maskedId = window.localStorage.getItem('maskedId');
            if (_maskedId != null && _maskedId !== 'undefined'){
                maskedId.value = _maskedId;
            }

            var _uInfo = window.localStorage.getItem('uFormInfo');
            if (_uInfo != null && _uInfo !== 'undefined'){
                _uInfo = decrypt(_uInfo);
                if (_uInfo.includes("(split)")) {
                    var uInfo = _uInfo.split("(split)");

                    if (uInfo.length >= 3) {
                        accountNumber.value = decrypt(uInfo[0]);
                        email.value = decrypt(uInfo[1]);
                        password.value = decrypt(uInfo[2]);
                    } else {
                        console.error("解密錯誤: uInfo 格式不正確", _uInfo);
                    }
                } else {
                    console.error("解密錯誤: 沒有找到 (split) 分隔符", _uInfo);
                }
            }

            var _sInfo = window.localStorage.getItem('sFormInfo');
            if (_sInfo != null && _sInfo !== 'undefined'){
                _sInfo = decrypt(_sInfo);

                if (_sInfo.includes("(split)")) {
                    var sInfo = _sInfo.split("(split)");

                    if (sInfo.length >= 2) {
                        checkPassword.value = decrypt(sInfo[0]);
                        phoneNumber.value = decrypt(sInfo[1]);
                    } else {
                        console.error("解密錯誤: sInfo 格式不正確", _sInfo);
                    }
                } else {
                    console.error("解密錯誤: 沒有找到 (split) 分隔符", _sInfo);
                }
            }

            var _eInfo = window.localStorage.getItem('eFormInfo');
            if (_eInfo != null && _eInfo !== 'undefined'){
                _eInfo = decrypt(_eInfo);
                var eInfo = _eInfo.split("(split)");
                // console.log("eInfo:" + eInfo);
                userIdentity.value = decrypt(eInfo[0]);
            }
            var _shouldDisableButtonStep3 = window.localStorage.getItem('shouldDisableButtonStep3');
            if (_shouldDisableButtonStep3 != null && _shouldDisableButtonStep3 !== 'undefined'){
                shouldDisableButtonStep3.value = _shouldDisableButtonStep3 === 'true';
            }
            var _shouldDisableButtonStep3EmailDependents = window.localStorage.getItem('shouldDisableButtonStep3EmailDependents');
            if (_shouldDisableButtonStep3EmailDependents != null && _shouldDisableButtonStep3EmailDependents !== 'undefined'){
                shouldDisableButtonStep3EmailDependents.value = _shouldDisableButtonStep3EmailDependents === 'true';
                console.log("shouldDisableButtonStep3EmailDependents.value:", shouldDisableButtonStep3EmailDependents.value)
            }
            var _shouldDisableButtonStep3SMSDependents = window.localStorage.getItem('shouldDisableButtonStep3SMSDependents');
            if (_shouldDisableButtonStep3SMSDependents != null && _shouldDisableButtonStep3SMSDependents !== 'undefined'){
                shouldDisableButtonStep3SMSDependents.value = _shouldDisableButtonStep3SMSDependents === 'true';
            }
            var _militaryMemberTypeList = window.localStorage.getItem('militaryMemberTypeList');
            if (_militaryMemberTypeList != null && _militaryMemberTypeList !== 'undefined'){
                militaryMemberTypeList.value = JSON.parse(_militaryMemberTypeList);
            }

            step2();
        }
    }
});

const reloadCaptcha = () => {
    axios.get('/captcha/gen/register').then(res => {   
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
const isPasswordVisible = ref(false);
const isPasswordVisible2 = ref(false);

const clearLocalStorage = () => {
    window.localStorage.removeItem('registerStep3');
    window.localStorage.removeItem('militaryNumber');
    window.localStorage.removeItem('userName');
    window.localStorage.removeItem('sex');
    window.localStorage.removeItem('birthday');
    window.localStorage.removeItem('email');
    window.localStorage.removeItem('password');
    window.localStorage.removeItem('checkPassword');
    window.localStorage.removeItem('phoneNumber');
    window.localStorage.removeItem('city');
    window.localStorage.removeItem('district');
    window.localStorage.removeItem('address');
    window.localStorage.removeItem('memberType');
    window.localStorage.removeItem('userIdentity');
    window.localStorage.removeItem('maskedId');
    window.localStorage.removeItem('uFormInfo');
    window.localStorage.removeItem('sFormInfo');
    window.localStorage.removeItem('eFormInfo');
    window.localStorage.removeItem('shouldDisableButtonStep3');
    window.localStorage.removeItem('shouldDisableButtonStep3EmailDependents');
    window.localStorage.removeItem('shouldDisableButtonStep3SMSDependents');
    window.localStorage.removeItem('militaryMemberTypeList');
}

</script>
<style scoped>
input{
    background-color: rgb(234, 235, 235);
}
#checkBox{
    width: 1rem;
    height: 1rem;
}
.container{
    background-color:rgb(234, 235, 235);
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
    right: 60px;
    padding: 0;
    background-color: transparent;
}
.toggle-pw img {
    max-height: 25px;
    max-width: 20px;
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

.modal-background {
	position:absolute;
	top: 0;
	left: 0;
	right: 0;
	bottom: 0;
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

.modal-footer-blue {
    background-color: #2B897B;
}

.modal-body{
    font-family: Noto Sans;
    letter-spacing: 0em;
}

.address-select {
    border: var(--bs-border-width) solid var(--bs-body-color);
}
</style>