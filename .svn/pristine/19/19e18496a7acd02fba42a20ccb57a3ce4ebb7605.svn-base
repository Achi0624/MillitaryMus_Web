<template>
    <div class="d-flex">
        <div v-if="score >= 1" class="mx-1" @click="changeScore(1)">
            <div class="star-active star-24"></div>
        </div>
        <div v-else class="mx-1" @click="changeScore(1)">
            <div class="star-unactive star-24"></div>
        </div>
        <div v-if="score >= 2" class="mx-1" @click="changeScore(2)">
            <div class="star-active star-24"></div>
        </div>
        <div v-else class="mx-1" @click="changeScore(2)">
            <div class="star-unactive star-24"></div>
        </div>
        <div v-if="score >= 3" class="mx-1" @click="changeScore(3)">
            <div class="star-active star-24"></div>
        </div>
        <div v-else class="mx-1" @click="changeScore(3)">
            <div class="star-unactive star-24"></div>
        </div>
        <div v-if="score >= 4" class="mx-1" @click="changeScore(4)">
            <div class="star-active star-24"></div>
        </div>
        <div v-else class="mx-1" @click="changeScore(4)">
            <div class="star-unactive star-24"></div>
        </div>
        <div v-if="score >= 5" class="mx-1" @click="changeScore(5)">
            <div class="star-active star-24"></div>
        </div>
        <div v-else class="mx-1" @click="changeScore(5)">
            <div class="star-unactive star-24"></div>
        </div>
    </div>
</template>

<script setup>
import { defineProps, defineEmits, ref, watch } from 'vue';
import { throttle } from 'lodash';
const props = defineProps({  
    score: {
        type: Number,
    },
});
const emit = defineEmits(["updateScore"]);

const score = ref(props.score);
watch(() => props.score, (newVal) => {
    score.value = newVal;
});

// 變更分數
const changeScore = (value)=>{
    score.value = value;
    throttledEmit('updateScore', score.value);
};

const throttledEmit = throttle((eventName, data) => {
    emit(eventName, data);
}, 500);


</script>

<style scoped>
.star-24 {
    width: 24px;
    height: 24px;
}
</style>