<template>
    <img v-if="isInWishList(props.productId)" class="addFavoritesList img24x24" alt="追蹤清單" src="@/assets/img/navy/Follow_Fill.png" @click="addToWishList(props.productId)"/>
    <img v-else class="addFavoritesList img24x24" alt="追蹤清單" src="@/assets/img/navy/Heart.png" @click="addToWishList(props.productId)"/>
</template>

<script setup>
import { ref, inject, defineProps, defineEmits } from 'vue';
import axios from 'axios'; // 導入 Axios 函式庫

const showSuccessMessage = inject('showInfoMessage');
const token = inject('token');
const needLogin = inject('needLogin');
const config = inject('config');
const isNetworkError = inject('isNetworkError');

const isRun = ref(false);

const props = defineProps({
    wishList: Object,
    productId: Number
})
const emit = defineEmits(['queryWishList'])

const isInWishList = (productId) => {
    if (props.wishList) {
        return props.wishList.some(item => item.productId === productId);
    }
    return false;
}
const addToWishList = async (PID) => {
    if (isRun.value) {
        return;
    }
    isRun.value = true;

	if (!await needLogin()) {
        isRun.value = false;
		return;
	}

	try {
		if (isInWishList(PID)){
			await axios.post(config.contextPath + "/api/public/wishList/addOrRemoveItem", {
				apiToken: token,
				productId: PID,
				isRemoved: true
			})
			// console.log(PID +"從追蹤清單中移除");
			showSuccessMessage("從追蹤清單中移除");
		} else{
			await axios.post(config.contextPath + "/api/public/wishList/addOrRemoveItem", {
				apiToken: token,
				productId: PID,
				isRemoved: false
			})
			// console.log(PID +"新增至追蹤清單中");
			showSuccessMessage("新增至追蹤清單中");
		}
        isRun.value = false;
        emit('queryWishList');
	} catch (error) {
        if (!isNetworkError(error)) {
            console.log('wishListPost API 請求失敗' + error);
        }
        isRun.value = false;
	}
}
</script>

<style scoped>
.addFavoritesList {
    cursor: pointer; 
    height: auto;
}

.img24x24 {
	width: 24px;
	height: 24px;
}

</style>