<template>
    <LayoutWeb :active="4" pageTitle="評論商品" :showGoBack="true">
        <div class="page">
            <div class="border p-1 bg-white" v-for="(product,index) in pList" :key="index">
                <div class="row mx-0 px-2 py-1">
                    <img class="img-fluid border" :src="product.thumbnailUrl" :alt="product.productName" style="height: 50px; width:50px;"/>
                    <div style="width: auto;">
                        <div class="row mx-0 t16b">
                            {{ product.productName }}
                        </div>
                        <div class="row mx-0 t14t" v-if="!isBlank(product.optionName)">
                            {{ product.optionName }} {{ product.optionValue }}
                        </div>
                    </div>
                </div>
                <div class="row mx-0 align-items px-2">
                    <div class="col-3 p-0 t16b">
                        商品評價
                    </div>
                    <div class="col-7">
                        <ScoreActionView :score="product.score" @updateScore="updateProductScore(index, $event)" />
                    </div>
                    <div class="col-2 p-0">
                        <button class="w-100 btn btn-outline-primary" @click="resetScore(index)">重置</button>
                    </div>
                </div>
                <div class="row mx-0 my-2 px-2">
                    <textarea class="form-control" cols="5" rows="5" placeholder="輸入內容(選填)" v-model="product.scoreReason" maxlength="256"></textarea>
                </div>
            </div>
            <div class="mx-0 p-2 bg-white">
                <button type="button" class="w-100 btn btn-primary fw-semibold" @click="save">確認送出</button>
            </div>
        </div>
    </LayoutWeb>
</template>

<script setup>
import { inject , ref , onMounted} from 'vue';
import LayoutWeb from '@/components/LayoutWeb.vue';
import ScoreActionView from '@/components/ScoreActionView.vue';
import { useRouter, useRoute } from 'vue-router';
import axios from 'axios'; 
import { isBlank } from '@/assets/js/common';
const showSuccessMessage = inject('showInfoMessage');
const showErrorMessage = inject('showErrorMessage');
const isNetworkError = inject('isNetworkError');
const router = useRouter();
const route = useRoute();
const token = inject('token');

const pList = ref([]);
const orderNo = ref();

const fetchProductScoreList = async() => {
    try {
        
        const res = await axios.post('/api/public/catalog/product/score/queryOrderDetail', {
            apiToken: token,
            orderNo: orderNo.value
        });
        console.log("fetchProductScoreList", res.data);

        if (res.data.success){
            pList.value = res.data.data;
            if (res.data.isProductScore) {
                showSuccessMessage("此訂單商品已經評價過囉！謝謝您！", null, () => {
                    back();
                });
            }

        } else {
            showErrorMessage(res.data.message);
        }
    } catch(error) {
        if (!isNetworkError(error)) {
            console.log("API 請求失敗", error);
        }
    }
}

const updateProductScore = (index, newScore) => {
    pList.value[index].score = newScore; // 更新主畫面資料
};

const resetScore = (index) => {
    pList.value[index].score = 0; 
}

const save = async () => {
    console.log("tempList", pList.value);
    
    if(pList.value.some(x => isBlank(x.score))) {
        showErrorMessage('請選擇商品評價');
        return;
    }

    try {
        const res = await axios.post('/api/public/catalog/product/score/Save', {
            apiToken: token,
            orderNo: orderNo.value,
            productScores: pList.value
        });

        if (res.data.success){
            showSuccessMessage("感謝您的評價！", null, () => {
                router.push({
                    name: "main", 
                });
            });
        } else {
            showErrorMessage(res.data.message);
        }
    } catch(error) {
        if (!isNetworkError(error)) {
            console.log("API 請求失敗", error);
        }
    }
}

const back = () => {
    window.history.back();
}

onMounted(()=>{
    orderNo.value = route.query.orderNo;
    fetchProductScoreList();
})
</script>

<style scoped>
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