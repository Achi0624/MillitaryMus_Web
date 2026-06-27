<template>
    <layout-web>
        <div class="page">
            <div class="page-title">
                <img class="back" src="@/assets/img/icon/Back3.png" @click="returnPage()">
                商品退換貨與返修服務說明
            </div>
            <div class="bg-white px-3" v-html="content"></div>
        </div>
    </layout-web>
</template>

<script setup>
import LayoutWeb from '@/components/LayoutWeb.vue';
import axios from 'axios';
import { inject, ref, onMounted} from 'vue';
const content = ref("");
const isNetworkError = inject('isNetworkError');
let getData = async()=>{
    try{
        const response = await axios.get('/api/public/member/returnOrExchange');
        content.value = response.data.content;
    }
    catch(error){
        if (!isNetworkError(error)) {
        console.error('API 請求失敗', error);
        }
    }
}

const returnPage =()=>{
    window.history.back();
}

onMounted(()=>{
    getData();
   
})
</script>