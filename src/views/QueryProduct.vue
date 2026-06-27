<template>
    <LayoutWeb>
        <div class="container bg-white">
            <h3 class="row mt-3">{{ Quantity }}</h3>
            <div class="row row-cols-2 row-cols-md-4 mx-0">
                <div class="border p-1" style="cursor: pointer;" v-for="(product,index) in quertProducts" :key="index" :ref="x => products[index] = x" :id = "product.productId">
                    <router-link :to="{
							name:'productDetail', 
							params: { productId: product.productId }
							}">
                        <div class="text-center">
                            <img class="img-fluid border" :src="product.thumbnailUrl" :alt="product.productName" style="height: 10rem;"/>  
                        </div>
                        <div v-if="product.metaTitle" class="product-name-container">{{ product.metaTitle.length>22? product.metaTitle.substring(0,21)+'...':product.metaTitle}}</div>
                        <div v-else class="product-name-container">{{ product.productName.length>22? product.productName.substring(0,21)+'...':product.productName}}</div>
                    </router-link> 
                    <div class="row">
                        <div class="col font-number font-size-14" style="color: black;">${{ parseInt(product.salePrice) }}</div>
                        <div class="col text-end">
                            <AddFavoritesListBtn :productId="product.productId" :wishList="wishList" @queryWishList="inWishList()"/>
                            <AddCartBtnByIcon :userInfo="userInfo" :product="product"/>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </LayoutWeb>
</template>

<script setup>
import { inject , ref , onMounted} from 'vue';
import LayoutWeb from '@/components/LayoutWeb.vue';
import { useRoute  } from 'vue-router';
import axios from 'axios'; // 導入 Axios 函式庫
import AddCartBtnByIcon from "@/components/AddCartBtnByIcon.vue";
import AddFavoritesListBtn from "@/components/AddFavoritesListBtn.vue";

const route = useRoute ();
const shared = inject('shared');
const token = inject('token');
const quertProducts = ref([]);
const Quantity = ref(''); 
const isNetworkError = inject('isNetworkError');

//取得會員資料
const userInfo = ref();
const getUserInfo = async() => {
    userInfo.value = shared.userInfo;
}

//查詢商品 By關鍵字
const queryProductByKeyword = async(keyword)=>{
    try{
        const response = await axios.post('/api/public/catalog/product/query',{query:keyword,apiToken: token});
		console.log(response);
        quertProducts.value = response.data.products;
        Quantity.value = response.data.message;
		
    }catch(error){
        if (!isNetworkError(error)) {
        console.error('API 請求失敗',error);
        }
    }
};

//願望清單
const config = inject('config');

const wishList = ref([]);
const inWishList = async () => {
    try {
        const wishListGet = await axios.post(config.contextPath + "/api/public/wishList/list",{apitoken: token});
        wishList.value = wishListGet.data.wishList;
        console.log('query product wishList', wishList.value);
    } catch (error) {
        if (!isNetworkError(error)) {
            console.log('inWishList API 請求失敗' + error);
        }
    }
}

//跳到對應的商品ID
const products = ref([]);
const anchorProductId = ref(); // 錨點商品ID
const scrollToOrderDetails = (pId) => {
    // 尋找商品
    const foundItem = products.value.find(item => item.id === pId);
    if (foundItem) {
        //畫面移動到該商品
        foundItem.scrollIntoView({ behavior:  'smooth' });
    }
};

onMounted( async()=>{
    const keyword = route.query.keyword;
    console.log(keyword)

    var _productId = window.localStorage.getItem('anchorProductId');
    if (_productId != null && _productId !== 'undefined'){
        anchorProductId.value = _productId;
    }
    console.log(anchorProductId.value);
    if(keyword!=null){
        await queryProductByKeyword(keyword);
        if (anchorProductId.value !== null || anchorProductId.value !== 0){
            scrollToOrderDetails(anchorProductId.value);
            window.localStorage.removeItem('anchorProductId');
        }
    }
    inWishList();
    getUserInfo();
});
</script>

<style scoped>
.product-name-container {
  height: 3rem; /* 設定商品名稱容器的固定高度，可以根據需要調整 */
  color: black;
}
</style>