<template>
    <LayoutWeb :pageId=shared.loginInfo.pageId >
        <span class="m-2 custom-link" ref="targetElement">
            <router-link :to="{name:'main'}" class="custom-link">
				首頁
			</router-link> 
            <span v-for="menu in menuList" :key="menu.menuId" class="custom-link" @click="goList(menu.menuId)">
                > {{ menu.menuName }} 
            </span>
        </span>
        <div class="container bg-white">
            <!-- 子分類 -->
            <div class="row row-cols-4 row-cols-md-auto justify-content-center" >
                <div class="col col-3 p-0" v-for="(navyCategory,index) in children" :key="index" @click="goList(navyCategory.id)" >
                    <div >
                        <div class="text-center">
                            <img class="img-fluid w-100" :src="navyCategory.imageUrl" alt="" style="cursor: pointer;"/>
                        </div>
                    </div>
                </div>
            </div>
            <!-- 篩選條件 -->
            <div class="row mx-0 my-1" id="sortType" >
                <div class="col-3 offset-9 p-0">
                    <div class="dropdown" style="float: right;">
                        <button class="btn d-flex align-items-center p-0" type="button" data-bs-toggle="dropdown" aria-expanded="false">
                            <img src="@/assets/img/icon/arrow-down-up.svg"><span class="fw-bold text-primary">排序</span>
                        </button>

                        <ul class="dropdown-menu" aria-labelledby="dropdownMenuLink" style="width:100%;">
                            <li>
                                <button class="dropdown-item d-flex align-items-center" type="button" @click="SortTypeSelect(0)">
                                    <span>預設排序</span>
                                </button>
                            </li>
                            <li>
                                <button class="dropdown-item d-flex align-items-center" type="button" @click="SortTypeSelect(1)">
                                    <span>價格(高到低)</span>
                                </button>
                            </li>
                            <li>
                                <button class="dropdown-item d-flex align-items-center" type="button" @click="SortTypeSelect(2)">
                                    <span>價格(低到高)</span>
                                </button>
                            </li>
                            <li>
                                <button class="dropdown-item d-flex align-items-center" type="button" @click="SortTypeSelect(3)">
                                    <span>名稱(A-Z)</span>
                                </button>
                            </li>
                            <li>
                                <button class="dropdown-item d-flex align-items-center" type="button" @click="SortTypeSelect(4)">
                                    <span>名稱(Z-A)</span>
                                </button>
                            </li>
                        </ul>
                    </div>
                </div>
            </div>
            <!-- 商品列表 -->
            <div class="row row-cols-2 row-cols-md-4 mx-0">
                <div class="border p-1" style="cursor: pointer;" v-for="(quertProductByCategory,index) in quertProductByCategorys" :key="index" :ref="x => products[index] = x" :id = "quertProductByCategory.productId">
                    <div @click="toProductDetail(quertProductByCategory.productId)">                 
                        <div class="text-center">
                            <img class="img-fluid border" :src="quertProductByCategory.thumbnailUrl" :alt="quertProductByCategory.productName" style="height: 10rem;"/>
                        </div>
                        <div v-if="quertProductByCategory.metaTitle" class="product-name-container font-size-14">{{ quertProductByCategory.metaTitle.length>24? quertProductByCategory.metaTitle.substring(0,23)+'...':quertProductByCategory.metaTitle}}</div>
                        <div v-else class="product-name-container font-size-14">{{ quertProductByCategory.productName.length>24? quertProductByCategory.productName.substring(0,23)+'...':quertProductByCategory.productName}}</div>
                        <!-- <div style="color: black;">${{ quertProductByCategory.salePrice }}</div> -->
                    </div>
                    <div class="row">
                        <div class="col font-number font-size-14" style="color: black;">{{"$"+ parseInt(quertProductByCategory.salePrice)}}</div>
                        <div class="col text-end">
                            <!-- <img v-if="isInWishList(quertProductByCategory.productId)" alt="追蹤清單" src="@/assets/img/navy/Follow_Fill.png" style="cursor: pointer; width: 30%; height: auto;" @click="addToWishList(quertProductByCategory.productId)"/>
                            <img v-else alt="追蹤清單" src="@/assets/img/navy/Heart.png" style="cursor: pointer; width: 30%; height: auto;" @click="addToWishList(quertProductByCategory.productId)"/> -->
                            <AddFavoritesListBtn :productId="quertProductByCategory.productId" :wishList="wishList" @queryWishList="inWishList()"/>
                            <AddCartBtnByIcon :userInfo="userInfo" :product="quertProductByCategory"/>
                        </div>
                    </div>
                </div>
            </div>
        </div>

        <!-- 返回按鈕 -->
		<div class="floating-button">
			<img src="@/assets/img/icon/Back4.png" @click="back">
		</div>

        <!-- 置頂按鈕 -->
		<div class="goTop-button">
			<img src="@/assets/img/icon/GoTop.png" style="width: 58px; height: 58px;" @click="scrollToTop">
		</div>
    </LayoutWeb>
</template>

<script setup>
import { inject ,ref, onMounted, watch } from 'vue';
import LayoutWeb from "@/components/LayoutWeb.vue";
import { useRoute, useRouter } from 'vue-router';
import axios from 'axios'; // 導入 Axios 函式庫
import AddCartBtnByIcon from "@/components/AddCartBtnByIcon.vue";
import AddFavoritesListBtn from "@/components/AddFavoritesListBtn.vue";

const showErrorMessage = inject('showErrorMessage');
const route = useRoute();
const router = useRouter();
const shared = inject('shared');
const token = inject('token');
const config = inject('config');
const quertProductByCategorys = ref([]);
const Quantity = ref(''); 
const menuList = ref([]);
const isNetworkError = inject('isNetworkError');

//取得會員資料
const userInfo = ref();
const getUserInfo = async() => {
    //console.log("取得會員資料");
    userInfo.value = shared.userInfo;
}

//選擇排序方式
function SortTypeSelect (type) {
    currentPage.value = 1;
    quertProductByCategorys.value = [];
    sortType.value = type;
    console.log("SortTypeSelect")
    canPageQuery.value = false;
    navigateToProductLisByPage(categoryId.value);
}

const children = ref([]);
const currentPage = ref(1);
const isReturnList = ref(false);
const sortType = ref(0);
const navigateToProductLisByPage = async(MenuId)=>{
    try{
        console.log("currentPage:", currentPage.value);
        const response = await axios.post('/api/public/catalog/menubypage', {menuId: MenuId, apiToken: token, currentPage: currentPage.value, isReturnToList: isReturnList.value, sortType: sortType.value});
        console.log("response.data", response.data);
        Quantity.value = response.data.message;
		if (response.data.model != null && response.data.success) {
            var nextPage = response.data.nextPage;
            if (nextPage > currentPage.value) {
                canPageQuery.value = true;
                currentPage.value = nextPage;
            }
            isReturnList.value = false;
            children.value = response.data.children;
            if (response.data.children.length > 0) {
                if (response.data.model.childProducts.length > 0) {
                    quertProductByCategorys.value.push(...new Set(response.data.model.childProducts));
                }
            } else {
                if (response.data.model.products.length > 0) {
                    quertProductByCategorys.value.push(...new Set(response.data.model.products));
                }
            }
            menuList.value = [];
            if (response.data.model.parentMenuId != null) {
                await getMenu(response.data.model.parentMenuId);
            }
            menuList.value.push(response.data.model);
        } else {
            showErrorMessage(response.data.message, () => {}, function() {
                router.back();
            });
        }
        
        //console.log("temp:", quertProductByCategorys.value);
    } catch(error) {
        if (!isNetworkError(error)) {
            console.error('API 請求失敗',error);
        }
    }
};

//願望清單
const wishList = ref([]);
const inWishList = async () => {
	try {
		const wishListGet = await axios.post(config.contextPath + "/api/public/wishList/list",{apitoken: token});
		wishList.value = wishListGet.data.wishList;
	} catch (error) {
        if (!isNetworkError(error)) {
            console.log('API 請求失敗' + error);
        }
	}
}

async function getMenu(PMenuId) {
    const response = await axios.get('/api/public/catalog/getBreadcrumb/' + PMenuId);
    //console.log("---- getBreadcrumb response", response);
    if(response.data != null){
        if (response.data.success){
            response.data.crumb.forEach(item => {
                menuList.value.push(item);
            });
        } else {
            showErrorMessage(response.data.message);
        }
    }
    // menuList.value.push(response.data.model);
    // if (response.data.model.parentMenuId) {
    //     await getMenu(response.data.model.parentMenuId);
    // }
}



const goList = (categoryId) => {
	router.push({
		name: 'ProductList',
		params : { categoryId: categoryId }
	});
};

//跳到對應的商品ID
const products = ref([]);
const anchorProductId = ref(); // 錨點商品ID
const scrollToOrderDetails = (pId) => {
    // 尋找商品
    const foundItem = products.value.find(item => item.id === pId);
    //console.log("foundItem", foundItem);
    if (foundItem) {
        //畫面移動到該商品
        foundItem.scrollIntoView({ behavior:  'smooth' });
    }
};

const categoryId = ref('');
onMounted( async()=>{
    categoryId.value = route.params.categoryId;

    //錨點商品ID
    var _productId = window.localStorage.getItem('anchorProductId');
    if (_productId != null && _productId !== 'undefined'){
        anchorProductId.value = _productId;
    }
    inWishList();
    getUserInfo();
    if (categoryId.value != null) {
        var _menuCurrentPage = window.localStorage.getItem('menuCurrentPage');
        if (_menuCurrentPage != null && _menuCurrentPage !== 'undefined'){
            currentPage.value = _menuCurrentPage;
            window.localStorage.removeItem('menuCurrentPage');
            isReturnList.value = true;
        }

        await navigateToProductLisByPage(categoryId.value);
        if (anchorProductId.value !== null || anchorProductId.value !== 0){
            scrollToOrderDetails(anchorProductId.value);
            window.localStorage.removeItem('anchorProductId');
        }
    }

    const ctMainLayout1 = document.getElementById("ctMainLayout1");
    if (ctMainLayout1) {
        ctMainLayout1.addEventListener('scroll', vScrollEvent);
    }
    const ctMainLayout2 = document.getElementById("ctMainLayout2");
    if (ctMainLayout2) {
        ctMainLayout2.addEventListener('scroll', vScrollEvent);
    }
})

const canPageQuery = ref(true);
const vScrollEvent = async (event) => {
    const scrollHeight = event.target.scrollHeight;
    const scrollTop = event.target.scrollTop;
    const clientHeight = event.target.clientHeight;
    if (scrollTop + clientHeight >= (scrollHeight - 400)) {
        console.log("vScrollEvent is bottom!!, canPageQuery:", canPageQuery.value);
        if (categoryId.value != null && canPageQuery.value) {
            canPageQuery.value = false;
            await navigateToProductLisByPage(categoryId.value);
        }
    }
}

//導頁至商品明細頁面
const toProductDetail = (productId) => {
    window.localStorage.setItem('menuCurrentPage', (currentPage.value <= 1 ? 1 : (currentPage.value - 1)));
	router.push({name:"productDetail", params: { productId: productId }});
};

const back = () => {
	window.history.back();
};

const targetElement = ref(null);
const scrollToTop = async () => {
    console.log(targetElement.value);
    if (targetElement.value) {
        console.log("scrollToTop clicked");
        targetElement.value.scrollIntoView({ behavior:  'smooth' });
    }
};

watch(() => route.params.categoryId, (newCategoryId) => {
    categoryId.value = newCategoryId;
    currentPage.value = 1;
    quertProductByCategorys.value = [];
    navigateToProductLisByPage(categoryId.value);
});
</script>

<style scoped>
.product-name-container {
  height: 3rem; /* 設定商品名稱容器的固定高度，可依需求調整 */
  color: black;
}
.custom-link {
	color: #666666;
    font-size: 16px;
}

.floating-button {
    position: fixed;
    top: 84%;
    left: 4%;
    z-index: 100;
}

.goTop-button {
    position: fixed;
    top: 78%;
    left: 4%;
    z-index: 100;
}
</style>
