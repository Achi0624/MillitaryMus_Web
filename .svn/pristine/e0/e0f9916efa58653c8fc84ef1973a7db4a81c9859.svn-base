<template>
	<LayoutWeb>
		<!-- 麵包屑 -->
		<div class="row mx-0">
			<span>
				<router-link :to="{name:'main'}" class="custom-link">
					首頁
				</router-link> 
				<router-link v-for="menu in menuList" :key="menu.id" :to="{ name: 'ProductList', params: { categoryId: menu.id } }" class="custom-link">
					> {{ menu.name }} 
				</router-link>
			</span>
		</div>

		<!-- 商品資訊 -->
		<div class="row mx-0 section bg-white">
			<!-- 商品輪播圖 -->
			<div class="col-md-6 px-0">
				<div class="swiperbox" style="border: 1px solid #787878">
					<swiper
					:spaceBetween="30"
					:centeredSlides="true"
					:pagination="{
					clickable: true,
					}"
					:modules="modules"
					class="mySwiper"
					>
						<swiper-slide v-for="(slide, index) in slides" :key="index">
							<img class="d-block w-100" v-bind:src="slide" alt="error" @click="routerImageView(slidesNonView[index])"/>
						</swiper-slide>
					</swiper>
				</div>
			</div>
			<!-- 商品資訊 -->
			<div class="col-md-6">
				<!-- 商品名稱 -->
				<div class="fw-bold">{{ displayProductName }}</div>
				<!-- 商品價格 一般價格-->
				<div class="row mx-0" v-if="productSalePrice !== productOriginalPrice">
					<div class="col-12 px-2 font-size-14">
						<span style="padding-left: 0.1rem;">一般定價 <span class="font-number">${{ productOriginalPrice }}</span></span>
					</div>
				</div>
				<!-- 商品價格 會員價 & 追縱清單-->
				<div class="row mx-0">
					<div class="col-10 px-2 py-1 " >
						<span v-if="productSalePrice !== productOriginalPrice">會員價</span>
						<span class="font-size-24 priceColor">${{productSalePrice}}</span>
					</div>
					<div class="col-2 circle-container">
						<img class="wish-list-img" v-if="isWishList == true" alt="追蹤清單" src="@/assets/img/navy/Follow_Fill.png" @click="addToWishList()"/>
						<img class="wish-list-img" v-else alt="追蹤清單" src="@/assets/img/navy/Heart.png" @click="addToWishList()"/>
					</div>
				</div>

				<!-- 商品評分 -->
				<div class="row mx-0 mb-2 d-flex" v-if="productItem.scoreAverage !== 0">
					<ScoreView :score="productItem.scoreAverage" :isSizeL="true" style="width: 30%"></ScoreView>
					<span style="width: 12%">{{ productItem.scoreAverage }}</span>
					<span class="left-border" style="width: 40%" @click="goProductScoreList()">
						查看評價({{ productItem.scoreCount }})
					</span>
				</div>
				<div v-else>
					暫無評價(0)
				</div>

				<!-- 紅利折抵金額 -->
				<hr v-if="productItem.bonusPrice !== 0">
				<div class="row mx-0" v-if="productItem.bonusPrice !== 0">
					<div class="col-12 px-2 font-size-14"><span style="padding-left: 0.1rem; color: #333333;">此商品可折抵紅利 <span class="priceColor">{{ productItem.bonusPrice }}</span> 點</span></div>
				</div>
				<!-- 規格尺寸及按鈕 -->
				<hr>
				<div>
					<!-- 規格 -->
					<div class="sku-select">
						<!-- 按鈕樣式 -->
						<div class="row product-color mx-0" v-if="isColorOpen == true">
							<h3 class="font-size-16">{{ colorName }}</h3>
							<ul class="mb-0 p-0">
								<li class="color me-2" v-for="(value, key) in odvColor" :key="key" @click="handleColorClick(value)">
									<input type="radio" :value="value" :checked="selectedColorValue === value" name="Color">
									<label :title=key>{{ value }}</label>
								</li>
							</ul>

							<div class="col-5 mb-3 p-0">	
								<button v-if="productSpecImage" type="button" class="d-inline size size-list btn btn-secondary btn-square" @click="routerImageView(productSpecImage)">尺寸對照表</button>
							</div>
						</div>

						<!-- 下拉選單 -->
						<div class="row product-size" v-if="isSizeOpen == true">
							<div class="col-2 no-wrap" >
								<h3>{{ sizeName }}</h3>
							</div>
							<div class="col-6 px-1" style="padding-left: 20px;">
								<div class="dropdown">
									<button class="btn form-select d-flex justify-content-between align-items-center" type="button" data-bs-toggle="dropdown" aria-expanded="false">
										<span>{{ selectedSizeValue }}</span>
										<span class="text-end pe-4">庫存：{{ getSizeStock(selectedSizeValue) }}</span>
									</button>

									<ul class="dropdown-menu" aria-labelledby="dropdownMenuLink" style="width:100%;">
										<li v-for="(value, key) in odvSize" :key="key" @click="handleSize(value)">
											<button class="dropdown-item d-flex justify-content-between align-items-center" type="button" >
												<span>{{ value }}</span>
												<span class="text-end ">庫存：{{ getSizeStock(value) }}</span>	
											</button>
										</li>
									</ul>
								</div>
							</div>
							<div class="col-4">	
								<button v-if="productSpecImage" type="button" class="d-inline size size-list btn btn-secondary btn-square" @click="routerImageView(productSpecImage)">尺寸對照表</button>
							</div>
						</div>
					</div>

					<!-- 商品數量 -->
					<div class="product-quantity">
						<h3 class="d-inline Quantity">數量</h3>
						<button type="button" class="quantity-button" @click="handleSub()"><img src="@/assets/img/navy/minus_block.png" style="width: 25px; height: 25px;"/></button>
						<input type="text" class="quantity-field" v-model="quantity" @input="handleQuantityInput">
						<button type="button" class="quantity-button" @click="handlePlus()"><img src="@/assets/img/navy/plus_block.png" style="width: 25px; height: 25px;"/></button>
					</div>
					<!-- 預計出貨日期 -->
					<div v-if="preOrderDateOpen" class="mb-3">
						<span class="">預期出貨日期：{{dateFormat(childProductItem.preOrderShippingDate)}}</span>
					</div>
					<!-- 加入購物車按鈕 -->
					<div>
						<button type="button" class="d-inline btn btn-outline-primary btn-lg cart-list-put" @click="addToCart" >
							<img src="@/assets/img/navy/shop-car.png" class="cart-list-icon-put"/>
							<span class="fw-bold">{{ btnCart }}</span><span v-if="preOrderDateOpen" class="cart-list-text-red">(預購)</span>
						</button>
						<button type="button" class="d-inline btn btn-primary btn-lg cart-list" @click="buyGoCart" >
							<img src="@/assets/img/navy/voucher.png" class="cart-list-icon"/>
							<span class="fw-bold">{{ btnBuy }}</span><span v-if="preOrderDateOpen" class="cart-list-text-red">(預購)</span>
						</button>
					</div>
					<!-- 顯示庫存 -->
					<div class="container ec-quantity px-0">
						<div class="row col-8">
							<div class="col-12" v-if="orderType != 2 && orderType != 5 && totalEcQuantityOpen">所有規格總庫存：   {{ecQuantityTotal}}</div>
							<div class="col-12">{{ selectedSizeValue == null && selectedColorValue == null ? "" : "規格" }} {{ selectedSizeValue != null ? selectedSizeValue : selectedColorValue != null ? selectedColorValue : null}} 庫存：   {{ orderType != 2 && orderType != 5 ? ecQuantity : '不限數量'}}</div>
						</div>
						<button v-if="orderType != 2 && orderType != 5" type="button" class="btn btn-primary btn-square col-5" style="background-color: #22425D; background-color: dimgrey; border: 0;" @click="quantityOpen()">門市庫存查詢</button>
					</div>
				</div>
			</div>
		</div>

		<!-- 商品說明、規格及退換貨說明 -->
		<div class="container-fluid bg-white">
			<div class="row mx-0">
				<div class="col p-0">
					<ul class="nav nav-tabs" id="myTab" role="tablist">
						<!-- 商品說明 -->
						<li class="nav-item" role="presentation" style="width:32%;">
							<button class="nav-link active detail" id="detail-tab" data-bs-toggle="tab" type="button" @click="setActiveTab('detail')">商品說明</button>
						</li>
						<!-- 規格 -->
						<li class="nav-item" role="presentation" style="width:34%;">
							<button class="nav-link detail" id="specification-tab" data-bs-toggle="tab" type="button" @click="setActiveTab('specification')">規格</button>
						</li>
						<!-- 退換貨說明 -->
						<li class="nav-item" role="presentation" style="width:34%;">
							<button class="nav-link detail " id="returned-tab" data-bs-toggle="tab" type="button" @click="setActiveTab('returned')">生產履歷</button>
						</li>
					</ul>
				</div>
			</div>

			<div id="myTabContent">
				<!-- 商品說明 -->
				<div v-if="isDetailOpen" class="mt-10px">
					<p v-html="displayDesc"></p>
				</div>
				<div v-if="isDetailOpen" class="mt-10px" id="detail">
					<img :src="value.fileName" v-for="(value, key) in detailImage" :key="key" style="width: 100%;" @click="routerImageView(detailImageNonView[key].fileName)">
				</div>
				<!-- 規格 -->
				<div v-if="isSpecificationOpen" class="mt-10px" id="specification" >
					<p v-html="displaySpec"></p>
				</div>
				<!-- 退換貨說明 -->
				<div v-if="isReturnedOpen" class="mt-10px" id="returned" >
					<p><b>[生產履歷]</b></p>
					<p>生產廠商：臺南企業(股) 臺南廠</p>
					<p>生產批次(號)：202508TWTN003796</p>
					<p>產地：臺灣/臺南</p>
					<p>生產廠商認證：<a href="javascript:void(0)" class="link-view" @click="routerImageView('null', 1)">點擊查看</a></p>
					<p>成品檢驗報告：<a href="javascript:void(0)" class="link-view" @click="routerImageView('null', 2)">點擊查看</a></p>
					<p>產品原產地證明：<a href="javascript:void(0)" class="link-view" @click="routerImageView('null', 3)">點擊查看</a></p>
				</div>
			</div>
		</div>

		<!-- 門市庫存 -->
		<div v-if="isQuantityOpen" class="quantity-overlay" role="dialog" aria-modal="true">
			<div class="quantity-dialog" @click.self="quantityHide()">
				<div class="quantity-panel">
					<div class="quantity-header">
						<div class="title">門市庫存</div>
						<button type="button" class="btn-close" aria-label="Close" @click="quantityHide()"></button>
					</div>

					<div class="quantity-body">
						<!-- 商品名稱 / 顏色 / 尺寸區 -->
						<div class="sku-block">
							<div class="product-title">{{ displayPCProductName }}</div>
							<div v-if="isPcColorOpen" class="product-subtitle">{{ pcColorName }}</div>

							<div v-if="isPcColorOpen" class="product-color-list">
								<label v-for="(value, key) in PcOdvColor" :key="key" class="color-chip">
								<input type="radio" :value="value" :checked="pcColorClick" name="Color">
								<span :title="key">{{ value }}</span>
								</label>
							</div>

							<div v-if="isPcSizeOpen" class="product-subtitle">{{ pcSizeName }}</div>
							<div v-if="isPcSizeOpen" class="product-size">
								<select class="size-select form-select" v-model="quantityForm.size" @change="getProductStoreQuantity()">
								<option v-for="(value, key) in PcOdvSize" :key="key" :value="value">{{ value }}</option>
								</select>
							</div>
						</div>

						<div class="inventory-title">庫存顯示</div>

						<div v-if="quantityList.length === 0" class="empty">
							目前此商品在各門市暫無庫存
						</div>

						<div v-else class="inventory-list">
							<div v-for="(item, index) in quantityList" :key="index" class="inventory-row">
								<div class="store">{{ item.pC_Name }}</div>
								<div class="label">庫存</div>
								<div class="qty">{{ item.saleableQuantity }}</div>
							</div>
						</div>
					</div>
				</div>
			</div>
		</div>


		<!-- 返回按鈕 -->
		<div class="floating-button">
			<img src="@/assets/img/icon/Back4.png" @click="back">
		</div>
	</LayoutWeb>
</template>

<script setup>
import { inject, ref, onMounted} from 'vue';
import LayoutWeb from "@/components/LayoutWeb.vue";
// Import Swiper Vue.js components
import { Swiper, SwiperSlide } from 'swiper/vue';
// Import Swiper styles
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';
import { useRoute } from 'vue-router';
import axios from 'axios'; //導入 Axios 函式庫
import { Autoplay, Pagination, Navigation } from 'swiper/modules';
import ScoreView from '@/components/ScoreView.vue';

const routerProductId = useRoute ();
const config = inject('config');
const shared = inject('shared');
const token = inject('token');
const router = inject('router');
const needLogin = inject('needLogin');
const isNetworkError = inject('isNetworkError');

const modules = [Autoplay, Pagination, Navigation]
const showErrorMessage = inject('showErrorMessage');
const showSuccessMessage = inject('showInfoMessage');
//輪播圖
const slides = ref([]); // 建立一個 ref 變數來儲存輪播項數據
const slidesNonView = ref([]); //導頁用

//產品資訊
const productItem = ref({});
//子產品資訊
const childProductItem = ref({});
/** 按鈕樣式 */
const isColorOpen = ref(false);
/** 下拉選單樣式 */
const isSizeOpen = ref(false);
const isPcColorOpen = ref(false);
const isPcSizeOpen = ref(false);
const isDetailOpen = ref(true);
const isSpecificationOpen = ref(false);
const isReturnedOpen = ref(false);
const ecQuantity = ref(0); //門市庫存量
const isQuantityOpen = ref(false);//門市庫存
const specificationCount = ref(0); //門市庫存的CSS條件
const totalEcQuantityOpen =ref(false);
const preOrderDateOpen = ref(false);

//const odv = ref({});
const odvSize = ref([]);
const odvColor = ref([]);
const PcOdvSize = ref([]);
const PcOdvColor = ref([]);
const selectedColorValue = ref(null);
const selectedSizeValue = ref(null);
const colorName = ref();
const sizeName = ref();
const pcColorName = ref();
const pcSizeName = ref();
// const quantityOptionName =ref();
const quantity = ref(1);
const productContent = ref(null);
//const productTraceability = ref([]);//生產履歷商品 圖檔
const productSpecImage = ref(); //尺寸對照表 圖檔
const detailImage = ref([]); //商品說明 圖檔
const detailImageMain = ref([]); //主商品-商品說明圖檔
const detailImageSub = ref([]); //子商品-商品說明圖檔
const detailImageNonView = ref([]); //商品說明圖檔 導頁用
const detailImageNonViewMain = ref([]); //商品說明圖檔 導頁用
const detailImageNonViewSub = ref([]); //商品說明圖檔 導頁用
const productFileViewModels = ref([]);//商品圖檔(User-Content) 變更變數名稱productFiles->productFileViewModels
const productFiles = ref([]); //商品圖檔
const btnCart = ref("放入購物車");
const btnBuy = ref("直接購買");
const displayProductName = ref('');
const displayDesc = ref('');
const displaySpec= ref('');
const displayPCProductName = ref('');
const chlidProductList = ref();
const productOriginalPrice = ref();
const productSalePrice = ref();
const isRun = ref(false);

const quantityForm = ref({
    id: null,
    color: null,
	size: null
});
const quantityList = ref([]);
const ecQuantityList = ref();

//取得會員資料
const userInfo = ref();
const getUserInfo = async() => {
	//console.log("取得會員資料");
	userInfo.value = shared.userInfo;
}

//取得商品資訊
const fetchProduct = async () => {
	try {
		const productGet = await axios.get('/api/public/catalog/product/'+ queryProductId.value);
		console.log("取得商品資訊", productGet.data);

		if(!productGet.data.success) {
			showErrorMessage("商品已下架。", back());
			return;
		}

		productItem.value = productGet.data.product; //商品所有內容
		productOriginalPrice.value = productItem.value.originalPrice;
		productSalePrice.value = productItem.value.salePrice; 

		productItem.value.scoreAverage = parseFloat(productItem.value.scoreAverage.toFixed(1));
		//規格相關
		isColorOpen.value= productItem.value.availableOptions.some(option => option.optionType === 2); //判斷規格按鈕樣式
		isSizeOpen.value = productItem.value.availableOptions.some(option => option.optionType === 1); //判斷規格下拉選單	
		isPcColorOpen.value= productItem.value.pcAvailableOptions.some(option => option.optionType === 2); //判斷規格按鈕樣式
		isPcSizeOpen.value = productItem.value.pcAvailableOptions.some(option => option.optionType === 1); //判斷規格下拉選單
		//odv.value = productItem.value.optionDisplayValues; //將商品的型號(規格(顏色尺寸)) 存入odv
		
		chlidProductList.value = productItem.value.variations;
		console.log("chlidProductList", chlidProductList.value);
		
		// ecQuantity.value = productItem.value.ecQuantity;
		if (isPcColorOpen.value) {
			quantityForm.value.color = productItem.value.pcAvailableOptions[0].values[0];
			PcOdvColor.value = productItem.value.pcAvailableOptions[0].values;
			pcColorName.value = productItem.value.pcAvailableOptions[0].optionName;
			specificationCount.value = 2;
		}
		if (isPcSizeOpen.value) {
			quantityForm.value.size = productItem.value.pcAvailableOptions[0].values[0];
			PcOdvSize.value = productItem.value.pcAvailableOptions[0].values;
			pcSizeName.value = productItem.value.pcAvailableOptions[0].optionName;
			specificationCount.value = 1;
		}
		
		//主商品圖檔
		var productFileViewTemp = productItem.value.productFileViewModels;
		var productFileTemp = productItem.value.productFiles;
		productFileViewTemp.sort((a, b) => a.fileDisplayPlace - b.fileDisplayPlace);
		productFileTemp.sort((a, b) => a.fileDisplayPlace - b.fileDisplayPlace);
		productFileViewTemp.forEach(x => {
			if(x.fileDisplayPlace === 5){
				detailImageMain.value.push(x);
			}
		});
		productFileTemp.forEach(x => {
			if(x.fileDisplayPlace === 5){
				detailImageNonViewMain.value.push(x);
			}
		});

		displayProductName.value = productItem.value.metaTitle ? productItem.value.metaTitle : productItem.value.name;
		displayPCProductName.value = productItem.value.metaTitle ? productItem.value.metaTitle : productItem.value.name;
		displayDesc.value = productItem.value.description;
		displaySpec.value = productItem.value.specification;
		//displayProductName.value = productItem.value.name;
		//console.log("-- displayProductName.value:" + displayProductName.value);
		// console.log(selectedColorValue.value, selectedSizeValue.value);
		await getProductList(queryProductId.value);
		await ecTotalQuantity();

		var optionLength = productItem.value.availableOptions.length;
		//console.log('optionLength:', optionLength)
		if (optionLength != 0) {
			totalEcQuantityOpen.value = true;
			//console.log("--flag 1 productItem.value.availableOptions", productItem.value.availableOptions);
			for (let t in productItem.value.availableOptions){
				if(productItem.value.availableOptions[t].optionType == 1){
					sizeName.value = productItem.value.availableOptions[t].optionName;
					odvSize.value = productItem.value.availableOptions[t].values;
					//console.log("odvSize", odvSize.value);
					//console.log("--flag 2 ecQuantityTotal.value", ecQuantityTotal.value);
					if (ecQuantityTotal.value !== 0){
						for (let i in odvSize.value) {
							await totalQuantity(selectedColorValue.value, odvSize.value[i]);
							if (ecQuantity.value != 0){
								selectedSizeValue.value = odvSize.value[i];
								specificationCount.value = 1;
								break
							} 
						}
					} else {
						selectedSizeValue.value = odvSize.value[0];
						specificationCount.value = 1;
						await totalQuantity(selectedColorValue.value, odvSize.value[0]);
					} 
				} else if (productItem.value.availableOptions[t].optionType == 2) {
					colorName.value = productItem.value.availableOptions[t].optionName;
					odvColor.value = productItem.value.availableOptions[t].values;
					if (ecQuantityTotal.value !== 0){
						for(let i in odvColor.value) {
							await totalQuantity(odvColor.value[i], selectedSizeValue.value);
							if (ecQuantity.value != 0){
								selectedColorValue.value = odvColor.value[i];
								specificationCount.value = 1;
								break
							}
						}
					} else {
						selectedColorValue.value = odvColor.value[0];
						specificationCount.value = 1;
						await totalQuantity(odvColor.value[0], selectedSizeValue.value);
					}
				}
			}
		} else {
			await totalQuantity(selectedColorValue.value, selectedSizeValue.value);
		}

		const optionDisplayValuesLength = Object.keys(productItem.value.optionDisplayValues).length;
		if (optionDisplayValuesLength != 0) {
			if (productItem.value.isAutoRemove && optionLength == 0){
				showSuccessMessage("此商品的所有規格已無庫存，且不開放預購", function() {
					back();
				})
			}
		} else {
			if (productItem.value.isAutoRemove && !productItem.value.isPreOrder && ecQuantity.value <= 0 && orderType !== 2){
				showSuccessMessage("商品已無庫存，且未開放預購", function() {
					back();
				})
			}
		}

		if (productGet.data.menu != null){
			navigateToMenuList(productGet.data.menu);
		}
	} catch (error) {
		if (!isNetworkError(error)) {
			console.error('API 請求失敗', error);
		}
	}
};

//更改詳細規格裡面圖片的大小
const changeImageSize = (content) => {
  if (content) {
    const tempDiv = document.createElement('div');
    tempDiv.innerHTML = content;
    const images = tempDiv.querySelectorAll('img');
    images.forEach(image => {
      image.style.width = '100%'; // 將所有圖片的寬度變更為100%，您可以根據需要進行調整
    });
    return tempDiv.innerHTML;
  }
  return content; // 如果內容為空，直接返回原內容
}

//按鈕樣式-選擇顏色後存入對應的位置
const handleColorClick = (colorKey) => {
	selectedColorValue.value = colorKey;
	quantityForm.value.color = colorKey;
	quantity.value = 1;
	totalQuantity(selectedColorValue.value, selectedSizeValue.value);
}

//下拉選單-選擇規格後存入對應的位置
const handleSize = (sizeKey) => {
	//console.log(sizeKey);
	selectedSizeValue.value = sizeKey;
	quantityForm.value.size = sizeKey;
	quantity.value = 1;
	totalQuantity(selectedColorValue.value, selectedSizeValue.value);
}

//門市庫存-按鈕樣式-規格點擊後直接查詢庫存
const pcColorClick = (colorKey) => {
	quantityForm.value.color = colorKey;
	getProductStoreQuantity();
}

//數量增加
const handlePlus = () => {
	if (quantity.value < ecQuantityList.value) {
		quantity.value++;
	} else if (childProductItem.value.isPreOrder && quantity.value < 100){
		quantity.value++;
	}
}

//數量減少
const handleSub =  () => {
	if (quantity.value > 1) {
		quantity.value--;
	}
}

//門市庫存查詢顯示
const quantityOpen = async() => {
	isQuantityOpen.value = true;
	if(isPcColorOpen.value == false){
		quantityForm.value.color = null;
	}
	if(isPcSizeOpen.value == false){
		quantityForm.value.size = null;
	}
	getProductStoreQuantity();
}

//門市庫存查詢隱藏
const quantityHide = ()=> {
	isQuantityOpen.value = false;
}

//詳細規格資訊切換判斷
function setActiveTab(tabName) {
	isDetailOpen.value = tabName === 'detail';
	isSpecificationOpen.value = tabName === 'specification';
	isReturnedOpen.value = tabName === 'returned';
	// 如果還有其他的tab，可以在這裡添加類似的邏輯
}

//檢查屬性
const otherMessage = ref('');
const hasOther= ref(false);
const attributeCheck = async() => {
	let checkAttribute = [];
	checkAttribute.push(productItem.value.id);
	try {
		const response = await axios.post('/api/public/shoppingCart/attributeCheck', {
			apiToken: token,
			productList: checkAttribute
		});
		if (response.data.success) {
			if(response.data.hasOther) {
				hasOther.value = response.data.hasOther;
				otherMessage.value = response.data.message;
				//console.log(hasOther.value)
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
			console.log('attributeCheck API Error:', error)
			showErrorMessage('目前無法查詢到資料，請稍後再試，或請聯繫客服');
		}
	}
}

//直接購買，點擊後 加入購物車並導頁至購物車頁面
const buyGoCart = async()=>{
	if (isRun.value) {
        return;
    }
    isRun.value = true;

	if (!await needLogin()) {
		isRun.value = false;
		return;
	}
	const color = selectedColorValue.value;
	const size = selectedSizeValue.value;
	const qty = quantity.value;
	let productId = '';
	productId = findProductId(color, size);
	console.log("顏色：" + color, "Size:" + size, "數量：" + qty, "ID: " + productId);
	await getProductList(productId);
	//await queryChildProductData(productId);
	cartQty.value = await checkCartList(productId); // 購物車已有數量
	console.log("cartQty.value", cartQty.value);
	try {
		if (await attributeCheck()){
			if ((cartQty.value + qty) > ecQuantityList.value && !childProductItem.value.isPreOrder && orderType.value != 2) {
				showErrorMessage("無法將所選數量加到購物車。因為購物車已有" + cartQty.value +"件商品，請至購物車頁面查看。");
			} else if ((cartQty.value + qty) > ecQuantityList.value && childProductItem.value.isPreOrder && !childProductItem.value.preOrderShippingDate && orderType.value != 2) {
				showErrorMessage("商品即將開放預購！");
			} else {
				const cartListPost = await axios.post(config.contextPath + "/api/public/shoppingCart/addCartItem", {
						apiToken: token,
						productId: productId,
						quantity: qty,
						orderType: orderType.value
					});
				if (cartListPost.data.success) {
					console.log("新增至購物車");
					if(hasOther.value){
						if (productItem.value.militaryPointsYealyQuantity != null && userInfo.value.canUseMilitaryPoint) {
							showSuccessMessage("依國防部規定:該品類每年僅能以核配點數購買 " + productItem.value.militaryPointsYealyQuantity + " 件，超出部分必須以自費金額購買。", null, () => {
								router.push({name:"cart"});
								console.log("新增至購物車成功。\n" + otherMessage.value);
							});
						} else if(userInfo.value.canUseMilitaryPoint) {
							showSuccessMessage("新增至購物車成功。\n" + otherMessage.value, null, () => {
								router.push({name:"cart"});
								console.log("新增至購物車成功。\n" + otherMessage.value);
							});
						} else {
							showSuccessMessage("新增至購物車成功。\n", null, () => {
								router.push({name:"cart"});
								console.log("新增至購物車成功。\n");
							});
						}
					} else {
						if (productItem.value.militaryPointsYealyQuantity != null && userInfo.value.canUseMilitaryPoint) {
							showSuccessMessage("依國防部規定:該品類每年僅能以核配點數購買 " + productItem.value.militaryPointsYealyQuantity + " 件，超出部分必須以自費金額購買。", null, () => {
								router.push({name:"cart"});
								console.log("新增至購物車成功。\n");
							});
						} else {
							showSuccessMessage("新增至購物車成功。\n", null, () => {
								router.push({name:"cart"});
								console.log("新增至購物車成功。\n");
							});
						}
					}
				}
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

//加入購物車
const cartQty = ref(0);
const addToCart = async () => {
	if (isRun.value) {
        return;
    }
    isRun.value = true;

	if (!await needLogin()) {
		isRun.value = false;
		return;
	}
	const color = selectedColorValue.value;
	const size = selectedSizeValue.value;
	const qty = quantity.value;
	let productId = '';
	productId = findProductId(color, size);
	// console.log("顏色：" + color, "Size:" + size, "數量：" + qty, "ID: " + productId);
	await getProductList(productId);
	//await queryChildProductData(productId);
	cartQty.value = await checkCartList(productId);
	try {
		if (await attributeCheck()){
			if ((cartQty.value + qty) > ecQuantityList.value && !childProductItem.value.isPreOrder && orderType.value != 2) {
				showErrorMessage("無法加入購物車。因為所選" + qty + "件 + 購物車" + cartQty.value +"件已超過庫存數量，請至購物車頁面查看。");
			} else if ((cartQty.value + qty) > ecQuantityList.value && childProductItem.value.isPreOrder && !childProductItem.value.preOrderShippingDate && orderType.value != 2) {
				showErrorMessage("商品即將開放預購！");
			} else {
				const cartListPost = await axios.post(config.contextPath + "/api/public/shoppingCart/addCartItem", {
					apiToken: token,
					productId: productId,
					quantity: qty,
					orderType: orderType.value
				});
				if (cartListPost.data.success) {
					console.log("hasOther.value", hasOther.value);
					if(hasOther.value){
						if (productItem.value.militaryPointsYealyQuantity != null && userInfo.value.canUseMilitaryPoint) {
							showSuccessMessage("依國防部規定:該品類每年僅能以核配點數購買 " + productItem.value.militaryPointsYealyQuantity + " 件，超出部分必須以自費金額購買。", null, () => {
								showSuccessMessage("新增至購物車成功。\n" + otherMessage.value);
								console.log("新增至購物車成功。\n" + otherMessage.value);
							});
						} else if(userInfo.value.canUseMilitaryPoint) {
							showSuccessMessage("新增至購物車成功。\n" + otherMessage.value);
							console.log("新增至購物車成功。\n" + otherMessage.value);
						} else {
							showSuccessMessage("新增至購物車成功。");
							console.log("新增至購物車成功。");
						}
					} else {
						if (productItem.value.militaryPointsYealyQuantity != null && userInfo.value.canUseMilitaryPoint) {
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
				else
				{
					showErrorMessage(cartListPost.data.message);
				}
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
		const cartListGet = await axios.post(config.contextPath + "/api/public/shoppingCart/list",{apiToken: token});
		console.log(cartListGet.data)
		let cart;
		if (orderType.value == 1) cart = cartListGet.data.cart1
		else if (orderType.value == 2) cart = cartListGet.data.cart2
		else if (orderType.value == 3) cart = cartListGet.data.cart3
		else if (orderType.value == 4) cart = cartListGet.data.cart4
		else if (orderType.value == 5) cart = cartListGet.data.cart5
		else if (orderType.value == 6) cart = cartListGet.data.cart6
		if (cart){
			const cartItems = cart.cartItems;
			for (const item of cartItems) {
				if (item.productId === productId) {
					console.log("item.productQuantity", item.productQuantity);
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

//查詢子商品ID
const findProductId = (color, size) => {
	// console.log(color, size);
	if (isColorOpen.value && isSizeOpen.value) {
		if (color != null) {
			if (size != null) {
				for (let key in productItem.value.variations) {
					let ischeck = 0;
					for (let option in productItem.value.variations[key].options) {
						if (productItem.value.variations[key].options[option].optionId == 1 && productItem.value.variations[key].options[option].value === color) {
							ischeck++;
						}
						if (productItem.value.variations[key].options[option].optionId == 2 && productItem.value.variations[key].options[option].value === size) {
							ischeck++;
						}
						if (ischeck == 2) {
							return productItem.value.variations[key].id;
						}
					}
				}
			} else {
				showErrorMessage("請選擇尺寸");
			}
		} else {
			showErrorMessage("請選擇顏色");
		}
	} else if (isColorOpen.value && !isSizeOpen.value) {
		if (color != null) {
			for (let key in productItem.value.variations) {
				for (let option in productItem.value.variations[key].options) {
					// if (productItem.value.variations[key].options[option].optionId == 1 && productItem.value.variations[key].options[option].value === color) {
					if (productItem.value.variations[key].options[option].value === color) {
						return productItem.value.variations[key].id;
					}
				}
			}
		} else {
			showErrorMessage("請選擇尺寸");
		}
	} else if (!isColorOpen.value && isSizeOpen.value) {
		if (size != null) {
			// console.log("productItem.value.variations", productItem.value.variations);
			for (let key in productItem.value.variations) {
				for (let option in productItem.value.variations[key].options) {
					// if (productItem.value.variations[key].options[option].optionId == 2 && productItem.value.variations[key].options[option].value === size) {
					if (productItem.value.variations[key].options[option].value === size) {
						return productItem.value.variations[key].id;
					}
				}
			}
		} else {
			showErrorMessage("請選擇尺寸");
		}
	} else {
		return queryProductId.value
	}
}

//pc查詢子商品ID
const pcFindProductId = (color, size) => {
	//console.log("pcFindProductId", color, size);
	if (isPcColorOpen.value && isPcSizeOpen.value) {
		if (color != null) {
			if (size != null) {
				for (let key in productItem.value.variations) {
					let ischeck = 0;
					for (let option in productItem.value.variations[key].optionCombinations) {
						if (productItem.value.variations[key].options[option].optionType == 2 && productItem.value.variations[key].optionCombinations[option].value === color) {
							ischeck++;
						}
						if (productItem.value.variations[key].options[option].optionType == 1 && productItem.value.variations[key].optionCombinations[option].value === size) {
							ischeck++;
						}
						if (ischeck == 2) {
							return productItem.value.variations[key].id;
						}
					}
				}
			} else {
				showErrorMessage("請選擇尺寸");
			}
		} else {
			showErrorMessage("請選擇顏色");
		}
	} else if (isPcColorOpen.value && !isPcSizeOpen.value) {
		if (color != null) {
			for (let key in productItem.value.variations) {
				for (let option in productItem.value.variations[key].optionCombinations) {
					// if (productItem.value.variations[key].options[option].optionId == 1 && productItem.value.variations[key].options[option].value === color) {
					if (productItem.value.variations[key].optionCombinations[option].value === color) {
						return productItem.value.variations[key].id;
					}
				}
			}
		} else {
			showErrorMessage("請選擇尺寸");
		}
	} else if (!isPcColorOpen.value && isPcSizeOpen.value) {
		if (size != null) {
			// console.log("productItem.value.variations", productItem.value.variations);
			for (let key in productItem.value.variations) {
				for (let option in productItem.value.variations[key].optionCombinations) {
					// if (productItem.value.variations[key].options[option].optionId == 2 && productItem.value.variations[key].options[option].value === size) {
					if (productItem.value.variations[key].optionCombinations[option].value === size) {
						return productItem.value.variations[key].id;
					}
				}
			}
		} else {
			showErrorMessage("請選擇尺寸");
		}
	} else {
		return queryProductId.value
	}
}

//是否加入願望清單
const isWishList = ref(false);
const wishList = ref({});
const inWishList = async () => {
	try {
		const wishListGet = await axios.post(config.contextPath + "/api/public/wishList/list",{apitoken: token});
		wishList.value = wishListGet.data.wishList;
		isWishList.value = wishList.value.some(option => option.productId === parseInt(queryProductId.value, 10));
	} catch (error) {
		if (!isNetworkError(error)) {
		console.log('API 請求失敗' + error);
		}
	}

}

//加入願望清單
const addToWishList = async () => {
	if (isRun.value) {
        return;
    }
    isRun.value = true;

	if (!await needLogin()) {
		isRun.value = false;
		return;
	}
	try {
		if (isWishList.value){
			await axios.post(config.contextPath + "/api/public/wishList/addOrRemoveItem", {
				apiToken: token,
				productId: queryProductId.value,
				isRemoved: true
			})
			// console.log("從追蹤清單中移除");
			showSuccessMessage("從追蹤清單中移除");
			isWishList.value = false;
		} else{
			await axios.post(config.contextPath + "/api/public/wishList/addOrRemoveItem", {
				apiToken: token,
				productId: queryProductId.value,
				isRemoved: false
			})
			// console.log("新增至追蹤清單中");
			showSuccessMessage("新增至追蹤清單中");
			isWishList.value = true;
		}
		inWishList();
		isRun.value = false;
	} catch (error) {
		if (!isNetworkError(error)) {
			console.log('wishListPost API 請求失敗' + error);
		}
		isRun.value = false;
	}
}

//門市庫存查詢
const getProductStoreQuantity = () => {
	quantityForm.value.id = pcFindProductId(quantityForm.value.color, quantityForm.value.size)
	//console.log("quantityForm.value.id", quantityForm.value.id)
	axios.post('/api/public/catalog/pcQuantity/query', quantityForm.value).then(res => {
		if (res.data.success) {
			//console.log("門市庫存查詢", res.data);
			quantityList.value = res.data.queryResult.pcQuantityList;
		} else {
			showErrorMessage(res.data.message);
		}
	}).catch(function (error) {
		if (!isNetworkError(error)) {
		console.log(error);
		}
	}).finally(function () {
	});
}

//EC庫存查詢 by option
const totalQuantity = async (color, size) => {
	//先查詢子商品ID
	let productId = '';
	productId = findProductId(color, size);
	// console.log(color, size, productId);
	// console.log("productId:", productId);

	await queryChildProductData(productId);
	try{
		const response = await axios.post('/api/public/catalog/ecQuantity/query', {
			"id": productId
		});
		//console.log("totalQuantity", response.data)
		if (response.data.success){
			ecQuantityList.value = response.data.ecQuantity !== null ? response.data.ecQuantity.saleableQuantity : 0;
			ecQuantity.value = response.data.ecQuantity !== null ? response.data.ecQuantity.saleableQuantity : 0;
			isPreOrder();
		} else {
			showErrorMessage("查無此商品");
		}	
		// console.log(ecQuantityList.value);
	} catch (err) {
		console.log(err);
	}
}

//EC總庫存查詢
const ecQuantityTotal = ref(0);
const ecTotalQuantity = async () => {
	try{
		const response = await axios.post('/api/public/catalog/ecQuantity/query/total', {
			"id": queryProductId.value
		});
		if (response.data.success){
			ecQuantityTotal.value = response.data.totalQuantity;
		} else {
			showErrorMessage("查無此商品");
		}	
	} catch (err) {
		console.log(err);
	}
}

//取得商品資料-取得屬性去判斷orderType
const orderType = ref(1);
const getProductList = async (productId) => {
	try {
		let productEcQuantity = 0;
		const response = await axios.get("/api/public/catalog/product/" + productId);
		const attributes = response.data.product.attributes;

		//取得商品庫存
		const ecResponse = await axios.post('/api/public/catalog/ecQuantity/query', {
			"id": productId
		});
		if (ecResponse.data.success){
			productEcQuantity = ecResponse.data.ecQuantity !== null ? ecResponse.data.ecQuantity.saleableQuantity : 0;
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
		if (response.data.product.isPreOrder && productEcQuantity == 0){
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

//確認輸入的數量
const handleQuantityInput = () => {
	let inputValue = quantity.value.toString(); // 將輸入值轉換為字串
	inputValue = inputValue.replace(/\./g, ''); // 去除小數點
	const parsedValue = parseInt(inputValue, 10); // 轉換為整數
	if (productItem.value.isPreOrder && ecQuantityList.value == 0){
		// 在輸入事件中驗證輸入值
		if (isNaN(parsedValue) || parsedValue <= 0) {
			quantity.value = 1; // 如果值無效，設定為0
		} else if (parsedValue > 100){
			quantity.value = 100; //數量大於總庫存 設定為總庫存
		} else {
			// 如果輸入包含小數部分，將其向下取整為最接近的整數
			quantity.value = parsedValue;
		}
	} else {
		// 在輸入事件中驗證輸入值
		if (isNaN(parsedValue) || parsedValue <= 0) {
			quantity.value = 1; // 如果值無效，設定為0
		} else if (parsedValue > ecQuantityList.value){
			quantity.value = ecQuantityList.value; //數量大於總庫存 設定為總庫存
		} else {
			// 如果輸入包含小數部分，將其向下取整為最接近的整數
			quantity.value = parsedValue;
		}
	}
}

//判斷是否為可預購商品
const isPreOrder = () => {
	preOrderDateOpen.value = childProductItem.value.isPreOrder 
		&& childProductItem.value.preOrderShippingDate //批
		&& ecQuantity.value <= 0 
		&& orderType.value != 2 
		&& orderType.value != 5;
}

//日期格式化(西元年-月-日)
const dateFormat = (value) => {
    if (value==null) return "";
	return moment(String(value)).format('YYYY-MM-DD')
};

//麵包屑(館別)
const menuList = ref([]);
const navigateToMenuList = async(menu)=>{
	menuList.value.push({ id: menu.MenuId, name: menu.MenuName });
	if (menu.ChildItems && menu.ChildItems.length > 0) {
		menu.ChildItems.forEach(childMenu => {
			navigateToMenuList(childMenu);
		});
	}
};

//回上一頁
const back = () => {
	window.history.back();
}

//導頁至圖片檢視頁面
const routerImageView = (file, phType) => {
	router.push({
		name: "noticeimg", 
		params: { imgfilename: file },
		query: { phType: phType }
	});
}

const queryProductId = ref(null);
onMounted( async() => {
	queryProductId.value = routerProductId.params.productId;
	quantityForm.value.id = routerProductId.params.productId;
	window.localStorage.setItem('anchorProductId', queryProductId.value);
	fetchProduct();
	inWishList();	
	getReturnOrExchangeData();
	getUserInfo();
	//ecTotalQuantity();
	// console.log("ApiToken: " + token);
	// console.log("ProductId: " + queryProductId.value);
});

// 退換貨說明查詢
const returnOrExchangeContent = ref("");
let getReturnOrExchangeData = async()=>{
    try{
        const response = await axios.get('/api/public/member/getNotice?type=returnOrExchange');
        returnOrExchangeContent.value = response.data.content;
    } catch(error) {
        if (!isNetworkError(error)) {
            console.error('API請求失敗', error);
        }
    }
}

//查詢子商品
const queryChildProductData = async(productId) => {
	try {
		slides.value = [];
		detailImage.value = [];
		const childProduct = await axios.get('/api/public/catalog/product/' + productId);
		childProductItem.value = childProduct.data.product; //子商品所有內容
		// console.log("子商品所有內容", childProductItem.value)
		displayDesc.value = childProductItem.value.description;
		displaySpec.value = childProductItem.value.specification;
		productOriginalPrice.value = childProductItem.value.originalPrice;
		productSalePrice.value = childProductItem.value.salePrice;
		productContent.value = changeImageSize(childProductItem.value.description); //商品詳細(包含圖片變更大小)
		
		//子商品圖檔
		productFileViewModels.value = childProductItem.value.productFileViewModels;
		productFiles.value = childProductItem.value.productFiles;
		// console.log("-- productFileViewModels:", productFileViewModels);
		productFileViewModels.value.sort((a, b) => a.fileDisplayPlace - b.fileDisplayPlace);
		productFiles.value.sort((a, b) => a.fileDisplayPlace - b.fileDisplayPlace);
		productFileViewModels.value.forEach (x => {
			// console.log("-- file:", x);
			if (x.fileDisplayPlace == 1) {
				//商品主圖
				slides.value.push(x.fileName);
			} else if (x.fileDisplayPlace == 2) {
				//商品副圖
				slides.value.push(x.fileName);
			} else if (x.fileDisplayPlace == 5) {
				//商品說明圖檔
				detailImageSub.value.push(x);
			}
		})
		productFiles.value.forEach (x => {
			// console.log("-- file:", x);
			if (x.fileDisplayPlace == 1) {
				//商品主圖
				slidesNonView.value.push(x.fileName);
			} else if (x.fileDisplayPlace == 2) {
				//商品副圖
				slidesNonView.value.push(x.fileName);
			} else if (x.fileDisplayPlace == 3) {
				//尺寸比較表圖檔
				productSpecImage.value = x.fileName
			} else if (x.fileDisplayPlace == 5) {
				//商品說明圖檔
				detailImageNonViewSub.value.push(x);
			}
		})

		//如果主商品的情境圖有
		if (detailImageMain.value.length == 0) {
			detailImage.value = detailImageSub.value;
			detailImageNonView.value = detailImageNonViewSub.value;
		} else {
			detailImage.value = detailImageMain.value;
			detailImageNonView.value = detailImageNonViewMain.value;
		}

	} catch (error) {
		if (!isNetworkError(error)) {
			console.error('API 請求失敗', error);
		}
	}
}

// 下拉選單-查詢庫存
const getSizeStock = (size) => {
	//console.log("getSizeStock開始 參數:", size);
    const product = chlidProductList.value.find(item => {
        return item.options.some(option => option.value === size);
    });
	//console.log("getSizeStock確認點 product:", product);
    if (product) {
        return product.stockQuantity;
    }

    return 0;
};

//導頁至圖片檢視頁面
const goProductScoreList = () => {
	router.push({
		name: "productScoreList", 
		params: { id: queryProductId.value }
	});
}
</script>

<style scoped>
.btn-square {
	border-radius: 0px;
}
.cart-list{
	width: 100%;
	height: 50px;
	margin-right: 1px;
	margin-bottom: 10px;
	border-radius: 50px;
}
.cart-list-icon {
	width: 30px;
    height: 30px;
    margin-right: 1px;
	margin-left: -8px;
    margin-bottom: 5px;
}

.cart-list-put{
	width: 100%;
	height: 50px;
	margin-right: 1px;
	margin-bottom: 10px;
	border-radius: 50px;
}
.cart-list-icon-put {
	width: 30px;
    height: 30px;
    margin-right: 1px;
    margin-bottom: 5px;
	filter: invert(100%);
}

.cart-list-text-red {
	font-weight: bold;
	color: #Ef5D35;
}

.custom-link {
	color: #666666;
}

.form-select {
	border-radius: 0px;
	height: 2.25rem;
	border: 1px solid #666;
}
.product-size {
	margin-bottom: 20px;
	display: flex; /* ★ */
	align-items: center; /* ★ */

}
.product-size .size{
    margin-right: 5px;
    margin-bottom: 5px;
}
.product-size .size-select{
	width: 100%;
}
.product-size .size-list{
    height: 1.7rem;
    font-size: 14px;
    padding: 0px 0.7rem;
}
.product-color .color{
	width: 90px;
	height: 40px;
}
.product-color li{
	list-style-type: none;
	position: relative;
    float: left;
    cursor: pointer;
}
.product-color input{
	left: -9999px;
	position: absolute;
}
.product-color label{
	width: 90px;
    height: 30px;
    float: right;
    display: block;
    color: #666666;
    font-size: 16px;
    text-align: center;
    border: 1px solid #666666;
    font-weight: normal;
}
.product-color label:hover {
	cursor: pointer;
	font-weight: bold;
}
.product-color input:checked ~ label {
    color: #FFF;
    /* border-color: #18ba9b; */
	background: #2B897B;
}
.product-quantity{
	margin-bottom: 20px;
}
.product-quantity .Quantity{
	margin-right: 10px;
	font-size: 16px;
}
.product-quantity .quantity-button{
	color: #666;
    width: 55px;
    height: 45px;
    padding: 7px;
    border: none;
    outline: none;
    cursor: pointer;
    font-size: 20px;
    background: #fff;
    text-align: center;
    font-weight: normal;
    white-space: nowrap;
    display: inline-block;
    background-image: none;
	border: 1px #666 solid;
	border-radius: 0px;
}
.product-quantity .quantity-field {
    width: 55px;
    height: 45px;
    outline: none;
    margin: 0 -4px;
	padding: 6px;
    font-size: 20px;
    text-align: center;
	display: inline-block;
    border: 1px #666 solid;
	border-radius: 0px;
}
.price {
	margin-top: 1rem;
    /* margin-bottom: 1rem; */
    font-size: 1.125rem;
}
.detail {
	--bs-nav-link-padding-x: 0.8rem;
    --bs-nav-link-padding-y: 0.5rem;
}
.nav ul {
	display: -webkit-flex;
	display: flex;
	-webkit-flex-direction: row;
	flex-direction: row;
	justify-content: space-between;
	width: 100%;
	padding-left: 0px;
}
.nav button {
	width: 100%;
}
.nav-link.detail {
	background-color: #E0E0E0;
	color: var(--bs-secondary);
	border-radius: 0;
	height: 40px;
	font-size: 16px;
}
.nav-link.active.detail {
	background-color: white;
	color: var(--bs-secondary);
	border-radius: 0;
	height: 40px;
	font-size: 16px;
}
.nav-container {
	margin-bottom: 20px;
}
.nav-tabs {
    --bs-nav-tabs-border-width: var(--bs-border-width);
	--bs-nav-tabs-border-color: #ffffff;
    --bs-nav-tabs-border-radius: var(--bs-border-radius);
    --bs-nav-tabs-link-hover-border-color: var(--bs-secondary-bg) var(--bs-secondary-bg) var(--bs-border-color);
    --bs-nav-tabs-link-active-color: var(--bs-emphasis-color);
    --bs-nav-tabs-link-active-bg: var(--bs-body-bg);
    --bs-nav-tabs-link-active-border-color: var(--bs-border-color) var(--bs-border-color) #dee2e6;
    border-bottom: var(--bs-nav-tabs-border-width) solid var(--bs-nav-tabs-border-color);
}
.nav-link {
	padding-bottom: 0.1rem;
	padding-top: 0.1rem;
}
.nav-item .returned {
	padding-left:  1.5rem;
	padding-right:  1.5rem;
}
.nav-item .history {
	padding-left:  1rem;
	padding-right:  1rem;
}
.tab-content.detail{
	margin-top: 10px;
}
.sku-select{
	display: flex; 
	flex-direction: column;
}
.wish-list{
	border-radius: 100%;
}
.container{
	display: flex;
	justify-content: space-between;
}
.circle-container {
	width: 50px; 
	height: 50px; 
	border: 1px solid #333; 
	border-radius: 50%; 
	overflow: hidden; 
	display: flex;
	justify-content: center; 
	align-items: center; 
}
.wish-list-img {
	width: 30px;
    height: 30px;
	/* margin-left: 150px; */
	/* margin-bottom: 10px; */
	margin: auto;
	display: block;
}

hr {
    margin-top: 0.5rem;
}

.ec-quantity{
	padding-bottom: 10px;
	border-bottom: 1px solid #333; 
	height: 50%;
	font-size: 14px;
}

.floating-button {
    position: fixed;
    top: 18%;
    left: 4%;
    z-index: 100;
}

.dropdown-menu {
    max-height: 200px; /* 設置下拉菜單的最大高度 */
    overflow-y: auto; /* 添加垂直滾動條 */
}

.left-border {
	border-left: #000000 1px solid;
}

.mt-10px {
	margin-top: 10px;
}

</style>

<style scoped>
/* === Overlay & Dialog === */
.quantity-overlay{
  position: fixed; inset: 0; background: rgba(0,0,0,.5); z-index: 2000;
  display: flex; align-items: center; justify-content: center; padding: 16px;
}
.quantity-dialog{
  width: 100%; max-width: 720px; /* 桌機寬度 */
}
.quantity-panel{
  background: #fff; border-radius: 12px; overflow: hidden;
  display: flex; flex-direction: column; max-height: 90vh;
}

/* === Header === */
.quantity-header{
  display: flex; align-items: center; justify-content: center;
  position: relative; padding: 12px 48px; border-bottom: 1px solid #e9ecef;
}
.quantity-header .title{ font-weight: 700; }
.quantity-header .btn-close{
  position: absolute; right: 12px; top: 50%; transform: translateY(-50%);
}

/* === Body === */
.quantity-body{
  display: flex; flex-direction: column; gap: 12px; padding: 12px;
  overflow: auto; /* 內容超出就滾動 */
}

/* 商品標題 / 次標題 */
.product-title{ font-size: 20px; font-weight: 600; }
.product-subtitle{ font-size: 16px; margin-top: 4px; }

/* 顏色改用彈性換行 chips，避免 float 與固定 90px 溢出 */
.product-color-list{
  display: flex; flex-wrap: wrap; gap: 8px; margin-top: 8px;
}
.color-chip{
  display: inline-flex; align-items: center; cursor: pointer;
}
.color-chip input{ position: absolute; left: -9999px; }
.color-chip span{
  display: inline-block; min-width: 72px; padding: 6px 10px; font-size: 14px;
  text-align: center; border: 1px solid #666; color: #666; border-radius: 6px;
}
.color-chip input:checked + span{
  color: #fff; background: #2B897B; border-color: #2B897B;
}

/* 尺寸區塊 */
.product-size{ margin-top: 6px; }
.size-select{ width: 100%; height: 2.25rem; border-radius: 6px; }

/* 區塊標題 */
.inventory-title{
  background: #C4C4C4; font-weight: 700; padding: 8px 12px; border-radius: 6px;
}

/* 空狀態 */
.empty{
  text-align: center; padding: 16px 8px; border-bottom: 1px solid #8F8F8F;
}

/* 清單：改用 grid，自然在窄螢幕換行 */
.inventory-list{ width: 100%; }
.inventory-row{
  display: grid; grid-template-columns: 1fr auto auto; gap: 8px;
  padding: 12px 0; border-bottom: 1px solid #e5e5e5; align-items: center;
}
.inventory-row .store{ min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.inventory-row .label{ text-align: right; }
.inventory-row .qty{ text-align: right; }

/* 斷點優化：小螢幕改成上下排版 */
@media (max-width: 480px){
  .quantity-dialog{ max-width: 96vw; }
  .inventory-row{
    grid-template-columns: 1fr auto;
    grid-template-areas:
      "store store"
      "label qty";
  }
  .inventory-row .store{ grid-area: store; white-space: normal; }
  .inventory-row .label{ grid-area: label; }
  .inventory-row .qty{ grid-area: qty; }
}
.link-view {
  color: #007bff;
  text-decoration: underline;
  cursor: pointer;
}
.link-view:hover {
  color: #0056b3;
}
</style>