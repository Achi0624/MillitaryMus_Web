<template>
    <div class="d-flex p-0">
        <div v-if="score >= 1" >
            <div class="star-active" :class="isSizeL ? 'star-24' : 'star-18'"></div>
        </div>
        <div v-else >
            <div class="star-unactive" :class="isSizeL ? 'star-24' : 'star-18'"></div>
        </div>
        <div v-if="score >= 2" >
            <div class="star-active" :class="isSizeL ? 'star-24' : 'star-18'"></div>
        </div>
        <div v-else  >
            <div class="star-unactive" :class="isSizeL ? 'star-24' : 'star-18'"></div>
        </div>
        <div v-if="score >= 3" >
            <div class="star-active" :class="isSizeL ? 'star-24' : 'star-18'"></div>
        </div>
        <div v-else >
            <div class="star-unactive" :class="isSizeL ? 'star-24' : 'star-18'"></div>
        </div>
        <div v-if="score >= 4" >
            <div class="star-active" :class="isSizeL ? 'star-24' : 'star-18'"></div>
        </div>
        <div v-else >
            <div class="star-unactive" :class="isSizeL ? 'star-24' : 'star-18'"></div>
        </div>
        <div v-if="score >= 5" >
            <div class="star-active" :class="isSizeL ? 'star-24' : 'star-18'"></div>
        </div>
        <div v-else >
            <div class="star-unactive" :class="isSizeL ? 'star-24' : 'star-18'"></div>
        </div>
    </div>
</template>

<script setup>
import { ref, defineProps, watch } from 'vue';

const props = defineProps({  
    score: {
        type: Number,
    },
    isSizeL: {
        type: Boolean
    }
});

const score = ref(props.score);
/** True: 用star-24, false: 用star-18 */
const isSizeL = ref(props.isSizeL);
console.log("isSizeL", isSizeL.value);

watch(() => props.score, (newVal) => {
    score.value = newVal;
});

watch(() => props.isSizeL, (newVal) => {
    isSizeL.value = newVal;
});

</script>

<style scoped>
.star-18 {
    width: 18px;
    height: 18px;
}

.star-24 {
    width: 24px;
    height: 24px;
}
</style>