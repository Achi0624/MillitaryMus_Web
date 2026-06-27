<template>
    <LayoutWeb :pageId=shared.loginInfo.pageId>
        <div class="page">
            <div class="page-title ">
                追蹤商品
                <img class="back" src="@/assets/img/icon/Back3.png" @click="back">
            </div>

            <div class="border col p-1 bg-white" style="cursor: pointer; " v-for="(product,index) in wishList" :key="index">
                <div class="row">
                    <div class="col-4">
                        <router-link :to="{name:'productDetail', params: { productId: product.productId }}"> 
                            <img class="img-fluid border product-img" :src="product.productImage" :alt="product.productName"/>
                        </router-link>   
                    </div>
                    <div class="col-8 px-0 position-relative">
                        <div class="row m-0">
                            <div class="col-12">
                                <div class="d-flex">
                                    <div class="flex-fill">商品名稱</div>
                                    <div v-if="isInWishList(product.productId)">
                                        <img class="icon" src="@/assets/img/navy/del.png" @click="addToWishList(product.productId)" alt="追蹤清單" role="button" />
                                    </div>
                                </div>
                            </div>
                            <div v-if="product.metaTitle" class="col-10 font-size-14">{{ product.metaTitle.length>24? product.metaTitle.substring(0,23)+'...':product.metaTitle }}</div>
                            <div v-else class="col-10 font-size-14">{{ product.productName.length>24? product.productName.substring(0,23)+'...':product.productName }}</div>
                            <div class="col-10 mb-5" style="color: #F7931E; font-size: 18px; ">${{ parseInt(product.productSalePrice) }}</div>
                            <div class="row justify-content-around mx-0 position-absolute bottom-0">
                                <button type="button" class="col-6 btn btn-primary px-0" @click="buyGoCart(product)">直接購買</button>
                                <button type="button" class="col-6 btn btn-outline-primary px-0" @click="addToCart(product)">放入購物車</button>
                            </div>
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
    import { useRouter } from 'vue-router';
    import axios from 'axios'; 

    const showSuccessMessage = inject('showInfoMessage');
    const showErrorMessage = inject('showErrorMessage');
    const isNetworkError = inject('isNetworkError');
    const router = useRouter();
    const shared = inject('shared');
    const config = inject('config');
    const token = inject('token');

    const back = () => {
        // router.push({
        //     name: "sysUser"
        // });
        window.history.back();
    }

    //取得會員資料
    const userInfo = ref();
    const getUserInfo = async() => {
        userInfo.value = shared.userInfo;
    }

    //願望清單
    const wishList = ref({});
    const inWishList = async () => {
        try {
            const response = await axios.post('/api/public/wishList/list', {
                apiToken: token
            });
            if(response.data.success){
                if (response.data.wishList !== null) {
                    wishList.value = response.data.wishList;
                }
            }else{
                showErrorMessage(response.data.message);
            }
        } catch (error) {
            if (!isNetworkError(error)) {
                // console.log('API 請求失敗' + error);
            }
        }
    }
    
    
    //判斷是否在願望清單
    const isInWishList = (productId) => {
        if (wishList.value.length > 0) {
            return wishList.value.some(item => item.productId === productId);
        }
        return false;
    }

    //addToWishList
    const addToWishList = async (PID) => {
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
            inWishList();
        } catch (error) {
            if (!isNetworkError(error)) {
                // console.log('wishListPost API 請求失敗' + error);
            }
        }
    }

    //加入購物車-確認是否有規格選項
    const isAvailableOptions = ref(false);
    //加入購物車
    const cartQty = ref(0);
    const isRun = ref(false);
    const addToCart = async (product) => {
        if (isRun.value) {
            return;
        }
        isRun.value = true;

        await getProductList(product.productId);
        //let productName = productItem.value.metaTitle ? productItem.value.metaTitle : productItem.value.name;
        cartQty.value = await checkCartList(product.productId);
        try {
            if(await attributeCheck(product.productId)) {
                if (!isAvailableOptions.value) {
                    if ((cartQty.value + 1) > ecQuantity.value && !isPreOrder.value && orderType.value != 2) {
                        showErrorMessage("無法將所選數量加到購物車。因為購物車已有" + cartQty.value +"件商品，請至購物車頁面查看。");
                    } 
                    else {
                        const cartListPost = await axios.post(config.contextPath + "/api/public/shoppingCart/addCartItem", {
                            apiToken: token,
                            productId: product.productId,
                            quantity: 1,
                            orderType: orderType.value
                        });
                        if (cartListPost.data.success) {
                            if(hasOther.value){
                                if (productItem.value.militaryPointsYealyQuantity != null && userInfo.value.canUseMilitaryPoint) {
                                    // showSuccessMessage("依總部規定，" + productName + "每年僅能以核配點數購買 " + productItem.value.militaryPointsYealyQuantity + " 件，您本次訂購將可能有部分須以自費金額購買，請知悉。");

                                    showSuccessMessage("依國防部規定:該品類每年僅能以核配點數購買 " + productItem.value.militaryPointsYealyQuantity + " 件，超出部分必須以自費金額購買。");
                                    // console.log("新增至購物車成功。\n" + otherMessage.value);
                                } else if(userInfo.value.canUseMilitaryPoint) {
                                    showSuccessMessage("新增至購物車成功。\n" + otherMessage.value);
                                    // console.log("新增至購物車成功。\n" + otherMessage.value);
                                } else {
                                    showSuccessMessage("新增至購物車成功。");
                                    // console.log("新增至購物車成功。");
                                }
                            } else {
                                if (productItem.value.militaryPointsYealyQuantity != null && userInfo.value.canUseMilitaryPoint) {
                                    // showSuccessMessage("依總部規定，" + productName + "每年僅能以核配點數購買 " + productItem.value.militaryPointsYealyQuantity + " 件，您本次訂購將可能有部分須以自費金額購買，請知悉。");

                                    showSuccessMessage("依國防部規定:該品類每年僅能以核配點數購買 " + productItem.value.militaryPointsYealyQuantity + " 件，超出部分必須以自費金額購買。");
                                    // console.log("新增至購物車成功。\n" + otherMessage.value);
                                } else {
                                    showSuccessMessage("新增至購物車成功。");
                                    // console.log("新增至購物車成功。");
                                }
                            }
                        }
                    }
                } else {
                    router.push({
                        name:'productDetail', 
                        params: { productId: product.productId }
                    });
                }
            }
            isRun.value = false;
        } catch(error) {
            if (!isNetworkError(error)) {
                console.error('API 請求失敗', error);
            }
            isRun.value = false;
        }        
    }

    //直接購買
    const buyGoCart = async(product)=>{
        if (isRun.value) {
            return;
        }
        isRun.value = true;

        await getProductList(product.productId);
        //let productName = productItem.value.metaTitle ? productItem.value.metaTitle : productItem.value.name;
        cartQty.value = await checkCartList(product.productId);     
        try {
            if(await attributeCheck(product.productId)) {
                if (!isAvailableOptions.value) {
                    if ((cartQty.value + 1) > ecQuantity.value && !isPreOrder.value && orderType.value != 2) {
                        showErrorMessage("無法加入購物車。因為所選1件 + 購物車" + cartQty.value +"件已超過庫存數量，請至購物車頁面查看。");
                    } 
                    else {
                        const cartListPost = await axios.post(config.contextPath + "/api/public/shoppingCart/addCartItem", {
                            apiToken: token,
                            productId: product.productId,
                            quantity: 1,
                            orderType: orderType.value
                        });
                        if (cartListPost.data.success) {
                            // console.log("新增至購物車");
                            if(hasOther.value){
                                if (productItem.value.militaryPointsYealyQuantity != null && userInfo.value.canUseMilitaryPoint) {
                                    // showSuccessMessage("依總部規定，" + productName + "每年僅能以核配點數購買 " + productItem.value.militaryPointsYealyQuantity + " 件，您本次訂購將可能有部分須以自費金額購買，請知悉。", null, () => {
                                    //     router.push({name:"cart"});
                                    // console.log("新增至購物車成功。\n" + otherMessage.value);
                                    // });

                                    showSuccessMessage("依國防部規定:該品類每年僅能以核配點數購買 " + productItem.value.militaryPointsYealyQuantity + " 件，超出部分必須以自費金額購買。", null, () => {
                                        router.push({name:"cart"});
                                        // console.log("新增至購物車成功。\n" + otherMessage.value);
                                    });
                                } else if(userInfo.value.memberTcanUseMilitaryPoint) {
                                    showSuccessMessage("新增至購物車成功。\n" + otherMessage.value, null, () => {
                                        router.push({name:"cart"});
                                        // console.log("新增至購物車成功。\n" + otherMessage.value);
                                    });
                                } else {
                                    showSuccessMessage("新增至購物車成功。\n", null, () => {
                                        router.push({name:"cart"});
                                        // console.log("新增至購物車成功。\n");
                                    });
                                }
                            } else {
                                if (productItem.value.militaryPointsYealyQuantity != null && userInfo.value.canUseMilitaryPoint) {
                                    // showSuccessMessage("依總部規定，" + productName + "每年僅能以核配點數購買 " + productItem.value.militaryPointsYealyQuantity + " 件，您本次訂購將可能有部分須以自費金額購買，請知悉。", null, () => {
                                    //     router.push({name:"cart"});
                                    // console.log("新增至購物車成功。\n");
                                    // });

                                    showSuccessMessage("依國防部規定:該品類每年僅能以核配點數購買 " + productItem.value.militaryPointsYealyQuantity + " 件，超出部分必須以自費金額購買。", null, () => {
                                        router.push({name:"cart"});
                                        // console.log("新增至購物車成功。\n");
                                    });
                                } else {
                                    showSuccessMessage("新增至購物車成功。\n", null, () => {
                                        router.push({name:"cart"});
                                        // console.log("新增至購物車成功。\n");
                                    });
                                }
                            }
                        }
                    }
                } else {
                    router.push({
                        name:'productDetail', 
                        params: { productId: product.productId }
                    });
                }
            }
            isRun.value = false;
        } catch(error) {
            if (!isNetworkError(error)) {
                console.error('API 請求失敗', error);
            }
            isRun.value = false;
        }
    };

    //確認購物車是否有該品項並且回傳該商品在購物車的數量
    const checkCartList = async (productId) => {
        try {
            const cartListGet = await axios.post(config.contextPath + "/api/public/shoppingCart/list",{apiToken: token});
            if (orderType.value == 1){
                if (cartListGet.data.cart1){
                    const cartItems = cartListGet.data.cart1.cartItems;
                    for (const item of cartItems) {
                        if (item.productId === productId) {
                            return item.productQuantity;
                        }
                    }
                }
            } else if (orderType.value == 2) {
                if (cartListGet.data.cart2){
                    const cartItems = cartListGet.data.cart2.cartItems;
                    for (const item of cartItems) {
                        if (item.productId === productId) {
                            return item.productQuantity;
                        }
                    }
                }
            } else {
                if (cartListGet.data.cart3){
                    const cartItems = cartListGet.data.cart3.cartItems;
                    for (const item of cartItems) {
                        if (item.productId === productId) {
                            return item.productQuantity;
                        }
                    }
                }
            }
            return 0;
        } catch(error) {
            if (!isNetworkError(error)) {
                console.error('API 請求失敗', error);
            }
        }
    }
    //EC庫存查詢
    const ecQuantity = ref(0);
    //取得商品資料-取得屬性去判斷orderType
    const orderType = ref(1);
    const isPreOrder = ref();
    const productItem = ref();
    const getProductList = async (productId) => {
        try {
            //let productEcQuantity = 0;
            const response = await axios.get("/api/public/catalog/product/" + productId);
            productItem.value = response.data.product;
            const attributes = response.data.product.attributes;
            isPreOrder.value = response.data.product.isPreOrder;

            if (productItem.value.availableOptions.length >= 1) {
                isAvailableOptions.value = true;
            } else {
                isAvailableOptions.value = false;
            }

            //取得商品庫存
            const ecResponse = await axios.post('/api/public/catalog/ecQuantity/query', {
                "id": productId
            });
            if (ecResponse.data.success){
                ecQuantity.value = ecResponse.data.ecQuantity !== null ? ecResponse.data.ecQuantity.saleableQuantity : 0;
            }

            //取得是否為量制品、是否為軍品
            let isMeasurements = false;
            let isMilitaryRestricted = false;
            attributes.forEach(item => {
                if (item.attributeNo === "Measurements") {
                    isMeasurements = true;
                }
                if (item.attributeNo === "MilitaryRestricted") {
                    isMilitaryRestricted = true;
                }
            });
            
            // 1.如果是商品有庫存，判斷是否為軍品
            if (isMilitaryRestricted){
                orderType.value = 1;
            } else {
                orderType.value = 4;
            }
            
            // 2.如果商品是可以預購且沒有庫存，判斷是否為軍品
            if (response.data.product.isPreOrder && ecQuantity.value == 0){
                if (isMilitaryRestricted){
                    orderType.value = 3;
                } else {
                    orderType.value = 6;
                }
            }
            
            // 3.如果商品是量制品 判斷是否為軍品
            if(isMeasurements == true){
                if (isMilitaryRestricted){
                    orderType.value = 2;
                } else {
                    orderType.value = 5;
                }
            }
            // console.log("orderType.value", orderType.value)
        } catch (error) {
            // console.log("EC庫存查詢 API Error: ", error);
        }
    }

    //檢查屬性
    const otherMessage = ref('');
    const hasOther= ref(false);
    const attributeCheck = async(id) => {
        let checkAttribute = [];
        // console.log(id);
        checkAttribute.push(id);
        try {
            const response = await axios.post('/api/public/shoppingCart/attributeCheck', {
                apiToken: token,
                productList: checkAttribute
            });
            if (response.data.success) {
                if(response.data.hasOther) {
                    hasOther.value = response.data.hasOther;
                    otherMessage.value = response.data.message;
                    // console.log(hasOther.value)
                    return true;
                }
                else {
                    return true;
                }
            } else {
                showErrorMessage(response.data.message);
                return false;
            }
        } catch (error) {
            if (!isNetworkError(error)) {
            // console.log('attributeCheck API Error:', error)
            showErrorMessage('目前無法查詢到資料，請稍後再試，或請聯繫客服');
            }
        }
    }

    onMounted(()=>{
        inWishList();
        getUserInfo();
    });
</script>

<style scoped>
.product-img{
    margin-left: 10px;
    height: 100%;
    width:100%;
}
</style>