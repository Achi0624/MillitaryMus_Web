<template>
    <LayoutWeb pageTitle="評價" :showGoBack="true">
        <div class="page">
            <!-- figma有 但PTT沒有 暫時註解 BY LEO -->
            <!-- <div class="row mx-0 px-3 py-2 border bg-white">
                <div class="col-5">
                    <button>全部評價</button>
                </div>
                <div class="col-7">
                    <select name="score" id="scoreList">
                        <option value="1">1</option>
                        <option value="2">2</option>
                        <option value="3">3</option>
                        <option value="4">4</option>
                        <option value="5">5</option>
                    </select>
                </div>
            </div> -->
            <div class="border col p-1 bg-white" v-for="(value, key) in psList" :key="key">
                <div class="row mx-0">
                    <div class="col-9 align-items d-flex">
                        <div class="people"></div>
                        <span class="">{{ value.nickname }}</span>
                    </div>
                    <div class="col-3 align-items d-flex">
                        <span class="">{{  momentFormatMinguo(value.createdOn, 'YYYY/MM/DD')  }}</span>
                    </div>
                </div>
                <div class="row mx-0 px-3 py-2">
                    <ScoreView :score="value.score" :isSizeL="false"></ScoreView>
                </div>
                <div class="row mx-0 px-3 t14t">
                    {{ value.optionName }} {{ value.optionValue }}
                </div>
                <div class="row mx-0 mb-1 px-3 wrap-text">
                    {{ value.scoreReason }}
                </div>
            </div>
        </div>
    </LayoutWeb>
</template>

<script setup>
import { inject , ref , onMounted} from 'vue'
import LayoutWeb from '@/components/LayoutWeb.vue'
import { momentFormatMinguo } from '@/assets/js/common.js'
import ScoreView from '@/components/ScoreView.vue'
import { useRoute } from 'vue-router';
import axios from 'axios';

const token = inject('token')

const route = useRoute ();
const psList = ref([]);
const productId = ref(0);

const query = async() => {
    const data = {
        apiToken: token,
        productId: productId.value,
        currentPage: 1
    }
    const res = await axios.post('/api/public/catalog/product/score/query', data);
    console.log("Query Product Score res: ", res);
    psList.value = res.data.data;
}

onMounted( async() => { 
    productId.value = route.params.id;
    query();
});
</script>

<style scoped>
.people {
    width: 32px;
    height: 32px;
}

.align-items {
	align-items: center /* 垂直居中 */
}

.t14t {
    font-size: 14px;
    font-weight: 400;
    color: #8F8F8F;
}
</style>