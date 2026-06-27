<template>
    <layout-web>
        <div class="page">
            <div class="page-title">
				資安聲明
				<img class="back" src="@/assets/img/icon/Back3.png" @click="returnPage">
			</div>
            <div class="bg-white px-3" v-html="content"></div>
        </div>
    </layout-web>
</template>

<script setup>
import LayoutWeb from '@/components/LayoutWeb.vue';
import axios from 'axios';
import { inject, ref, onMounted } from 'vue';
const isNetworkError = inject('isNetworkError');
const content = ref("");
//拿到api再改
let getData = async()=>{
    try{
        const response = await axios.get('/api/public/member/security');
        content.value = response.data.content;
    }
    catch(error){
        if (!isNetworkError(error)) {
        console.error('API 請求失敗'+ error);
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