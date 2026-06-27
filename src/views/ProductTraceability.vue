<template>
	<LayoutWeb active=1 footBarType="100" showBg="1" :showBack=true :pageId=shared.loginInfo.pageId>
		<div class="row mx-0">
			<span class="m-2">
				<router-link :to="{
					name:'productDetail', 
					params: { productId: queryProductId }}"
					class="goback">
					返回
				</router-link> 
			</span>
		</div>
		<div style="height:100%">
			<object :data="pdfUrl" type="application/pdf" width="100%" height="100%">
				<iframe v-if="pdfUrl" :src="pdfUrl" style="width: 100%; height: 100%;"></iframe>
			</object>
		</div>
	</LayoutWeb>
</template>

<script setup>
import { inject, ref, onMounted } from 'vue';
import LayoutWeb from '@/components/LayoutWeb.vue';
import { useRoute  } from 'vue-router';

const routerProductId = useRoute ();
const shared = inject('shared');
const axios = inject('axios');
const active = inject('active');

const queryProductId = ref(null);
const pdfUrl = ref(null);
const isNetworkError = inject('isNetworkError');

// const currentURL = window.location.href;

const getProductDetail = async () => {
	try {
		const pdfPost = await axios.post("/api/public/catalog/productPdf", {
			id: queryProductId.value
		});
		pdfUrl.value = "/user-content/" + pdfPost.data.pdf.document;
		console.log(pdfUrl.value);
	} catch (error) {
		if (!isNetworkError(error)) {
		console.log(error);
		}
	}
};

onMounted(() => {
	active.value = 0;
	queryProductId.value = routerProductId.params.productId;
	getProductDetail();
});
</script>

<style scoped>
.goback{
	color: #666666;
	font-size: 18px;
}
</style>