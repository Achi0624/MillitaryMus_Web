<template>
    <div class="store-list">
        <div v-for="(item, index) in cityPCList" :key="index" class="row col-12 mx-0 ps-3 pe-3 bg-white">
            <div class="row col-12 mx-0 px-3 pt-3 pb-3 border-line">
                <div class="col-10 px-0 font font-bold font-size-16" >
                    <span>{{ item.city.value }}</span>
                </div>
                <div class="col-2 px-0 text-center">
                    <img v-if="cityOpen[index] == false" src="@/assets/img/icon/plus.png" class="img-plus-minus" @click="cityListChange(index)"/>
                    <img v-if="cityOpen[index] == true" src="@/assets/img/icon/minus.png" class="img-plus-minus" @click="cityListChange(index)"/>
                </div>
            </div>
            <div v-if="cityOpen[index] == true" class="row col-12 mx-0 px-0">
                <div v-for="(pc, index2) in item.pcList" :key="index2" class="row mx-0 pt-3">
                    <StoreDetailComponent :store="pc"></StoreDetailComponent>
                </div>
            </div>
        </div>
    </div>
</template>

<script setup>
import { ref, defineProps, watch } from 'vue';
import StoreDetailComponent from './StoreDetailComponent.vue';

const props = defineProps({
  storeList: {
    type: Array,
    required: true
  }
});

const cityPCList = ref([]);
const cityOpen = ref({});

watch(() => props.storeList, (newVal) => {
  cityPCList.value = newVal || [];

  // 初始化 cityOpen：每個 index 都設為 false
  const openState = {};
  cityPCList.value.forEach((_, index) => {
    openState[index] = false;
  });
  cityOpen.value = openState;
  console.log('store list component city pc list', cityPCList.value);
}, { immediate: true });

const cityListChange = (index) => {
  if (!cityOpen.value[index]) {
    for (let key in cityOpen.value) {
      cityOpen.value[key] = false;
    }
  }
  cityOpen.value[index] = !cityOpen.value[index];
};

</script>


<style scoped>
.img-plus-minus{
	width: 26px;
	height: 26px;
}

.border-line{
	border-bottom: 1px solid #E2E8F0 ;
}

</style>