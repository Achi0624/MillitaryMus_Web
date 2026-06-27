<template>
    <img class="img-fluid addCart" src="@/assets/img/navy/shoppingcarts.png" alt="AddCart"  @click="addToCart(props.product)"/>
</template>

<script setup>
import { inject, ref, defineProps } from 'vue';
import axios from 'axios'; // 導入 Axios 函式庫
import { useRouter } from 'vue-router';

const showErrorMessage = inject('showErrorMessage');
const showSuccessMessage = inject('showInfoMessage');
const token = inject('token');
const needLogin = inject('needLogin');
const config = inject('config');
const router = useRouter();
const isNetworkError = inject('isNetworkError');

const props = defineProps({
    userInfo: Object,
    product: Object
})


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

    if (!await needLogin()) {
        isRun.value = false;
		return;
	}
	
    await getProductList(product.productId);
    //let productName = productItem.value.metaTitle ? productItem.value.metaTitle : productItem.value.name;
    cartQty.value = await checkCartList(product.productId);
	try {
        if(await attributeCheck(product.productId)){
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
                        if(hasOther.value){
                            if (productItem.value.militaryPointsYealyQuantity != null && props.userInfo.canUseMilitaryPoint) {
                                 // showSuccessMessage("依總部規定，" + productName + "每年僅能以核配點數購買 " + productItem.value.militaryPointsYealyQuantity + " 件，您本次訂購將可能有部分須以自費金額購買，請知悉。", null, () => {
                                //     showSuccessMessage("新增至購物車成功。\n" + otherMessage.value);
                                //     console.log("新增至購物車成功。\n" + otherMessage.value);
                                // });
                                showSuccessMessage("依國防部規定:該品類每年僅能以核配點數購買 " + productItem.value.militaryPointsYealyQuantity + " 件，超出部分必須以自費金額購買。", null, () => {
                                    showSuccessMessage("新增至購物車成功。\n" + otherMessage.value);
                                    console.log("新增至購物車成功。\n" + otherMessage.value);
                                });
                            } else if(props.userInfo.canUseMilitaryPoint) {
                                showSuccessMessage("新增至購物車成功。\n" + otherMessage.value);
                                console.log("新增至購物車成功。\n" + otherMessage.value);
                            } else {
                                showSuccessMessage("新增至購物車成功。");
                                console.log("新增至購物車成功。");
                            }
                        } else {
                            if (productItem.value.militaryPointsYealyQuantity != null && props.userInfo.canUseMilitaryPoint) {
                                // showSuccessMessage("依總部規定，" + productName + "每年僅能以核配點數購買 " + productItem.value.militaryPointsYealyQuantity + " 件，您本次訂購將可能有部分須以自費金額購買，請知悉。", null, () => {
                                //     showSuccessMessage("新增至購物車成功。");
                                //     console.log("新增至購物車成功。");
                                // });
                                showSuccessMessage("依國防部規定:該品類每年僅能以核配點數購買 " + productItem.value.militaryPointsYealyQuantity + " 件，超出部分必須以自費金額購買。", null, () => {
                                    showSuccessMessage("新增至購物車成功。");
                                    console.log("新增至購物車成功。");
                                });
                            } else {
                                showSuccessMessage("新增至購物車成功。");
                                console.log("新增至購物車成功。");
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
//確認購物車是否有該品項並且回傳該商品在購物車的數量
const checkCartList = async (productId) => {
	try {
        let cart;
		const cartListGet = await axios.post(config.contextPath + "/api/public/shoppingCart/list",{apiToken: token});
        if (orderType.value == 1) cart = cartListGet.data.cart1
		else if (orderType.value == 2) cart = cartListGet.data.cart2
		else if (orderType.value == 3) cart = cartListGet.data.cart3
        // console.log(cart);
		if (cart){
			const cartItems = cart.cartItems;
			for (const item of cartItems) {
                // console.log(item);
                // console.log(item.productId, productId, item.productId === productId);
				if (item.productId === productId) {
					return item.productQuantity;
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
const isPreOrder = ref();
const orderType = ref(1);
const productItem = ref();
const getProductList = async (productId) => {
    try {
		//let productEcQuantity = 0;
        const response = await axios.get("/api/public/catalog/product/" + productId);
        productItem.value = response.data.product;
        const attributes = response.data.product.attributes;
        isPreOrder.value = response.data.product.isPreOrder;

        //確認是否有規格選項
        if (response.data.product.availableOptions.length >= 1) {
            isAvailableOptions.value = true;
        } else {
            isAvailableOptions.value = false;
        }

        //取得商品庫存
        const ecResponse = await axios.post('/api/public/catalog/ecQuantity/query', {
            "id": productId
        });
        if (ecResponse.data.success){
            ecQuantity.value = ecResponse.data.ecQuantity != null ? ecResponse.data.ecQuantity.saleableQuantity : 0;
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
        console.log("orderType.value", orderType.value)
	} catch (err) {
		console.log(err);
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
                console.log(hasOther.value)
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
            console.log('attributeCheck API Error:', error);
            showErrorMessage('目前無法查詢到資料，請稍後再試，或請聯繫客服');
		}
	}
}
</script>


<style scoped>
    .addCart {
        cursor: pointer; 
        width: 30%; 
        height: auto;
    }
</style>