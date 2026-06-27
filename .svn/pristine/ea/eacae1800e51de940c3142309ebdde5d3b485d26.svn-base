<template>
	<LayoutWeb>
		<div class="row mx-0 section bg-white">
			<div v-if="noticeImage != null" class="col-12 px-0 pt-3 pb-2 text-center" style="overflow-y: auto;"  @click="setScaleStatus()" :class="scaleStatus ? 'img-zoom' : 'img-ori'">
				<img alt="說明" v-if="phType === '1'" src="@/assets/img/navy/ph-1.jpg" style="width:100%; max-width: 400px;"/>
				<img alt="說明" v-else-if="phType === '2'" src="@/assets/img/navy/ph-2.jpg" style="width:100%; max-width: 400px;"/>
				<img alt="說明" v-else-if="phType === '3'" src="@/assets/img/navy/ph-3.jpg" style="width:100%; max-width: 400px;"/>
				<img alt="說明" v-else :src="noticeImage" style="width:100%; max-width: 400px;"/>
			</div>
		</div>
		<!-- 返回按鈕 -->
		<div class="floating-button">
			<img src="@/assets/img/icon/Back4.png" @click="back">
		</div>
	</LayoutWeb>
</template>

<script setup>
//import { inject, ref, onMounted} from 'vue';
import { ref, onMounted} from 'vue';
import LayoutWeb from "@/components/LayoutWeb.vue";
import { useRoute } from 'vue-router';
//import axios from 'axios'; //導入 Axios 函式庫
//import { Autoplay, Pagination, Navigation } from 'swiper/modules';

const noticePara = useRoute ();
const noticeImage = ref(); // 圖檔
const scaleStatus = ref(false); // 圖檔
const phType = ref(null);

onMounted( async() => {
	phType.value = noticePara.query.phType;
	const fileName = encodeURIComponent(noticePara.params.imgfilename);
	noticeImage.value = "/user-content/" + fileName;
});

const back = () => {
	window.history.back();
}

const setScaleStatus = () => {
	scaleStatus.value = !scaleStatus.value;
}

</script>

<style scoped>
.floating-button {
    position: fixed;
    top: 18%;
    left: 4%;
    z-index: 100;
}
.img-zoom {
	transform: scale(2);
	transform-origin: 0 0;
}

.img-ori {
	transform: scale(1);
}
</style>