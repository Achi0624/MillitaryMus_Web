<template>
	<LayoutWeb active=0 footBarType="100" showBg="1" :showBack=true>
        <h1 class="fa ms-3">會員登入</h1>
        <div class="container">
            <div class="p-3">
                <div class="">
                    <label for="account" class="form-label fa">帳號</label>
                    <input type="text" class="form-control" id="account" autocomplete="off" placeholder="請輸入帳號" v-model="userForm.Email">
                </div>
                <div class="mb-2 form-check pagination justify-content-end">
                    <input type="checkbox" class="form-check-input" id="checkMe" v-model="checkMe">
                    <label class="form-check-label" for="checkMe">記住我</label>
                </div>
                <div class="mb-2">
                    <label for="account" class="form-label fa">密碼</label>
                    <input type="password" class="form-control" id="account" autocomplete="off" placeholder="請輸入密碼" v-model="userForm.Password">
                </div>
                <div class="pagination justify-content-end">
                </div>
                <div class="d-grid gap-2 mt-3">
                    <button type="button" class="btn btn-primary" @click="login">登入</button>
                    <button v-if="showRegister" class="btn btn-success" @click="register">啟用生物辨識</button>
                    <button v-if="showCancelRegister" class="btn btn-danger col mt-1" @click="requestDevUnregister">停用生物辨識</button>
                    <button v-if="showCancelRegister" type="button" class="btn btn-dark" @click="registerLogin">指紋/臉部登入</button>
                </div>
            </div>
        </div>
    </LayoutWeb>
</template>

<script setup>
import LayoutWeb from "@/components/LayoutWeb.vue";
import {  ref,inject, onMounted} from 'vue';
const showErrorMessage = inject('showErrorMessage');
const axios = inject('axios');
const isNetworkError = inject('isNetworkError');
const isRun = ref(false);
//const config = inject('config');
const userForm = ref({
    "Email":"",
    "Password":""
})
const showRegister = ref(false);
const showCancelRegister = ref(false);
const checkMe = ref(false);
const login = ()=>{
    if(checkMe){
        setCookie();
    }
    var err = "";
    if(userForm.value.Email == "") err += "請輸入帳號\n";
    if(userForm.value.Password == "") err += "請輸入密碼\n";
    if(err.length > 0){
        showErrorMessage(err);
        return;
    }
    if(isRun.value){
        return;
    }
    isRun.value=true;    
    axios.post('/api/public/member/apiLogin', userForm.value).then(res => res.data).then(json => {
            if (json.code != 0) {
                showErrorMessage(json.message);
                return;
            }
        }).catch(function (error) {
            if (!isNetworkError(error)) {
            console.log(error);
            }
        }).finally(function () {
            isRun.value=false;
        });


}
const register = ()=>{
    try {   
        window.armyECApp.register("token");
        
    }catch (error) {
        if (!isNetworkError(error)) {
      console.log(error)
      }
    }
}
const requestDevUnregister = ()=>{
    try {
        window.armyECApp.reqDevUnregister();
        location.reload();
    }catch(error){
        if (!isNetworkError(error)) {
        showErrorMessage("生物識別登入發生異常");
        }
    }
}
const registerLogin = ()=>{
    try {
        window.armyECApp.reqDevLogin();
    }catch(error){
        if (!isNetworkError(error)) {
        showErrorMessage("生物識別登入發生異常");
        }
    }
}
const setCookie = ()=>{
    var exp = new Date();
    exp.setTime(exp.getTime() + 30 * 24 * 60 * 60 * 1000);
    document.cookie = "cookie_email =" + userForm.value.Email +";expires=" + exp.toGMTString();

}
const getCookie = ()=>{
    let name = "cookie_email" + "=";
    let decodedCookie = decodeURIComponent(document.cookie);
    let ca = decodedCookie.split(';');
    for(let i = 0; i <ca.length; i++) {
        let c = ca[i];
        while (c.charAt(0) == ' ') {
           
        c = c.substring(1);
        
        }
        if (c.indexOf(name) == 0) {
            var email = c.substring(name.length, c.length);
            if(email == ""){
                userForm.value.Email = "";
                checkMe.value = false;
                return;
            }
            checkMe.value = true;
        }
    }
}
onMounted(() => {
    if(window.armyECApp != null){
        if(window.armyECApp.reqDevHasRegistered()){
        showCancelRegister.value = true;
    }else{
        showRegister.value = true;
    }
    }
    getCookie()
});
</script>
