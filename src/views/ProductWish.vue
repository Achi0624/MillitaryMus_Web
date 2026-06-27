<template>
    <LayoutWeb :active="4" pageTitle="心願商品" :showGoBack="true">
        <div class="page">
            <div class="px-3 py-3 mb-2 bg-white">
                <div class="row mx-0 align-items">
                    <div class="col-12 p-0 t16b">
                        <span style="color: #FD5D5DE5">*</span>商品名稱/說明
                    </div>
                </div>
                <div class="row mx-0 my-2">
                    <textarea class="form-control" cols="5" rows="5" placeholder="輸入內容" v-model="form.content" maxlength="500"></textarea>
                </div>

                <div class="row mx-0 align-items">
                    <div class="col-12 p-0 t16b">
                        最高接受價格
                    </div>
                </div>
                <div class="row mx-0 mt-2 mb-3">
                    <div class="col-11 p-0">
                        <input type= "text" class="form-control" placeholder="輸入內容" maxlength="9" v-model="form.highestAcceptedPrice"/>
                    </div>
                    <div class="col-1 d-flex align-items t16b">
                        元
                    </div>
                </div>

                <div class="g-recaptcha mb-2 mt-2">
                    <div class="input-group">
                        <input type="text" autocomplete="off" class="form-control" alt="請輸入圖形驗證碼" title="請輸入圖形驗證碼" placeholder="請輸入圖形驗證碼" v-model="form.checkCode" />
                        <img class="captchaImage" :src="'/captcha/img/' + sessId" />
                        <button class="btn btn-primary" type="button" alt="重新取得驗證碼" title="重新取得驗證碼" @click="reloadCaptcha"><i class="anticon anticon-reload"><svg viewBox="64 64 896 896" class="" data-icon="reload" width="1em" height="1em" fill="currentColor" aria-hidden="true" focusable="false"><path d="M909.1 209.3l-56.4 44.1C775.8 155.1 656.2 92 521.9 92 290 92 102.3 279.5 102 511.5 101.7 743.7 289.8 932 521.9 932c181.3 0 335.8-115 394.6-276.1 1.5-4.2-.7-8.9-4.9-10.3l-56.7-19.5a8 8 0 0 0-10.1 4.8c-1.8 5-3.8 10-5.9 14.9-17.3 41-42.1 77.8-73.7 109.4A344.77 344.77 0 0 1 655.9 829c-42.3 17.9-87.4 27-133.8 27-46.5 0-91.5-9.1-133.8-27A341.5 341.5 0 0 1 279 755.2a342.16 342.16 0 0 1-73.7-109.4c-17.9-42.4-27-87.4-27-133.9s9.1-91.5 27-133.9c17.3-41 42.1-77.8 73.7-109.4 31.6-31.6 68.4-56.4 109.3-73.8 42.3-17.9 87.4-27 133.8-27 46.5 0 91.5 9.1 133.8 27a341.5 341.5 0 0 1 109.3 73.8c9.9 9.9 19.2 20.4 27.8 31.4l-60.2 47a8 8 0 0 0 3 14.1l175.6 43c5 1.2 9.9-2.6 9.9-7.7l.8-180.9c-.1-6.6-7.8-10.3-13-6.2z"></path></svg></i></button>
                    </div>
                </div>

                <div class="row mx-0">
                    <div class="col-6 px-0">
                        <button type="button" class="w-100 btn btn-outline-primary" @click="reset">重新填寫</button>
                    </div>
                    <div class="col-6 ps-2 pe-0">
                        <button type="button" class="w-100 btn btn-primary fw-semibold" @click="save">確認送出</button>
                    </div>
                </div>
            </div>

            <div class="border col p-1 bg-white" v-for="(value, key) in userWishList" :key="key">
                <div class="row mx-0">
                    <div class="col-8 align-items d-flex">
                        <div class="people"></div>
                        <span class="t16b">{{ value.nickname }}</span>
                    </div>
                    <div class="col-4 align-items d-flex">
                        <span class="t14t">{{  momentFormatMinguo(value.createOn, 'YYYY/MM/DD HH:mm')  }}</span>
                    </div>
                </div>
                
                <div class="row mx-0 mb-2 px-3">
                    <div class="col-4 t16b">
                        商品名稱/說明
                    </div>
                    <div class="col-8 wrap-text">
                        {{ value.content }}
                    </div>
                </div>

                <div class="row mx-0 mb-1 px-3">
                    <div class="col-4 t16b">
                        最高接受價格
                    </div>
                    <div class="col-8">
                        {{ value.highestAcceptedPrice }}
                    </div>
                </div>
            </div>
        </div>
    </LayoutWeb>
</template>

<script setup>
import { inject , ref , onMounted} from 'vue';
import LayoutWeb from '@/components/LayoutWeb.vue';
import { useRouter } from 'vue-router';
import axios from 'axios'; 
import { deepCopy, isBlank, momentFormatMinguo } from '@/assets/js/common';

const showSuccessMessage = inject('showInfoMessage');
const showErrorMessage = inject('showErrorMessage');
const isNetworkError = inject('isNetworkError');
const router = useRouter();
const token = inject('token');
const regex = /^\d{0,9}$/;

const appScore = {
    apiToken: token,
    content: '',
    highestAcceptedPrice: '',
    checkCode: '',
    sessId: '',
};

const form = ref(deepCopy(appScore));
const sessId = ref("");
const userWishList = ref([]);

const query = async () => {
    let data = {
        apiToken: token,
    }
    const res = await axios.post('/api/public/member/wishList/query', data);
    console.log(res.data);
    if (res.data.success){
        userWishList.value = res.data.data;
    } else {
        showErrorMessage("系統忙碌中，請稍後再試");
    }
}


const reloadCaptcha = () => {
    axios.get('/captcha/gen/userAdd').then(res => {   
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

const reset = () => {
    form.value = deepCopy(appScore);
}

const save = async () => {
    //console.log("appScore", form.value);
    const isNumber = regex.test(form.value.highestAcceptedPrice);
    console.log('isnumber', isNumber)

    let errItem = [];
    if(isBlank(form.value.content)){
        errItem.push('請輸入商品名稱/說明');
    }
    if(isBlank(form.value.checkCode)){
        errItem.push('請輸入驗證碼');
    }
    if(!isNumber) {
        errItem.push('最高接受價格只能輸入數字');
    }
    //console.log(errItem)
    if (errItem.length > 0) {
        showErrorMessage(errItem.join('\n'));
        return;
    }

    form.value.sessId = sessId.value;
    const res = await axios.post('/api/public/member/wishList/Save', form.value);
    //console.log("save res:", res);
    if (res.data.success) {
        showSuccessMessage("感謝您的填寫！", null, () => {
            router.push({
                name: "sysUser", 
            });
        });
    } else {
        showErrorMessage(res.data.message);
    }
}

onMounted(()=>{
    reloadCaptcha();
    query();
})
</script>

<style scoped>
.people {
    width: 32px;
    height: 32px;
}

.t14t {
    font-size: 14px;
    font-weight: 400;
    color: #8F8F8F;
}

.t16b {
    font-size: 16px;
    font-weight: 600;
    color: #20232A;
}

.align-items {
	align-items: center; /* 垂直居中 */
}
</style>