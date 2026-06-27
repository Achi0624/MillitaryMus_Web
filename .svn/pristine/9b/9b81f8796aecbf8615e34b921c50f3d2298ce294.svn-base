<template>
    <div class="store p-3">
        <div class="title">
            {{ pc.pC_Name }}
        </div>
        <!-- 服務時間 -->
        <div class="px-0 sub-title" v-if="pc.pC_Type !== '4'">
            <span>服務時間</span>
        </div>
        <div class="px-0" v-if="pc.pC_Type !== '4'">
            <span>{{ pc.pcsosDesc }}</span>
        </div>
        <!-- 門市資訊 -->
        <div class="px-0 mt-3 sub-title">
            <span>聯絡資訊</span>
        </div>
        <div class="px-0" v-if="pc.pC_Type !== '4'">
            <img class="img-type" src="@/assets/img/icon/phone.svg">
            <span class="ms-2">{{ pc.phone }}</span>
        </div>
        <div class="px-0">
            <img class="img-type" src="@/assets/img/icon/landmark.svg">
            <a :href="pc.link" class="font-orange ms-2" target="_blank">{{ pc.address }}</a>
        </div>
        <!-- 門市公告 -->
        <div class="row col-12 mx-0 px-0 d-flex align-items-center" v-if="pc.displayMemo">
            <div class="col-12 px-0 align-items-center" v-html="pc.displayMemo"></div>
        </div>
    </div>
</template>

<script setup>
import { computed, defineProps } from 'vue';

const props = defineProps({
    store: Object
})

const pc = computed(() => props.store);
</script>

<style scoped>
.store{
    background-color: #F5F5F5;
}

.store .title {
    font-size: 18px;
    font-weight: 600;
    font-style: "Semi Bold";
}

.store .sub-title{
	font-size: 16px;
	font-weight: 600;
	font-style: "Semi Bold";
	color: #323232;
}

.font-orange {
	color: #F7931E;
}
</style>