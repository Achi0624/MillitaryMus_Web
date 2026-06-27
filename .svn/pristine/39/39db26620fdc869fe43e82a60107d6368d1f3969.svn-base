<template>
    <layout-web>
        <div class="page">
            <div class="page-title">
                <router-link :to="{
                    name:props,
                    query: { comeBack: 'signUp' }
                }">
                    <img class="back" src="@/assets/img/icon/Back3.png">
                </router-link>
                會員服務條款
            </div>
            <div class="bg-white px-3" v-html="content"></div>
        </div>
    </layout-web>
</template>

<script setup>
import LayoutWeb from '@/components/LayoutWeb.vue';
import axios from 'axios';
import { inject, ref, onMounted } from 'vue';
import { useRoute } from 'vue-router';
const route = useRoute();
const isNetworkError = inject('isNetworkError');

//  const router = useRoute();
const content = ref("");
//拿到api再改
let getData = async()=>{
    try{
        const response = await axios.get('/api/public/member/membership');
        content.value = response.data.content;
    }
    catch(error){
        if (!isNetworkError(error)) {
        console.error('API 請求失敗', error)
        }
    }
}

// const returnPage =()=>{
//     if(comeBack === "signUp"){
//         router.push({ path: '/main', query: { comeBack: 'SignUp' } });
// 		router.afterEach(() => {
//         window.location.reload();
//     });
//     }else{
//         window.history.back();
//     }
// }
let props = "";
let comeBack = "";
onMounted(()=>{
    getData();
    comeBack = route.query.comeBack;
    // console.log(comeBack);
    if(comeBack != null){
        props = 'SignUp';
    }else{
        props = 'main';
    }
})
</script>

