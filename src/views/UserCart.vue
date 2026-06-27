<template>
	<LayoutWeb :active="2">
		<!-- 購物車畫面 -->
		<div v-if="step == 1" class="page">
			<div class="page-title">購物車</div>
			<!-- 購物車頁籤 -->
			<div class="row mx-0">
				<div class="col px-0">
					<ul class="nav nav-tabs" id="myTab" role="tablist">
						<li class="nav-item" role="presentation" style="width:33%;">
							<button class="nav-link detail no-wrap" :class="orderType == 1 ? 'active' : ''" id="general-tab" data-bs-toggle="tab" type="button" @click="setActiveTab('general')">
								<span>供售站商品</span>
								<span v-if="generalCartList.length != 0" class="orderTypeList">{{ ' (' + generalCartList.length + ')' }}</span>
							</button>
						</li>
						<li class="nav-item" role="presentation" style="width:33%;">
							<button class="nav-link detail no-wrap" :class="orderType == 2 ? 'active' : ''"  id="tailored-tab" data-bs-toggle="tab" type="button" @click="setActiveTab('tailored')">
								<span>供售站量製品</span>
								<span v-if="tailoredCartList.length != 0" class="orderTypeList">{{ ' (' + tailoredCartList .length + ')' }}</span>
							</button>
						</li>
						<li class="nav-item" role="presentation" style="width:34%;">
							<button class="nav-link detail no-wrap" :class="orderType == 3 ? 'active' : ''"  id="preOrder-tab" data-bs-toggle="tab" type="button" @click="setActiveTab('preOrder')">
								<span>供售站預購品</span>
								<span v-if="preOrderCartList.length != 0" class="orderTypeList">{{ ' (' + preOrderCartList .length + ')' }}</span>
							</button>
						</li>
					</ul>
					<ul class="nav nav-tabs" id="myTab" role="tablist">
						<li class="nav-item" role="presentation" style="width:33%;">
							<button class="nav-link detail no-wrap" :class="orderType == 4 ? 'active' : ''" id="general-tab" data-bs-toggle="tab" type="button" @click="setActiveTab('generalCommon')">
								<span>外廠自費品</span>
								<span v-if="generalCommonCartList.length != 0" class="orderTypeList">{{ ' (' + generalCommonCartList.length + ')' }}</span>
							</button>
						</li>
						<li class="nav-item" role="presentation" style="width:33%;">
							<button class="nav-link detail no-wrap" :class="orderType == 5 ? 'active' : ''"  id="tailored-tab" data-bs-toggle="tab" type="button" @click="setActiveTab('tailoredCommon')">
								<span>外廠量製品</span>
								<span v-if="tailoredCommonCartList.length != 0" class="orderTypeList">{{ ' (' + tailoredCommonCartList .length + ')' }}</span>
							</button>
						</li>
						<li class="nav-item" role="presentation" style="width:34%;">
							<button class="nav-link detail no-wrap" :class="orderType == 6 ? 'active' : ''"  id="preOrder-tab" data-bs-toggle="tab" type="button" @click="setActiveTab('preOrderCommon')">
								<span>外廠預購品</span>
								<span v-if="preOrderCommonCartList.length != 0" class="orderTypeList">{{ ' (' + preOrderCommonCartList .length + ')' }}</span>
							</button>
						</li>
					</ul>
				</div>
			</div>
			<!-- 商品列表 -->
			<div class="productTab">
				<!-- 一般軍品 -->
				<div v-if="orderType == 1" class=" " id="general">
					<div v-for="(value, key) in generalCartList" :key="key">
						<div class="row mx-0 mb-1 cart-list" :class="{ 'product-unavailable': !value.isPublished }">
							<div v-if="!value.isPublished" class="overlay" @click="removeCart(value)">
								<span class="overlay-text">商品已下架，點擊移除</span>
							</div>

							<!-- 勾選按鈕 -->
							<div class="col-customer-12 center-vertically">
								<input type="checkbox" class="product-checkbox" v-model="selectedProducts" :value="value" @change="SelectedProducts(value, $event)">
							</div>
							<div class="col-3 cart-img" @click="toProductDetail(value.parentId)"> 
								<img :src="value.productImage" class="cart-list-img">
							</div>
							<div class="col-6 product-details">
								<div class="product-name font-size-14" @click="toProductDetail(value.parentId)">{{ value.productName }}</div>
								<div class="font-number font-size-14" @click="toProductDetail(value.parentId)">$ {{ Math.floor(value.productSalePrice) }}</div>
								<div class="product-quantity">
									數量
									<button type="button" class="quantity-button" @click.stop="handleSub(value)"><img src="@/assets/img/navy/minus_block.png" style="width: 12px;  vertical-align: baseline;"/></button>
									<input type="text" class="quantity-field" v-model="value.productQuantity" @input="handleQuantityInput(value)" style="font-size:12px">
									<button type="button" class="quantity-button" @click.stop="handlePlus(value)"><img src="@/assets/img/navy/plus_block.png" style="width: 12px;  vertical-align: baseline;"/></button>
								</div>
							</div>
							<div class="col-customer-13">
								<div class="pt-2">
									<img class="img24x24" alt="移除購物車" src="@/assets/img/navy/del.png" @click="removeCart(value)" />
								</div>
								<div class="pt-2">
									<AddFavoritesListBtn :productId="value.parentId" :wishList="wishList" @queryWishList="inWishList()"/>
								</div>
							</div>
							<div v-if="isCalcComplete && checkOver(value.productId) && !(value.productQuantity - checkUsePointCount(value.productId) <= 0)" class="col-12 bg-white font-size-14">
								<span class="text-red">累計公費提領數量已超過年度最大公費提領數量，{{value.productQuantity - checkUsePointCount(value.productId)}}件商品須自費。</span>
							</div>
						</div>
					</div>
				</div>
				<!-- 量製軍品 -->
				<div v-if="orderType == 2" id="tailored" >
					<div v-for="(value, key) in tailoredCartList" :key="key">
						<div class="row mx-0 mb-1 cart-list" :class="{ 'product-unavailable': !value.isPublished }">
							<div v-if="!value.isPublished" class="overlay" @click="removeCart(value)">
								<span class="overlay-text">商品已下架，點擊移除</span>
							</div>

							<!-- 勾選按鈕 -->
							<div class="col-customer-12 center-vertically">
								<input type="checkbox" class="product-checkbox" v-model="selectedProducts" :value="value" @change="SelectedProducts(value, $event)">
							</div>
							<div class="col-3 cart-img" @click="toProductDetail(value.parentId)"> 
								<img :src="value.productImage" class="cart-list-img">
							</div>
							<div class="col-6 product-details">
								<div class="product-name font-size-14" @click="toProductDetail(value.parentId)">{{ value.productName }}</div>
								<div class="font-number font-size-14" @click="toProductDetail(value.parentId)">$ {{ Math.floor(value.productSalePrice) }}</div>
								<div class="product-quantity">
									數量
									<button type="button" class="quantity-button" @click="handleSub(value)"><img src="@/assets/img/navy/minus_block.png" style="width: 12px;  vertical-align: baseline;"/></button>
									<input type="text" class="quantity-field" v-model="value.productQuantity" @input="handleQuantityInput(value)" style="font-size:12px">
									<button type="button" class="quantity-button" @click="handlePlus(value)"><img src="@/assets/img/navy/plus_block.png" style="width: 12px;  vertical-align: baseline;"/></button>
								</div>
								
							</div>
							<div class="col-customer-13">
								<div class="pt-2">
									<img class="img24x24" alt="移除購物車" src="@/assets/img/navy/del.png" @click="removeCart(value)" />
								</div>
								<div class="pt-2">
									<AddFavoritesListBtn :productId="value.parentId" :wishList="wishList" @queryWishList="inWishList()"/>
								</div>
							</div>
							<div class="col-12 px-1 py-1" v-if="value.measrueType === 5 && openFamousNote(value.productId)">
								<hr>
								<div class="row mx-0">
									<lable class="col-3">名條內容</lable>
									<div class="col-9">
										<input id="addition" type="text" class="measureType-5-text" v-model="value.additionalInfo" maxlength="50" @change="changeAdditionalInfo(value, value.additionalInfo)">
									</div>
								</div>
								<div class="row mx-0 mt-1">
									<lable class="col-3 align-right">
										<span class="align-left">備</span><span>註</span>
									</lable>
									<div class="col-9">
										<textarea rows="2" class="measureType-5-text" maxlength="100" style="resize: none;"  v-model="value.orderDetailNote" @change="changeDetailNote(value, value.orderDetailNote)"></textarea>
									</div>
									
								</div>
							</div>
							<div v-if="isCalcComplete && checkOver(value.productId) && !(value.productQuantity - checkUsePointCount(value.productId) <= 0)" class="col-12 bg-white font-size-14">
								<span class="text-red">累計公費提領數量已超過年度最大公費提領數量，{{value.productQuantity - checkUsePointCount(value.productId)}}件商品須自費。</span>
							</div>
						</div>
					</div>

					<div class="row mx-0 py-2" v-if="!isMeasureType5">
						<div class="col-6">
							<button class="w-100 btn text-nowrap" :class="[(isMeasure === 1) ? 'btn-primary' : 'btn-secondary']" @click="useOriginalData()">
								{{ Measurements }}
							</button>
						</div> 
						<div class="col-6">
							<button class="w-100 btn text-nowrap" :class="[(isMeasure === 2) ? 'btn-primary' : 'btn-secondary']" @click="tailoredOpen()">
								{{ tailoredName }}
							</button>
						</div>
					</div>
				</div>
				<!-- 預購軍品 -->
				<div v-if="orderType == 3" id="preOrder">
					<div v-for="(value, key) in preOrderCartList" :key="key">
						<div class="row mx-0 mb-1 cart-list" :class="{ 'product-unavailable': !value.isPublished }">
							<div v-if="!value.isPublished" class="overlay" @click="removeCart(value)">
								<span class="overlay-text">商品已下架，點擊移除</span>
							</div>

							<!-- 勾選按鈕 -->
							<div class="col-customer-12 center-vertically">
								<input type="checkbox" class="product-checkbox" v-model="selectedProducts" :value="value" @change="SelectedProducts(value, $event)">
							</div>
							<div class="col-3 cart-img" @click="toProductDetail(value.parentId)"> 
								<img :src="value.productImage" class="cart-list-img">
							</div>
							<div class="col-6 product-details">
								<div class="product-name font-size-14" @click="toProductDetail(value.parentId)">{{ value.productName }}</div>
								<div class="font-number font-size-14" @click="toProductDetail(value.parentId)">$ {{ Math.floor(value.productSalePrice) }}</div>
								<div class="product-quantity">
									數量
									<button type="button" class="quantity-button" @click="handleSub(value)"><img src="@/assets/img/navy/minus_block.png" style="width: 12px;  vertical-align: baseline;"/></button>
									<input type="text" class="quantity-field" v-model="value.productQuantity" @input="handleQuantityInput(value)" style="font-size:12px">
									<button type="button" class="quantity-button" @click="handlePlus(value)"><img src="@/assets/img/navy/plus_block.png" style="width: 12px;  vertical-align: baseline;"/></button>
								</div>
							</div>
							<div class="col-customer-13">
								<div class="pt-2">
									<img class="img24x24" alt="移除購物車" src="@/assets/img/navy/del.png" @click="removeCart(value)" />
								</div>
								<div class="pt-2">
									<AddFavoritesListBtn :productId="value.parentId" :wishList="wishList" @queryWishList="inWishList()"/>
								</div>
							</div>
							<!-- 預計出貨日期 -->
							<!-- <div class="col-12 ps-0 pe-3 text-right">
								<span class="fw-bold">預期出貨日期：{{ formatYearDate(value.preOrderShippingDate, '-') }}</span>
							</div> -->
							<div v-if="isCalcComplete && checkOver(value.productId) && !(value.productQuantity - checkUsePointCount(value.productId) <= 0)" class="col-12 bg-white font-size-14">
								<span class="text-red">累計公費提領數量已超過年度最大公費提領數量，{{value.productQuantity - checkUsePointCount(value.productId)}}件商品須自費。</span>
							</div>
						</div>

					</div>
					<div v-if="selectedProducts.length > 0" class="row mx-0 mb-1 cart-list">
						<div class="col-12 ps-0 pe-3 text-right">
							<span class="fw-bold">預期出貨日期：{{ pOrderDate }}</span>
						</div>
					</div>
				</div>
				<!-- 一般商品 -->
				<div v-if="orderType == 4" class=" " id="generalCommon">
					<div v-for="(value, key) in generalCommonCartList" :key="key">
						<div class="row mx-0 mb-1 cart-list" :class="{ 'product-unavailable': !value.isPublished }">
							<div v-if="!value.isPublished" class="overlay" @click="removeCart(value)">
								<span class="overlay-text">商品已下架，點擊移除</span>
							</div>

							<!-- 勾選按鈕 -->
							<div class="col-customer-12 center-vertically">
								<input type="checkbox" class="product-checkbox" v-model="selectedProducts" :value="value" @change="SelectedProducts(value, $event)">
							</div>
							<div class="col-3 cart-img" @click="toProductDetail(value.parentId)"> 
								<img :src="value.productImage" class="cart-list-img">
							</div>
							<div class="col-6 product-details">
								<div class="product-name font-size-14" @click="toProductDetail(value.parentId)">{{ value.productName }}</div>
								<div class="font-number font-size-14" @click="toProductDetail(value.parentId)">$ {{ Math.floor(value.productSalePrice) }}</div>
								<div class="product-quantity">
									數量
									<button type="button" class="quantity-button" @click="handleSub(value)"><img src="@/assets/img/navy/minus_block.png" style="width: 12px;  vertical-align: baseline;"/></button>
									<input type="text" class="quantity-field" v-model="value.productQuantity" @input="handleQuantityInput(value)" style="font-size:12px">
									<button type="button" class="quantity-button" @click="handlePlus(value)"><img src="@/assets/img/navy/plus_block.png" style="width: 12px;  vertical-align: baseline;"/></button>
								</div>
							</div>
							<div class="col-customer-13">
								<div class="pt-2">
									<img class="img24x24" alt="移除購物車" src="@/assets/img/navy/del.png" @click="removeCart(value)" />
								</div>
								<div class="pt-2">
									<AddFavoritesListBtn :productId="value.parentId" :wishList="wishList" @queryWishList="inWishList()"/>
								</div>
							</div>
							<div v-if="isCalcComplete && checkOver(value.productId) && !(value.productQuantity - checkUsePointCount(value.productId) <= 0)" class="col-12 bg-white font-size-14">
								<span class="text-red">累計公費提領數量已超過年度最大公費提領數量，{{value.productQuantity - checkUsePointCount(value.productId)}}件商品須自費。</span>
							</div>
						</div>
					</div>
				</div>
				<!-- 量製商品 -->
				<div v-if="orderType == 5" id="tailoredCommon" >
					<div v-for="(value, key) in tailoredCommonCartList" :key="key">
						<div class="row mx-0 mb-1 cart-list" :class="{ 'product-unavailable': !value.isPublished }">
							<div v-if="!value.isPublished" class="overlay" @click="removeCart(value)">
								<span class="overlay-text">商品已下架，點擊移除</span>
							</div>
							
							<!-- 勾選按鈕 -->
							<div class="col-customer-12 center-vertically">
								<input type="checkbox" class="product-checkbox" v-model="selectedProducts" :value="value" @change="SelectedProducts(value, $event)">
							</div>
							<div class="col-3 cart-img" @click="toProductDetail(value.parentId)"> 
								<img :src="value.productImage" class="cart-list-img">
							</div>
							<div class="col-6 product-details">
								<div class="product-name font-size-14" @click="toProductDetail(value.parentId)">{{ value.productName }}</div>
								<div class="font-number font-size-14" @click="toProductDetail(value.parentId)">$ {{ Math.floor(value.productSalePrice) }}</div>
								<div class="product-quantity">
									數量
									<button type="button" class="quantity-button" @click="handleSub(value)"><img src="@/assets/img/navy/minus_block.png" style="width: 12px;  vertical-align: baseline;"/></button>
									<input type="text" class="quantity-field" v-model="value.productQuantity" @input="handleQuantityInput(value)" style="font-size:12px">
									<button type="button" class="quantity-button" @click="handlePlus(value)"><img src="@/assets/img/navy/plus_block.png" style="width: 12px;  vertical-align: baseline;"/></button>
								</div>
							</div>
							<div class="col-customer-13">
								<div class="pt-2">
									<img class="img24x24" alt="移除購物車" src="@/assets/img/navy/del.png" @click="removeCart(value)" />
								</div>
								<div class="pt-2">
									<AddFavoritesListBtn :productId="value.parentId" :wishList="wishList" @queryWishList="inWishList()"/>
								</div>
							</div>
							<div v-if="isCalcComplete && checkOver(value.productId) && !(value.productQuantity - checkUsePointCount(value.productId) <= 0)" class="col-12 bg-white font-size-14">
								<span class="text-red">累計公費提領數量已超過年度最大公費提領數量，{{value.productQuantity - checkUsePointCount(value.productId)}}件商品須自費。</span>
							</div>
							<div class="col-12 px-1 py-1" v-if="value.measrueType === 5 && openFamousNote(value.productId)">
								<hr>
								<div class="row mx-0">
									<lable class="col-3">名條內容</lable>
									<div class="col-9">
										<input id="addition" type="text" class="measureType-5-text" v-model="value.additionalInfo" maxlength="50" @change="changeAdditionalInfo(value, value.additionalInfo)">
									</div>
								</div>
								<div class="row mx-0 mt-1">
									<lable class="col-3 align-right">
										<span class="align-left">備</span><span>註</span>
									</lable>
									<div class="col-9">
										<textarea rows="2" class="measureType-5-text" maxlength="100" style="resize: none;"  v-model="value.orderDetailNote" @change="changeDetailNote(value, value.orderDetailNote)"></textarea>
									</div>									
								</div>
							</div>
						</div>
					</div>
					
					<div class="row mx-0 py-2" v-if="!isMeasureType5">
						<div class="col-6">
							<button class="w-100 btn text-nowrap" :class="[(isMeasure === 1) ? 'btn-primary' : 'btn-secondary']" @click="useOriginalData()">
								{{ Measurements }}
							</button>
						</div> 
						<div class="col-6">
							<button class="w-100 btn text-nowrap" :class="[(isMeasure === 2) ? 'btn-primary' : 'btn-secondary']" @click="tailoredOpen()">
								{{ tailoredName }}
							</button>
						</div>
					</div>

					<!-- <div class="row mx-0 my-2 p-3 cart-note" v-if="isMeasureType5">
						<div class="col-12 center-vertically"	>
							<span>訂單備註：</span>
							<textarea rows="2" v-model="customerOrderNote" cols="25" maxlength="100" style="resize: none;"></textarea>
						</div>
					</div> -->
				</div>
				<!-- 預購商品 -->
				<div v-if="orderType == 6" id="preOrderCommon">
					<div v-for="(value, key) in preOrderCommonCartList" :key="key">
						<div class="row mx-0 mb-1 cart-list" :class="{ 'product-unavailable': !value.isPublished }">
							<div v-if="!value.isPublished" class="overlay" @click="removeCart(value)">
								<span class="overlay-text">商品已下架，點擊移除</span>
							</div>

							<!-- 勾選按鈕 -->
							<div class="col-customer-12 center-vertically">
								<input type="checkbox" class="product-checkbox" v-model="selectedProducts" :value="value" @change="SelectedProducts(value, $event)">
							</div>
							<div class="col-3 cart-img" @click="toProductDetail(value.parentId)"> 
								<img :src="value.productImage" class="cart-list-img">
							</div>
							<div class="col-6 product-details">
								<div class="product-name font-size-14" @click="toProductDetail(value.parentId)">{{ value.productName }}</div>
								<div class="font-number font-size-14" @click="toProductDetail(value.parentId)">$ {{ Math.floor(value.productSalePrice) }}</div>
								<div class="product-quantity">
									數量
									<button type="button" class="quantity-button" @click="handleSub(value)"><img src="@/assets/img/navy/minus_block.png" style="width: 12px;  vertical-align: baseline;"/></button>
									<input type="text" class="quantity-field" v-model="value.productQuantity" @input="handleQuantityInput(value)" style="font-size:12px">
									<button type="button" class="quantity-button" @click="handlePlus(value)"><img src="@/assets/img/navy/plus_block.png" style="width: 12px;  vertical-align: baseline;"/></button>
								</div>
							</div>
							<div class="col-customer-13">
								<div class="pt-2">
									<img class="img24x24" alt="移除購物車" src="@/assets/img/navy/del.png" @click="removeCart(value)" />
								</div>
								<div class="pt-2">
									<AddFavoritesListBtn :productId="value.parentId" :wishList="wishList" @queryWishList="inWishList()"/>
								</div>
							</div>
							<!-- 預計出貨日期 -->
							<!-- <div class="col-12 ps-0 pe-3 text-right">
								<span class="fw-bold">預期出貨日期：{{ formatYearDate(value.preOrderShippingDate, '-') }}</span>
							</div> -->
							<div v-if="isCalcComplete && checkOver(value.productId) && !(value.productQuantity - checkUsePointCount(value.productId) <= 0)" class="col-12 bg-white font-size-14">
								<span class="text-red">累計公費提領數量已超過年度最大公費提領數量，{{value.productQuantity - checkUsePointCount(value.productId)}}件商品須自費。</span>
							</div>
						</div>
					</div>

					<div v-if="selectedProducts.length > 0" class="row mx-0 mb-1 cart-list">
						<div class="col-12 ps-0 pe-3 text-right">
							<span class="fw-bold">預期出貨日期：{{ pOrderDate }}</span>
						</div>
					</div>
				</div>
			</div>
			<!-- 金額計算及結帳按鈕 -->
			<div class="row mx-0 cart-price align-items-center">
				<div class="col px-0">
					<div class="price-label ">訂單金額</div>
					<div class="price-amount font-number">NT${{ selectedPrice }}</div>
				</div>
				<div class="col-auto px-0" v-if="(orderType != 2 && orderType != 5) || isMeasureType5">
					<button type="button" class="btn btn-primary btn-submit" @click="gotoCheckout()">結帳</button>
				</div>
				<div class="col-auto px-0" v-if="(orderType == 2 || orderType == 5) && !isMeasureType5">
					<button v-if="isMeasure === 2" type="button" class="w-100 btn btn-primary btn-submit fs-4" @click="orderType2Check()">成立訂單</button>
					<button v-if="isMeasure === 1" type="button" class="btn btn-primary btn-submit" @click="orderType2Check()">結帳</button>
				</div>
				<div class="col-12">
					<span class="font-size-14" v-if="isMeasure === 2 && orderType === 2">請按時前往門市量身，量身完成後結帳付款 </span>
				</div>
				<div class="col-12">
					<span class="font-size-14" v-if="(orderType != 2 && orderType != 5) || isMeasureType5">提醒您，點選結帳後，請盡快完成線上付款動作，若您超過當日22:00仍未完成付款，系統會自動取消您此筆訂單，請您留意。</span>
				</div>
			</div>
		</div>

		<!-- 結帳畫面 -->
		<div v-if="step == 2" class="page">
			<div class="page-title">
				結帳
				<img class="back" src="@/assets/img/icon/arrowL.png" @click="returnStep1">
			</div>
			<!-- 收件人資料 -->
			<div class="info-block">
				<div class="block-title">收件人資料</div>
				<div class="block-content">
					<div class="mb-2">
						<div class="row mb-3">
							<label class="col form-font" for="inStore">
								<input class="form-check-input" type="radio" name="shippingMethod" id="inStore" v-model="orderForm.shippingMethod" :value="1" @change="calcPrice" />
								門市取貨
							</label>
						</div>
						<div class="row mb-2">
							<!-- 非量身訂單 門市列表-->
							<div class="col" style="padding-left: 35px;" v-if="!(isTailoredOpen || isTailoredCommonOpen)">
								<select class="form-select cart-select" aria-label="選擇門市" v-model="pcDetail" :disabled="orderForm.shippingMethod != 1">
									<option :value="{}" disabled selected>選擇門市</option>
									<option v-for="(value, key) in pcListFiter" :value="value" :key="key">{{ value.pC_Name }}</option>
								</select>
							</div>
							<!-- 量身訂單 門市列表 -->
							<div class="col" style="padding-left: 35px;" v-if="isTailoredOpen || isTailoredCommonOpen">
								<select class="form-select cart-select" aria-label="選擇門市" v-model="pcDetail" :disabled="orderForm.shippingMethod != 1">
									<option :value="{}" disabled selected>選擇門市</option>
									<option v-for="(value, key) in pcListTailored" :value="value" :key="key">{{ value.pC_Name }}</option>
								</select>
							</div>
						</div>
						<div style="font-weight: 600; padding-left: 25px;">{{ pcDetail.address }}</div>
					</div>
					<div class="divider" v-if="orderType != 2 && orderType != 5"></div>
					<div class="mt-3 mb-2" v-if="orderType != 2 && orderType != 5">
						<div class="row mt-2 mb-3">
							<label class="col form-font" for="HomeDelivery">
								<input class="form-check-input" type="radio" name="shippingMethod" id="HomeDelivery" v-model="orderForm.shippingMethod" value="2" @change="calcPrice" />
								宅配取貨
							</label>
						</div>
						<div class="row mb-2">
							<label class="col-auto col-form-label">常用收件地址</label>
							<div class="col">
								<select class=" form-select cart-select" aria-label="常用收件地址" v-model="commonAddressData" @change="setCommonAddress()" :disabled="orderForm.shippingMethod != 2">
									<!-- <option :value="{'contactName': 'aaa', 'phone': '0900000000', 'cityId': 2, 'areaId': 30, 'addressLine1': 'test'}">常用收件地址</option> -->
									<option v-for="(value, key) in commonAddress" :value="value" :key="key">{{ value.city + value.area + value.addressLine1 }}</option>
								</select>
							</div>
						</div>
						<div class="row mb-2">
							<label for="recipient-name" class="col-auto col-form-label">姓名</label>
							<div class="col">
								<input type="text" id="recipient-name" class="form-control form-control-checkout" aria-label="請輸入姓名" v-model="recipientMember.name" :disabled="orderForm.shippingMethod != 2">
							</div>
						</div>
						<div class="row mb-2">
							<label for="recipient-mobile" class="col-auto col-form-label">手機</label>
							<div class="col">
								<input type="text" id="recipient-mobile" class="form-control form-control-checkout" aria-label="請輸入手機" v-model="recipientMember.mobile" :disabled="orderForm.shippingMethod != 2" maxlength="15">
							</div>
						</div>
						<div class="row mb-2 d-none">
							<label for="recipient-phone" class="col-auto col-form-label">市話</label>
							<div class="col">
								<input type="text" id="recipient-phone" class="form-control form-control-checkout" aria-label="請輸入市話" v-model="recipientMember.phone" :disabled="orderForm.shippingMethod != 2" maxlength="15">
							</div>
						</div>
						<div class="row mb-2">
							<label for="recipient-address" class="col-auto col-form-label">地址</label>
							<div class="col">
								<div class="row mb-1">
									<div class="col-5 pe-1">
										<select class="form-select cart-select" aria-label="請選擇縣市" v-model="recipientMember.city" @change="calcPrice();resetRecipientMember();" :disabled="orderForm.shippingMethod != 2">
											<option v-for="(item, index) in cityList" :value="item.id" :key="index">{{ item.value }}</option>
										</select>
									</div>
									<div class="col-7 ps-1">
										<select class="form-select cart-select" aria-label="請選擇鄉鎮市區" v-model="recipientMember.district" :disabled="orderForm.shippingMethod != 2">
											<option v-for="(item, index) in districtMap[recipientMember.city]" :value="item.id" :key="index">{{ item.value }}</option>
										</select>
									</div>
								</div>
								<div class="row">
									<div class="col">
										<input type="text" id="recipient-address" class="form-control form-control-checkout" aria-label="請輸入地址" v-model="recipientMember.address" :disabled="orderForm.shippingMethod != 2">
									</div>
								</div>
							</div>
						</div>
					</div>
				</div>
			</div>

			<!--  訂單備註
			<div class="info-block" v-if="isMeasureType5">
				<div class="block-title">訂單備註</div>
				<div class="row mt-3">
					<label class="col-12 form-check-label form-font text-nowrap">
						<textarea rows="2" v-model="customerOrderNote" cols="35" maxlength="100" style="resize: none;"></textarea>
					</label>
				</div>
			</div> -->

			<!-- 發票資訊 -->
			<div class="info-block">
				<div class="block-title">發票資訊</div>
				<div v-if="paymentInfo.result == 0" class="block-content">
					<div class="row mb-3">
						<label class="col-12 form-check-label form-font text-nowrap">
							(本訂單無須開立發票)
						</label>
					</div>
				</div>
				<div v-if="paymentInfo.result != 0" class="block-content">
					<div class="row mb-3">
						<label class="col-4 form-check-label form-font text-nowrap">
							<input class="form-check-input" type="radio" name="invoiceType" value="1" v-model="orderForm.invoiceType" :disabled="paymentInfo.result == 0" />
							個人發票
						</label>
						<!-- <label class="col-4 form-check-label form-font text-nowrap">
							<input class="form-check-input" type="radio" name="invoiceType" value="1" v-model="orderForm.invoiceType" :disabled="paymentInfo.result == 0" />
							會員載具
						</label> -->
					</div>

					<div class="row mb-1">
						<label class="col form-font">
							<input class="form-check-input" type="radio" name="invoiceType" value="3" v-model="orderForm.invoiceType" :disabled="paymentInfo.result == 0" />
							手機載具
						</label>
					</div>
					<div class="row mb-3">
						<div class="col" style="padding-left: 35px;">
							<input type="text" class="form-control form-control-checkout" aria-label="請輸入載具條碼" v-model="orderForm.invoiceMobileCarrierNumber" 
								@change="orderForm.invoiceMobileCarrierNumber = orderForm.invoiceMobileCarrierNumber.toUpperCase().trim()" :disabled="orderForm.invoiceType != 3">
						</div>
					</div>

					<div class="row mb-1">
						<label class="col form-font">
							<input class="form-check-input" type="radio" name="invoiceType" value="2" v-model="orderForm.invoiceType" :disabled="paymentInfo.result == 0" />
							公司戶用
						</label>
					</div>
					<div class="row mb-1">
						<label for="invoice-company-name" class="col-auto col-form-label">公司名稱</label>
						<div class="col">
							<input type="text" id="invoice-company-name" class="form-control form-control-checkout" aria-label="請輸入公司名稱" v-model="orderForm.invoiceTitle" :disabled="orderForm.invoiceType != 2" />
						</div>
					</div>
					<div class="row mb-3">
						<label for="recipient-name" class="col-auto col-form-label">統一編號</label>
						<div class="col">
							<input type="text" id="invoice-" class="form-control form-control-checkout" aria-label="請輸入統一編號" v-model="orderForm.invoiceUniformNumbers" :disabled="orderForm.invoiceType != 2" />
						</div>
					</div>

					<div class="row mb-1">
						<label class="col form-font">
							<input class="form-check-input" type="radio" name="invoiceType" value="5" v-model="orderForm.invoiceType" :disabled="paymentInfo.result == 0" />
							捐贈發票
						</label>
					</div>
					<div class="row mb-3">
						<div class="col" style="padding-left: 35px;">
							<select class="form-select cart-select" aria-label="請選擇社福團體" v-model="orderForm.invoiceDonate" :disabled="orderForm.invoiceType != 5">
								<option value="" disabled selected>選擇社福團體</option>
								<option v-for="(item, index) in invoiceDonateList" :value="item.donationNumber" :key="index">{{ item.name }}</option>
							</select>
						</div>
					</div>
				</div>
			</div>

			<!-- 選擇折扣-->
			<div class="info-block" v-if="!isMilitaryOrder">
				<div class="block-title">使用購物金</div>
				<div class="block-content">
					<div class="row mb-3">
						<div class="col-12 form-font">
							<input class="form-check-input" type="checkbox" name="voucher" v-model="isUsedVoucher" @change="checkUsedVoucher()">
							是否使用購物金
						</div>
					</div>
				</div>
			</div> 

			<!-- 付款資訊 -->
			<div class="info-block payment-info">
				<div class="block-title">付款資訊</div>
				<div class="block-content">
					
					<div class="row mt-2 mb-2">
						<div class="col-auto item">公費商品總金額</div>
						<div class="col price font-number">{{ paymentInfo.price }}</div>
					</div>
					<div class="row mb-2">
						<div class="col-auto item">使用核配額度</div>
						<div class="col price font-number">{{ paymentInfo.usedPoints }}</div>
					</div>
					<div class="row mb-2">
						<div class="col-auto item">自費支付</div>
						<div class="col price font-number">{{ isMilitaryOrder ? paymentInfo.price - paymentInfo.usedPoints : 0}} </div>
					</div>
					<div class="divider"></div>
					<div class="row mt-2 mb-2 bg-light">
						<div class="col-auto item">自費商品總金額</div>
						<div class="col price font-number">{{ paymentInfo.selfPrice }}</div>
					</div>
					<div class="row mb-2 bg-light">
						<div class="col-auto item">使用折價卷抵扣</div>
						<div class="col price font-number">{{ paymentInfo.coupon }}</div>
					</div>
					<div class="row mb-2 bg-light">
						<div class="col-auto item">使用紅利點數抵扣</div>
						<div class="col price font-number">{{ paymentInfo.usedBonus }}</div>
					</div>
					<div class="row mb-2 bg-light">
						<div class="col-auto item">使用購物金抵扣</div>
						<div class="col price font-number">{{ paymentInfo.voucher }}</div>
					</div>
					<div class="divider"></div>
					<div class="row mb-2">
						<div class="col-auto item">運費(自費支付)</div>
						<div class="col price font-number">{{ paymentInfo.shippingFee }}</div>
					</div>
					<div class="divider"></div>
					<div class="row mb-2 point">
						<div class="col-auto item">使用核配額度</div>
						<div class="col price font-number">{{ paymentInfo.usedPoints }}</div>
					</div>
					<div class="row mb-2 point">
						<div class="col-auto item">總自付金額</div>
						<div class="col price font-number"> {{ isMilitaryOrder ? paymentInfo.shippingFee+paymentInfo.price-paymentInfo.usedPoints : paymentInfo.shippingFee+paymentInfo.selfPrice-paymentInfo.coupon-paymentInfo.usedBonus-paymentInfo.voucher }}</div>
					</div>
					<div class="row mb-2 point">
						<div class="col-auto item">抵扣總金額</div>
						<div class="col price font-number">{{ paymentInfo.coupon + paymentInfo.discountPrice }}</div>
					</div>
					<div class="row mb-2 point">
						<div class="col-auto item">訂單總金額</div>
						<div class="col price font-number">{{ paymentInfo.shippingFee + paymentInfo.selfPrice + paymentInfo.price }}</div>
					</div>
					<div class="divider"></div>
					<div class="row mt-2 mb-2">
						<div class="col-auto item">核配點數餘額</div>
						<div class="col price font-number">{{ member.availableMilitaryPoints - paymentInfo.usedPoints }}</div>
					</div>
					<div class="row mt-2 mb-2">
						<div class="col-auto item">紅利餘額</div>
						<div class="col price font-number">{{ member.availableBonus - paymentInfo.usedBonus }}</div>
					</div>
					<div class="row mt-2 mb-2">
						<div class="col-auto item">購物金餘額</div>
						<div class="col price font-number">{{ member.availableVoucher - paymentInfo.voucher }}</div>
					</div>
					<!-- <div class="divider"></div>
					<div class="row mb-2 point">
						<div class="col-auto item">支付總金額</div>
						<div class="col price">$ {{ paymentInfo.result }}</div>
					</div> -->
					<div v-if="orderType % 3 === 0" class="row mb-3 point">
						<div class="col-auto item">預期出貨日期</div>
						<div class="col price">{{ pOrderDate }}</div>
					</div>
				</div>
			</div>

			<!-- 支付方式 -->
			<div class="info-block pb-5">
				<div class="block-title">支付方式</div>
				<div class="block-content" v-if="paymentInfo.result > 0">
					<div class="row mx-0 justify-content-center" id="payment-method">
						<div class="col-6 ps-0">
							<img src="@/assets/img/navy/userCartLinePay256.png" @click="createOrder(2)">
							<!-- <img src="@/assets/img/navy/userCartLinePay256.png"> -->
						</div>
						<div class="col-6 pe-0">
							<img src="@/assets/img/navy/userCartCreditCard256.png" @click="createOrder(1)">
						</div>
					</div>
					<div class="row mx-0 justify-content-center" id="payment-method">
						<div class="col-12 pe-0" id="payment-method-full">
							<img src="@/assets/img/navy/userCartICashPay512.png" @click="createOrder(4)">
							<!-- <img src="@/assets/img/navy/userCartICashPay512.png"> -->
						</div>
					</div>
				</div>
				<div class="block-content" v-if="paymentInfo.result == 0">
					<div class="row mx-0 justify-content-center" id="payment-method">
						<div class="col-8">
							<img src="@/assets/img/navy/userCartCreateOrder.png" @click="createOrder(0)">
						</div>
					</div>
				</div>
			</div>
		</div>

		<!-- 刪除購物車商品 easy modal -->
		<div v-if="checkModalQuantity" class="modal-background-text d-flex justify-content-center">
			<div class="modal-space-text" @click="hideModalQuantity()">

			</div>
			<div class="modal-content-text">
				<div class="modal-header-text color-white py-3">
					<h5 class="modal-title-text">訊息</h5>
					<button type="button" class="btn-close me-3" aria-label="Close" @click="hideModalQuantity()" style="font-size: 1.5rem;"></button>
				</div>
				<div class="modal-body-text font-size-20" v-html="modalContentQuantity"></div>
				<div class="row mx-0 mt-3">
					<div class="col-6 px-0 py-3 modal-footer-gray text-center fw-bold" @click="hideModalQuantity()">
                        否
                    </div>
                    <div class="col-6 px-0 py-3 modal-footer-blue color-white text-center fw-bold" @click="delModalQuantity()">
                        是
                    </div>
				</div>
			</div>
		</div>

		<!-- 名條商品 付款時跳提示訊息 easy modal -->
		<div v-if="isOpenHint" class="modal-background-text d-flex justify-content-center">
			<div class="modal-space-text" @click="CloseHintModal()">

			</div>
			<div class="modal-content-text">
				<div class="modal-header-text color-white py-3">
					<h5 class="modal-title-text">訊息</h5>
					<button type="button" class="btn-close me-3" aria-label="Close" @click="CloseHintModal()" style="font-size: 1.5rem;"></button>
				</div>
				<div class="modal-body-text">
					<span>請確認您輸入的【名條內容】是否有誤，在結帳過後將無法變更！</span>
					<table class="table" width="100%" style="table-layout:fixed" >
						<thead>
							<tr>
								<th scope="col">商品名稱</th>
								<th scope="col">兵籍名條</th>
							</tr>
						</thead>
						<tbody>
							<tr v-for="item in selectedProducts" :key=item.productId>
								<td >{{ item.productName }}</td>
								<td class="word-wrap-break">{{ item.additionalInfo }}</td>
							</tr>
						</tbody>
					</table>
				</div>
				<div class="row mx-0 mt-3">
					<div class="col-6 px-0 py-3 modal-footer-gray text-center fw-bold" @click="CloseHintModal()">
                        否
                    </div>
                    <div class="col-6 px-0 py-3 modal-footer-blue color-white text-center fw-bold" @click="AgreeHintMOdal()">
                        是
                    </div>
				</div>
			</div>
		</div>

		<!-- size -->
		<div v-if="isTailoredModalOpen" class="tailored-background modal-background">
			<div class="tailored-space" @click="tailoredHide()">

			</div>
			<div class="compare-content-ad" style="bottom: 0px">
				<div class="row mx-0">
					<div class="page-title" style="border-bottom: 1px solid #666;">
						<img class="back" src="@/assets/img/icon/arrowL.png" @click="tailoredHide()">
						量製預約
					</div>
					<div class="col-12 px-0 pt-3 pb-2 text-center">
						<div class="accordion" id="accordionExample" style="text-align: left;">
							<div class="row mx-0 mb-4">
								<div class="col-12 measure-date">預約日期</div>
								<div class="col-6">
									<div class="row">
										<div style="font-size: 18px">日期</div>
									</div>
									<div class="row mx-0 py-1">
										<input type="text" id="selectDate" class="flatpickr-datetimepicker" style="height: 2.5rem;" placeholder="YYY-MM-DD" v-model="orderForm.selectDateROC" autocomplete="off">
									</div>
								</div>
								<div class="col-6">
									<div class="row">
										<div style="font-size: 18px">時間</div>
									</div>
									<div class="row mx-0 py-1" @click="checkConditions()">
										<select :style="{ pointerEvents: dateTimeList.length > 0 ? 'auto' : 'none' }" style="height: 2.5rem;" v-model="selectTime" >
											<option v-for="(value, key) in dateTimeList" :key="key" :value="value">{{ formatTime(value.startTime) }} - {{ formatTime(value.endTime) }}</option>
										</select>
									</div>
								</div>
							</div>
							<div class="row mx-0" style="background-color:#666"> 
								<div class="col-3 text-center text-white fs-5 px-0">選擇門市</div>
								<div class="col-9 text-center text-white fs-5 px-0">已預約門市：{{ selectedStore.pC_Name }}</div>
							</div>
							<div class="tailored-overflow">
								<div class="accordion-item" v-for="item in pcCityListTailored" :key="item.id">
									<h2 class="accordion-header pcItem" :id="'heading' + item.id" >
										<button type="button" class="accordion-button custom-accordion-button collapsed" 
											data-bs-toggle="collapse" 
											:data-bs-target="'#collapse' + item.id" 
											:aria-expanded="true"
											:aria-controls="'collapse' + item.id">
											<span style="width: 100%; display: inline-block;">{{ item.value }}</span>
										</button>
									</h2>
									<div :id="'collapse' + item.id" class="accordion-collapse collapse" 
										:aria-labelledby="'heading' + item.id" 
										data-bs-parent="#accordionExample">
										<div v-for="(value, key) in pcListTailored" :key="key" @click="selectStore(value)">
											<div 
											class="accordion-body border-line" 
											v-if="item.id === value.cityId"
											:class="{ 'bg-primary text-white': value === selectedStore }">{{ value.pC_Name }}</div>
										</div>
									</div>
								</div>
							</div>
						</div>
						
						<div class="row mx-0" style="margin-top: 20px;">
							<button type="button" class="btn btn-primary btn-submit" @click="tailoredAppointment()">確定預約</button>
						</div>
					</div>
				</div>
			</div>
		</div>
	</LayoutWeb>
</template>

<script setup>
import { inject, ref, onMounted } from 'vue';
import LayoutWeb from '@/components/LayoutWeb.vue';
import flatpickr from "flatpickr";
import "flatpickr/dist/flatpickr.css";
import { MandarinTraditional } from "flatpickr/dist/l10n/zh-tw.js"
import "flatpickr/dist/plugins/monthSelect/style.css";
import AddFavoritesListBtn from "@/components/AddFavoritesListBtn.vue";
import { getDevicePlatform } from '@/assets/js/common.js';

const router = inject('router');
const axios = inject('axios');
const config = inject('config');
const token = inject('token');
const showErrorMessage = inject('showErrorMessage');
const showSuccessMessage = inject('showInfoMessage');
const shared = inject('shared')

const isRun = ref(false);
const isCalcComplete = ref(false);

onMounted(() => {
	window.localStorage.removeItem('anchorProductId');
	fetchShoppingCart();
	fetchPCList();
	inWishList();
	memberGet();
	getCityArea();
	getInvoiceDonateList();
	getCommonAddress();
	getUserBodyData();
	calcPrice();
	requestDevGetVersion();
});

// #region 變數宣告
const step = ref(1); //流程步驟 1.購物車畫面 2.結帳畫面
//const cartList = ref(); //當前選擇的購物車
const isNetworkError = inject('isNetworkError');
const generalCartList = ref([]); //一般軍品商品列表
const tailoredCartList = ref([]); //量製軍品商品列表
const preOrderCartList = ref([]); //預購軍品商品列表
const generalCommonCartList = ref([]); //一般商品商品列表
const tailoredCommonCartList = ref([]); //量製商品商品列表
const preOrderCommonCartList = ref([]); //預購商品商品列表
const selectedProducts = ref([]); //選擇的商品列表
const orderType = ref(1); //訂單類別
const selectedPrice = ref(0); //選擇的商品總金額
// const customerOrderNote = ref(); //訂單備註

//詳細規格資訊切換判斷
const isGeneralOpen = ref(true);//一般軍品
const isTailoredOpen = ref(false);//量製軍品
const isPreOrderOpen = ref(false);//預購軍品
const isGeneralCommonOpen = ref(false);//一般商品
const isTailoredCommonOpen = ref(false);//量製商品
const isPreOrderCommonOpen = ref(false);//預購商品
const isMilitaryOrder = ref(true);//是否為軍品
const isMeasureType5 = ref(true);//是否為兵籍名條

//收件人資訊
const recipientMember = ref({
	name: '',
	mobile: '',
	phone: '',
	address: '',
	city: 0,
	district: '',
	apiToken: ''
});

const isUsedVoucher =ref(false); //選擇購物金
// const selectCoupon =ref(null); //選擇優惠券
// const selectBonusPoints =ref(null); //選擇紅利點數
// const showVoucher = ref(false); //是否顯示折扣區

const paymentInfo = ref({
	selfPrice: 0,
	coupon: 0,
	usedBonus: 0,
	discountPrice: 0,
	price: 0,
	usedPoints: 0,
	shippingFee: 0,
	result: 0,
	voucher: 0
});

const orderForm = ref({
	apiToken: token,
	orderType: orderType.value,
	shippingMethod: 1,
	storeNo: '',
	contactName: '',
	// mobile: '',
	phone: '',
	city: '',
	district: '',
	address: '',
	shippingFeeArea: 1,
	paymentMethod: 1,
	paymentFeeAmount: 0, // ??
	invoiceType: null,
	invoiceMobileCarrierNumber: '',
	invoiceTitle: '',
	invoiceUniformNumbers: '',
	invoiceDonate: '',
	isCurrentSize: null,
	pC_RSId: null,
	selectDateROC: null,
	// customerOrderNote: customerOrderNote.value,
	isMeasureType5: isMeasureType5.value,
	selectedProducts: selectedProducts.value,
	isUsedVoucher: isUsedVoucher.value
});
// #endregion

// #region 購物車畫面

// 取得購物車列表
const fetchShoppingCart = async () => {
	try {
		const response = await axios.post('/api/public/shoppingCart/list',{apiToken: token});
		generalCartList.value = response.data.cart1.cartItems;
		tailoredCartList.value = response.data.cart2.cartItems;
		preOrderCartList.value = response.data.cart3.cartItems;
		generalCommonCartList.value = response.data.cart4.cartItems;
		tailoredCommonCartList.value = response.data.cart5.cartItems;
		preOrderCommonCartList.value = response.data.cart6.cartItems;

		// console.log('取得購物車列表：', response.data);
		// console.log('預購軍品商品列表：', preOrderCartList.value);

		if(isGeneralOpen.value) {
			selectedProducts.value.forEach(product => {
				var index = generalCartList.value.findIndex(x => x.productId === product.productId);
				if (index !== -1){
					Object.assign(generalCartList.value[index], product);
				}
			})
		} else if(isTailoredOpen.value) {
			selectedProducts.value.forEach(product => {
				var index = tailoredCartList.value.findIndex(x => x.productId === product.productId);
				if (index !== -1){
					Object.assign(tailoredCartList.value[index], product);
				}
			})
		} else if(isPreOrderOpen.value) {
			selectedProducts.value.forEach(product => {
				var index = preOrderCartList.value.findIndex(x => x.productId === product.productId);
				if (index !== -1){
					if (product.preOrderShippingDate != preOrderCartList.value[index].preOrderShippingDate){
						product.preOrderShippingDate = preOrderCartList.value[index].preOrderShippingDate
					}
					Object.assign(preOrderCartList.value[index], product);
				}
			})
			//console.log("查詢完確認：", selectedProducts.value);
		} else if(isGeneralCommonOpen.value) {
			selectedProducts.value.forEach(product => {
				var index = generalCommonCartList.value.findIndex(x => x.productId === product.productId);
				if (index !== -1){
					Object.assign(generalCommonCartList.value[index], product);
				}
			})
		} else if(isTailoredCommonOpen.value) {
			selectedProducts.value.forEach(product => {
				var index = tailoredCommonCartList.value.findIndex(x => x.productId === product.productId);
				if (index !== -1){
					Object.assign(tailoredCommonCartList.value[index], product);
				}
			})
		} else if(isPreOrderCommonOpen.value) {
			selectedProducts.value.forEach(product => {
				var index = preOrderCommonCartList.value.findIndex(x => x.productId === product.productId);
				if (index !== -1){
					if (product.preOrderShippingDate != preOrderCommonCartList.value[index].preOrderShippingDate){
						product.preOrderShippingDate = preOrderCommonCartList.value[index].preOrderShippingDate
					}
					Object.assign(preOrderCommonCartList.value[index], product);
				}
			})
		}

		//await getPrice();
		//console.log("fetchShoppingCart, selectedProducts:", selectedProducts);
	} catch (error) {
		if (!isNetworkError(error)) {
		console.log("fetchShoppingCart API error : " + error);
		}
	}
}

//選擇購物車類別
function setActiveTab(tabName) {
	isGeneralOpen.value = tabName === 'general';
	isTailoredOpen.value = tabName === 'tailored';
	isPreOrderOpen.value = tabName === 'preOrder';
	isGeneralCommonOpen.value = tabName === 'generalCommon';
	isTailoredCommonOpen.value = tabName === 'tailoredCommon';
	isPreOrderCommonOpen.value = tabName === 'preOrderCommon';
	if (isGeneralOpen.value) {
		selectedProducts.value = [];
		selectedPrice.value = 0;
		orderType.value = 1;
		pOrderDate.value = '';
		isUsedVoucher.value = false;
	} else if (isTailoredOpen.value) {
		selectedProducts.value = [];
		selectedPrice.value = 0;
		orderType.value = 2;
		pOrderDate.value = '';
		isUsedVoucher.value = false;
	} else if (isPreOrderOpen.value) {
		selectedProducts.value = [];
		selectedPrice.value = 0;
		orderType.value = 3;
		pOrderDate.value = '';
		isUsedVoucher.value = false;
	} else if (isGeneralCommonOpen.value) {
		selectedProducts.value = [];
		selectedPrice.value = 0;
		orderType.value = 4;
		pOrderDate.value = '';
		isUsedVoucher.value = true;
	} else if (isTailoredCommonOpen.value) {
		selectedProducts.value = [];
		selectedPrice.value = 0;
		orderType.value = 5;
		pOrderDate.value = '';
		isUsedVoucher.value = true;
	} else if (isPreOrderCommonOpen.value) {
		selectedProducts.value = [];
		selectedPrice.value = 0;
		orderType.value = 6;
		pOrderDate.value = '';
		isUsedVoucher.value = true;
	}
	//console.log("CartList:", cartList.value);
	calcPrice();
}

//選擇商品
const SelectedProducts = async(product, event) => {
	console.log("勾選的商品：", product);
	console.log("選擇的商品", selectedProducts.value);
	
	//檢查兵籍名條不能與其他量制商品同時選擇
	if (orderType.value % 3 === 2){
		const hasMeasureTypeSelected = selectedProducts.value.some(item => (item.measrueType === 5 && product.measrueType !== 5) || (item.measrueType !== 5 && product.measrueType === 5));
		if (event.target.checked && hasMeasureTypeSelected){
			showErrorMessage("兵籍名條不能與其他量制商品同時選擇");
			selectedProducts.value = selectedProducts.value.filter(item => item.productId !== product.productId);
			return;
		}
	}
	//判斷是否只有兵籍名條，True 不顯示預約按鈕以及顯示結帳按鈕，False 顯示預約按鈕以及顯示成立訂單按鈕(注意沿用身型按鈕)
	if (selectedProducts.value.length > 0) {
		isMeasureType5.value = selectedProducts.value.every(item => item.measrueType === 5);
	} else {
		isMeasureType5.value = true;
	}
	//預購購物車(3, 6)計算 最後的芋季出貨日期
	if (orderType.value % 3 === 0) {
		preOrderDateFormat(selectedProducts.value);
	}
	
	//計算金額
	selectedPrice.value = await calculationSelectedProductPrice(selectedProducts.value);
	calcPrice();
}

const openFamousNote = function(value) {
	return selectedProducts.value.find(item => item.productId === value);
}

//確認選擇的商品總金額
const calculationSelectedProductPrice = async(list) => {
	var checkPrice = [];
	if (list) { 
		list.forEach((item) => {
			const currentItem = {
				ProductId: item.productId, // 商品ID
				Quantity: item.productQuantity, // 商品數量
			};
			// 將目前商品資訊加入 checkPrice 數組
			checkPrice.push(currentItem);
		});
	}
	if (checkPrice.length) {
		try {
			const response = await axios.post("/api/public/shoppingCart/calculationSelectedProductPrice", {
				productIdList: checkPrice
			});
			if (response && response.data.success) {
				//console.log("calculationSelectedProductPrice:", response.data);
				return response.data.price;
			} else {
				return 0;
			}
		} catch (error) {
			if (!isNetworkError(error)) {
				console.log("calculationSelectedProductPrice API error.", error);
				return 0;
			}
		}
	} else {
		return 0;
	}
}

//EC庫存查詢
const totalQuantity = async (productId) => {
	const response = await axios.post('/api/public/catalog/ecQuantity/query', {
		"id": productId
	});
	// console.log(ecQuantityList.value);
	return response.data.ecQuantity != null ? response.data.ecQuantity.saleableQuantity : 0;
}

//數量增加
const handlePlus = async (item) => {
	let ecQuantity = await totalQuantity(item.productId)

	if(orderType.value % 3 === 1){
		//一般軍品或一般商品 判斷EC庫存
		if (item.productQuantity < ecQuantity) {
			item.productQuantity++;
			updateCartItem(item, item.productQuantity);
		}
	} else {
		item.productQuantity++;
		updateCartItem(item, item.productQuantity);
	}
	calcPrice();
}
//數量減少
//const removeProductId = ref(0);
const handleSub =  (item) => {
	item.productQuantity--;
	if (item.productQuantity < 1) {
		openModalQuantity(item)
		//removeProductId.value = item.productId;
	}
	updateCartItem(item, item.productQuantity);
	calcPrice();
}
// 確認輸入的數量
const handleQuantityInput = async (item) => {
    // 確保只允許數字（移除非數字字符）
    let inputValue = item.productQuantity.toString().replace(/\D/g, ''); // 只保留數字
    item.productQuantity = inputValue; // 立即更新輸入框的值

    // 轉換為數字類型
    const parsedValue = parseInt(inputValue, 10);
    if (isNaN(parsedValue) || parsedValue <= 0) {
        updateCartItem(item, 1); // 如果輸入無效，設定為 1
    } else {
        const response = await axios.get("/api/public/catalog/product/" + item.parentId);
        let ecQuantity = await totalQuantity(item.productId);

        if (response.data.product.isPreOrder && ecQuantity == 0) {
            item.productQuantity = parsedValue > 100 ? 100 : parsedValue; // 限制最大為 100
        } else {
            item.productQuantity = parsedValue > ecQuantity ? ecQuantity : parsedValue; // 限制為最大庫存
        }
        updateCartItem(item, item.productQuantity); // 更新購物車
    }
};

const removeCart = (item) => {
	openModalQuantity(item);
	//removeProductId.value = item.productId;
}

//更新購物車的商品數量(單一)
const updateCartItem = async (item, quantity) => {
	const response = await axios.post('/api/public/shoppingCart/updateCartItem', {
		apiToken: token,
		productId: item.productId,
		quantity: quantity,
		orderType: orderType.value
	});
	if (response.data.success){
		console.log('商品ID:', item.productId, "加入數量：", quantity, ',' , response.data.message);

		if (selectedProducts.value.some(x => item.productId === x.productId)){
			selectedProducts.value = selectedProducts.value.filter(x => x.productId !== item.productId);
			item.productQuantity = quantity;
			selectedProducts.value.push(item);
		}
		await fetchShoppingCart();
		selectedPrice.value = await calculationSelectedProductPrice(selectedProducts.value)
		if (orderType.value % 3 === 0){
			preOrderDateFormat(selectedProducts.value);	
		}
	}
}

//刪除購物車的商品(單一)
const removeCartItem = async (id) => {
	if(isRun.value){
		return;
	}
	isRun.value = true;

	const response = await axios.post('/api/public/shoppingCart/removeCartItem', {
		apiToken: token,
		productId: id,
		orderType: orderType.value
	})
	if (response.data.success){
		console.log('商品ID:', id, ',', response.data.message);
		fetchShoppingCart();

		//刪除後，如果有選擇該商品，則要把這個商品過濾掉，再計算金額
		if (selectedProducts.value.some(item => item.productId === id)) {
			selectedProducts.value = selectedProducts.value.filter(item => item.productId !== id);
			selectedPrice.value = await calculationSelectedProductPrice(selectedProducts.value);
		}
	}
	isRun.value = false;
}

// 輸入姓名/軍階/職務欄位變更
const changeAdditionalInfo = async (item, additional) => {
	if (selectedProducts.value.some(x => item.productId === x.productId)){
			selectedProducts.value = selectedProducts.value.filter(x => x.productId !== item.productId);
			item.additionalInfo =  additional; 
			selectedProducts.value.push(item);
		}
}

// 名條商品 各品項備註
const changeDetailNote = async (item, DetailNote) => {
	if (selectedProducts.value.some(x => item.productId === x.productId)){
			selectedProducts.value = selectedProducts.value.filter(x => x.productId !== item.productId);
			item.orderDetailNote =  DetailNote; 
			selectedProducts.value.push(item);
		}
}

//預計出貨日期 
const pOrderDate = ref('');
const preOrderDateFormat = (CartList) => {
	let preOrderDate = null
	//console.log("取得預計出貨日期 開始, CartList:", CartList);
	for (let i=0 ; i<CartList.length ; i++) {
		let p = CartList[i];
		//console.log("取得預計出貨日期 確認點, product:", p);
		if(preOrderDate == null){
			preOrderDate = p.preOrderShippingDate;
		} else {
			if(p.preOrderShippingDate > preOrderDate){
				preOrderDate = p.preOrderShippingDate;
			}
		}
	}
	
    if(preOrderDate == null){
		pOrderDate.value = '';
		return '';
	}
	pOrderDate.value = moment(String(preOrderDate)).format('YYYY-MM-DD');
	return moment(String(preOrderDate)).format('YYYY-MM-DD');
};

async function orderType2Check(){
	if ((isGeneralOpen.value && generalCartList.value.length == 0) || 
		(isTailoredOpen.value && tailoredCartList.value.length == 0) || 
		(isPreOrderOpen.value && preOrderCartList.value.length == 0) || 
		(isGeneralCommonOpen.value && generalCommonCartList.value.length == 0) || 
		(isTailoredCommonOpen.value && tailoredCommonCartList.value.length == 0) || 
		(isPreOrderCommonOpen.value && preOrderCommonCartList.value.length == 0)) {
		showErrorMessage('購物車沒有商品');
		return;
	}

	if (selectedProducts.value.length === 0){
		showErrorMessage('請選擇要結帳的商品');
		return;
	}

	if ( await attributeCheck()) {
		if (await quantityCheck()) {
			if((orderType.value == 2 || orderType.value == 5) && isMeasure.value == 2){
				if(isShowResvertionTime.value){
					if(!(selectTime.value && selectTime.value.id)){
						showErrorMessage('請預約量製時段');
						return;
					}
				}else{
					if(orderForm.value.selectDateROC == null || orderForm.value.storeNo == null){
						showErrorMessage('請預約量製時段');
						return;
					}
				}
			}		
		}
	}
	if(isMeasure.value == 1){
		gotoCheckout();
	}
	if(isMeasure.value == 2){
		createOrder(99);
	}
}

// 導頁到結帳頁面
async function gotoCheckout() {
	if ((isGeneralOpen.value && generalCartList.value.length == 0) || 
		(isTailoredOpen.value && tailoredCartList.value.length == 0) || 
		(isPreOrderOpen.value && preOrderCartList.value.length == 0) || 
		(isGeneralCommonOpen.value && generalCommonCartList.value.length == 0) || 
		(isTailoredCommonOpen.value && tailoredCommonCartList.value.length == 0) || 
		(isPreOrderCommonOpen.value && preOrderCommonCartList.value.length == 0)) {
			console.log("isGeneralOpen:" + isGeneralOpen.value);
			console.log("isTailoredOpen:" + isTailoredOpen.value);
			console.log("isPreOrderOpen:" + isPreOrderOpen.value);
			console.log("isGeneralCommonOpen:" + isGeneralCommonOpen.value);
			console.log("isTailoredCommonOpen:" + isTailoredCommonOpen.value);
			console.log("isPreOrderCommonOpen:" + isPreOrderCommonOpen.value);
			showErrorMessage('購物車沒有商品');
		return;
	}

	if (selectedProducts.value.length === 0){
		showErrorMessage('請選擇要結帳的商品');
		return;
	}

	if ( await attributeCheck()) {
		if (await quantityCheck()) {
			if((orderType.value == 2 || orderType.value == 5) && isMeasure.value == 2 && !isMeasureType5){
				if(isShowResvertionTime.value){
					if(!(selectTime.value && selectTime.value.id)){
						showErrorMessage('請預約量製時段');
						return;
					}
				}else{
					if(orderForm.value.selectDateROC == null || orderForm.value.storeNo == null){
						showErrorMessage('請預約量製時段');
						return;
					}
				}
			}

			if (isMeasureType5.value) {
				const hasEmptyInfo = !selectedProducts.value.every(x => x.additionalInfo && x.additionalInfo.trim() !== "");
				if (hasEmptyInfo){
					showErrorMessage('兵籍名條類別商品,名條內容欄位不得為空值');
					console.log('兵籍名條類別商品,名條內容欄位不得為空值');
					return;
				}
			}

			pcDetail.value = {};
			orderForm.value = {
				apiToken: token,
				orderType: orderType.value,
				shippingMethod: 1,
				storeNo: '',
				contactName: '',
				phone: '',
				city: '',
				district: '',
				address: '',
				shippingFeeArea: 1,
				paymentMethod: 1,
				paymentFeeAmount: 0,
				invoiceType: null,
				invoiceMobileCarrierNumber: '',
				invoiceTitle: '',
				invoiceUniformNumbers: '',
				invoiceDonate: '',
				isCurrentSize: null,
				pC_RSId: null
			};
			memberGet();

			recipientMember.value = {
				name: '',
				mobile: '',
				phone: '',
				address: '',
				city: 0,
				district: '',
				apiToken: ''
			};

			step.value = 2;
			calcPrice();
		}
	}
}
// #endregion 

// #region 結帳畫面
const resetRecipientMember = () => {
	//console.log("--- a recipientMember:", recipientMember.value);
	recipientMember.value.district = '';
}

//縣市列表
const cityList = ref([]);
const areaList = ref([]);
//鄉鎮市區
const districtMap = ref({});
const getCityArea = () => {
	axios.get("/api/public/member/getCityArea").then(res => {
		cityList.value = res.data.city;
		areaList.value = res.data.area;
		districtMap.value = areaList.value.reduce((map, obj) => {
			if (map[obj.parent]) {
				map[obj.parent].push(obj);
			} else {
				map[obj.parent] = [obj];
			}
			return map;
		}, {});
		
	}).catch(function (error) {
		if (!isNetworkError(error)) {
		console.log(error);
		}
	}).finally(function () {
	});
};

//area id轉換成value
const areaValue = (areaId) =>{
	return areaList.value.find(area => area.id === areaId)?.value;
}

//常用地址
const commonAddress = ref([]);
const commonAddressData = ref(null);
const getCommonAddress = async()=>{
	try{
		// console.log(token);
		const response = await axios.post('/api/public/member/userAddress',{apiToken: token});
		// console.log(response.data);
		if(response.data.success){
			commonAddress.value = response.data.userAddr;
		}
		
		if(commonAddress.value.length > 0){
			commonAddress.value.forEach(x => {
				// console.log(x);
				if (x.isDefaultShippingAddress){
					recipientMember.value.name = x.contactName;
					recipientMember.value.mobile = x.phone;
					recipientMember.value.city = x.cityId;
					recipientMember.value.district = x.areaId;
					recipientMember.value.address = x.addressLine1;
				}
			});
		}
	}
	catch(error){
		console.log('GetommonAddress API Error:', error);
		showErrorMessage('目前無法查詢到資料，請稍後再試，或請聯繫客服');
	}
}

const setCommonAddress = async()=>{
	if(commonAddressData.value != null){
		recipientMember.value.name = commonAddressData.value.contactName;
		recipientMember.value.mobile = commonAddressData.value.phone;
		recipientMember.value.city = commonAddressData.value.cityId;
		recipientMember.value.district = commonAddressData.value.areaId;
		recipientMember.value.address = commonAddressData.value.addressLine1;
	}
}

// 發票捐贈列表
const invoiceDonateList = ref([]);
const getInvoiceDonateList = () => {
	axios.get("/api/public/shoppingCart/donationList").then(res => {
		if (res.data.success) {
			invoiceDonateList.value = res.data.InvoiceDonationList;
		} else {
			invoiceDonateList.value = [];
		}
	}).catch(function (error) {
		if (!isNetworkError(error)) {
		console.log(error);
		}
	}).finally(function () {
	});
};

//檢查手機載具條碼格式
const checkMobileCarrierNumber = () => {
	orderForm.value.invoiceMobileCarrierNumber = orderForm.value.invoiceMobileCarrierNumber.toUpperCase().trim();
	const regex = new RegExp('^/[0-9A-Z\\+\\-\\.]{7}$');
	return regex.test(orderForm.value.invoiceMobileCarrierNumber);
};

//檢查庫存數量
const quantityCheck = async() => {
	//檢查庫存
	try {		
		const response = await axios.post('/api/public/shoppingCart/quantityCheck', {
			apiToken: token,
			orderType: orderType.value,
		})
		if (response.data.success) {
			if(response.data.show){
				showSuccessMessage(response.data.message);
				fetchShoppingCart();
				calcPrice();
				return false;
			} else {
				console.log(response.data.message);
				return true;
			}
		} else {
			showErrorMessage(response.data.message);
			return false;
		}
	} catch (error) {
		if (!isNetworkError(error)) {
		console.log('quantityCheck API Error:', error);
		showErrorMessage('目前無法查詢到資料，請稍後再試，或請聯繫客服');
		}
	}
};

//檢查屬性
const attributeCheck = async() => {
	let checkAttribute = [];
	if (selectedProducts.value) {
		selectedProducts.value.forEach((item) => {
			checkAttribute.push(item.productId);
		});
		// console.log("checkAttribute", checkAttribute);
		//檢查屬性
		try {
			const response = await axios.post('/api/public/shoppingCart/attributeCheck', {
				apiToken: token,
				productList: checkAttribute
			});
			if (response.data.success) {
				console.log(response.data.message);
				return true;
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
}

const usePointCount = ref({});
//const parentCount = ref({});
//const purchaseCount = ref({});
const overCount = ref({});

//金額計算
const calcPrice = async () => {
	isCalcComplete.value = false;
	isMilitaryOrder.value = /^[1-3]$/.test(orderType.value);
	try {
		let shippingFeeArea = 1;
		if (recipientMember.value.city) {
			$.each(cityList.value, (index, city) => {
				if (city.id == recipientMember.value.city) {
					shippingFeeArea = city.shippingFeeArea;
					return false;
				}
			});
		}
		const response = await axios.post('/api/public/shoppingCart/calculationCheckoutPrice', {
			apiToken: token,
			orderType: orderType.value,
			shippingMethod: parseInt(orderForm.value.shippingMethod),
			shippingFeeArea: shippingFeeArea,
			productIdList: selectedProducts.value.map(x => x.productId),
			isUsedVoucher: isUsedVoucher.value
		});
		if (response.data.success) {
			if(isMilitaryOrder.value){
				paymentInfo.value.price = response.data.price;
				paymentInfo.value.selfPrice = 0;
			} else {
				paymentInfo.value.selfPrice = response.data.price;
				paymentInfo.value.price = 0;
			}
			//console.log("--calcPrice response:", response.data);
			paymentInfo.value.usedPoints = response.data.usedPoints;
			paymentInfo.value.shippingFee = response.data.shippingFee;
			paymentInfo.value.result = response.data.result;
			paymentInfo.value.usedBonus = response.data.usedBonus;
			paymentInfo.value.discountPrice = response.data.usedDiscountPrice;
			paymentInfo.value.voucher = response.data.usedVoucher;
			usePointCount.value = response.data.usePointCount;
			//parentCount.value = response.data.parentCount;
			//purchaseCount.value = response.data.purchaseCount;
			overCount.value = response.data.overCount;
			isCalcComplete.value = true;
		} else {
			paymentInfo.value.price = 0;
			paymentInfo.value.usedPoints = 0;
			paymentInfo.value.shippingFee = 0;
			paymentInfo.value.result = 0;
			paymentInfo.value.usedBonus = 0;
			paymentInfo.value.discountPrice = 0;
			paymentInfo.value.selfPrice = 0;
			if(response.data.ischeckPublished == true){
				showErrorMessage(response.data.message, function(){
					location.reload();
				});
			}
		}
	} catch (error) {
		if (!isNetworkError(error)) {
		console.log("shoppingCart/calculation API error : ", error);
		paymentInfo.value.price = 0;
		paymentInfo.value.usedPoints = 0;
		paymentInfo.value.shippingFee = 0;
		paymentInfo.value.result = 0;
		paymentInfo.value.usedBonus = 0;
		paymentInfo.value.discountPrice = 0;
		paymentInfo.value.selfPrice = 0;
		}
	}
};

const checkUsedVoucher = () => {
	calcPrice();
}

const checkUsePointCount = (productId) => {
	if(typeof usePointCount.value[productId] == undefined){
		return 0;
	} else {
		return usePointCount.value[productId];
	}
}

// const checkParentCount = (parentId) => {
// 	if(typeof parentCount.value[parentId] == undefined){
// 		return 0;
// 	} else {
// 		return parentCount.value[parentId];
// 	}
// }

// const checkPurchaseCount = (productId) => {
// 	if(typeof purchaseCount.value[productId] == undefined){
// 		return 0;
// 	} else {
// 		return purchaseCount.value[productId];
// 	}
// }

const checkOver = (productId) => {
	if(typeof overCount.value[productId] === 'undefined'){
		return false;
	} else {
		return true;
	}
}

//檢查成立訂單的form
const checkOrderForm = async () => {
	let msg = [];
	if((orderType.value == 2 || orderType.value == 5) && !isMeasureType5.value){
		orderForm.value.shippingMethod = 1;
		if (isMeasure.value == 1 && !pcDetail.value.id) {
			msg.push("請選擇取貨門市");
		}
	} else {
		if (orderForm.value.shippingMethod == 1 && !pcDetail.value.id) {
			msg.push("請選擇取貨門市");
		}
	}
	
	if (orderForm.value.shippingMethod == 2) {
		if (!recipientMember.value.name) {
			msg.push("請輸入宅配聯絡人姓名");
		}
		if (!recipientMember.value.mobile) {
			msg.push("請輸入宅配聯絡人手機");
		}else {
			var mobileReg = /^09[0-8]{1}[0-9]{1}[0-9]{1}\d{5}$/;
			if(!mobileReg.test(recipientMember.value.mobile)){
				msg.push("手機號碼格式錯誤");
			}
		}

		orderForm.value.city = '';
		if (recipientMember.value.city) {
			$.each(cityList.value, (index, city) => {
				if (city.id == recipientMember.value.city) {
					orderForm.value.city = city.value;
					orderForm.value.shippingFeeArea = city.shippingFeeArea;
					return false;
				}
			});
		}
		if (!(orderForm.value.city && areaValue(recipientMember.value.district) && recipientMember.value.address)) {
			msg.push("請輸入宅配地址");
		}
	}

	if (paymentInfo.value.result > 0) {
		if (!orderForm.value.invoiceType) {
			msg.push("請選擇發票類型");
		}
		if (orderForm.value.invoiceType == '2') {
			if (!orderForm.value.invoiceTitle) {
				msg.push("請輸入公司名稱");
			}
			if (!orderForm.value.invoiceUniformNumbers) {
				msg.push("請輸入統一編號");
			} else {
				await axios.get('/api/public/invoice/CheckUnifiedBusinessNo?UnifiedBusinessNo=' + orderForm.value.invoiceUniformNumbers).then((response)=>{
					if (!response.data.success) {
						msg.push(response.data.message);
					}
				}).catch(function (error) {
					if (!isNetworkError(error)) {
						console.log("fail");
						console.log(error);
					}
				});
				// const response = axios.get('/api/public/invoice/CheckUnifiedBusinessNo?UnifiedBusinessNo=' + orderForm.value.invoiceUniformNumbers);
				// if (!response.data.success) {
				// 	msg.push(response.data.message);
				// }
			}
		}
		if (orderForm.value.invoiceType == '3') {
			if (!orderForm.value.invoiceMobileCarrierNumber) {
				msg.push("請輸入手機載具條碼");
			} else if (!checkMobileCarrierNumber()) {
				msg.push("手機載具條碼格式錯誤");
			} else {
				var tempMobileCarrier = orderForm.value.invoiceMobileCarrierNumber.replaceAll('+', '@PlusSign@');
				await axios.get('/api/public/invoice/CheckBarcode?Barcode=' + tempMobileCarrier).then((response)=>{
					if (!response.data.success) {
						msg.push(response.data.message);
					}
				}).catch(function (error) {
					if (!isNetworkError(error)) {
						console.log("fail");
						console.log(error);
					}
				});
				// const response = axios.get('/api/public/invoice/CheckBarcode?Barcode=' + orderForm.value.invoiceMobileCarrierNumber);
				// if (!response.data.success) {
				// 	msg.push(response.data.message);
				// }
			}
		}
		if (orderForm.value.invoiceType == '5') {
			if (!orderForm.value.invoiceDonate) {
				msg.push("請選擇發票捐贈社福團體");
			}
		}
	}
	return msg.join('\n');
};

// #region 建立訂單前跳提示訊息
let isContinue = false; // 程式是否繼續
let modalPromiseResolve; // Promise的resolve函數，用於解決modalPromise
const isOpenHint = ref(false);

const OpenHintModal = () => {
    // 打開彈跳視窗
    // 這裡實現彈跳視窗的打開邏輯，可以使用Vue的彈跳視窗組件或原生JavaScript來實現
	isOpenHint.value = true;
}

var modalPromise = new Promise(resolve => {
    modalPromiseResolve = resolve;
});

// 按下是的處理
const AgreeHintMOdal = () => {
    isContinue = true;
	isOpenHint.value = false;
    modalPromiseResolve(); // 解決modalPromise
}

// 按下否的處理
const CloseHintModal = () => {
    isContinue = false;
	isOpenHint.value = false;
    modalPromiseResolve(); // 解決modalPromise
}
// #endregion

//建立訂單 paymentMethod
const createOrder = async (paymentMethod) => {
	const paymentCashList = [1, 2, 4];
	if (paymentCashList.includes(paymentMethod)) {
		showErrorMessage("目前為測試環境，無法使用第三方支付！");
		return;
	}

	if(isRun.value){
		return;
	}
	isRun.value = true;

	// 秀彈跳視窗 提示訊息 等待使用者按下確認後才繼續執行下面的動作
	if (isMeasureType5.value){
		OpenHintModal(); // 打開彈跳視窗
		modalPromise = new Promise(resolve => {
			modalPromiseResolve = resolve;
		});

		// 等待使用者操作
		await modalPromise;
		//console.log("等待完畢");
		
		// 使用者按下是或否後，程式會繼續執行到這裡
		if (!isContinue) {
			isRun.value = false;
			//console.log("否，不繼續CreateOrder");
			return;
		}
	}

	var msg = await checkOrderForm();
	if (msg && ((orderType.value != 2 && orderType.value != 5) || ((orderType.value === 2 || orderType.value === 5) && (isMeasure.value == 1 || isMeasureType5.value)))) {
		showErrorMessage(msg);

	} else {
		try {
			orderForm.value.storeNo = pcDetail.value.storeNo != null ? pcDetail.value.storeNo : selectedStore.value.storeNo;
			orderForm.value.contactName = recipientMember.value.name;
			orderForm.value.phone = recipientMember.value.mobile;
			orderForm.value.isUsedVoucher = isUsedVoucher.value;
			// orderForm.value.mobile = recipientMember.value.phone;
			orderForm.value.shippingFeeArea = 1;
			// 在checkOrderForm帶入
			// orderForm.value.city = '';
			// orderForm.value.shippingFeeArea = '';
			orderForm.value.district = areaValue(recipientMember.value.district);
			orderForm.value.address = recipientMember.value.address;
			orderForm.value.paymentMethod = paymentMethod;
			orderForm.value.orderType = orderType.value;
			orderForm.value.isMeasureType5 = isMeasureType5.value;
			// orderForm.value.customerOrderNote = customerOrderNote.value;
			orderForm.value.selectedProducts = selectedProducts.value;
			

			if (orderType.value == 2 || orderType.value == 5){
				orderForm.value.isCurrentSize = isMeasure.value == 1;
				if (isShowResvertionTime.value == false){
					orderForm.value.pC_RSId = null;
				} else {
					orderForm.value.pC_RSId = selectTime.value.id;
				}
			}

			if (isMeasureType5.value) {
				orderForm.value.isCurrentSize = true;
			}
			
			if (orderForm.value.paymentMethod > 0) {
				if (orderForm.value.invoiceType == 2){
					orderForm.value.invoiceMobileCarrierNumber = '';
					orderForm.value.invoiceDonate = '';
				}else if (orderForm.value.invoiceType == 3){
					orderForm.value.invoiceUniformNumbers = '';
					orderForm.value.invoiceTitle = '';
					orderForm.value.invoiceDonate = '';
				}else if (orderForm.value.invoiceType == 5){
					orderForm.value.invoiceUniformNumbers = '';
					orderForm.value.invoiceTitle = '';
					orderForm.value.invoiceMobileCarrierNumber = '';
				}else{
					orderForm.value.invoiceUniformNumbers = '';
					orderForm.value.invoiceTitle = '';
					orderForm.value.invoiceDonate = '';
					orderForm.value.invoiceMobileCarrierNumber = '';
				}
			} else {
				orderForm.value.invoiceUniformNumbers = '';
				orderForm.value.invoiceTitle = '';
				orderForm.value.invoiceDonate = '';
				orderForm.value.invoiceMobileCarrierNumber = '';
			}
			

			if (orderForm.value.shippingMethod == 1){
				orderForm.value.contactName = '';
				orderForm.value.phone = '';
				orderForm.value.address = '';
				orderForm.value.city = '';
				orderForm.value.district = ''
			}else{
				orderForm.value.storeNo = '';
			}

			var checkDeviceResult = getDevicePlatform();
			//console.log(orderForm.value);
			const response = await axios.post('/api/public/orders/createOrderNew', orderForm.value);
			if (response.data.success) {
				var orderNo = response.data.orderNo;
				if (orderForm.value.paymentMethod == 1) {
					if (checkDeviceResult == "ios") {
						if (appVersion.value < 12) {
							showErrorMessage("您所使用的APP不是最新的版本，無法使用信用卡付款功能；\n\n請您盡速至APP Store進行更新，待更新完畢，再進入APP使用信用卡付款功能，謝謝。");
						} else {
							router.push({ name:"orderPayment", params: { paymentMethod: 'ecpay', orderNo: orderNo }});		//前端付款功能
						}
					} else {
						router.push({ name:"orderPayment", params: { paymentMethod: 'ecpay', orderNo: orderNo }});		//前端付款功能
					}
				} else if (orderForm.value.paymentMethod == 2) {
					if (checkDeviceResult == "ios") {
						if (appVersion.value < 11) {
							showErrorMessage("您所使用的APP不是最新的版本，無法使用Line Pay付款功能；\n\n請您盡速至APP Store進行更新，待更新完畢，再進入APP使用Line Pay付款功能，謝謝。");
						} else {
							router.push({ name:"orderPayment", params: { paymentMethod: 'linepay', orderNo: orderNo }}); //前端付款功能
						}
					} else {
						router.push({ name:"orderPayment", params: { paymentMethod: 'linepay', orderNo: orderNo }}); //前端付款功能
					}
				} else if (orderForm.value.paymentMethod == 4) {
					if (checkDeviceResult == "ios") {
						if (appVersion.value < 14) {
							showErrorMessage("您所使用的APP不是最新的版本，無法使用iCash Pay付款功能；\n\n請您盡速至APP Store進行更新，待更新完畢，再進入APP使用iCash Pay付款功能，謝謝。");
						} else {
							router.push({ name:"orderPayment", params: { paymentMethod: 'icashpay', orderNo: orderNo }}); //前端付款功能
						}
					} else {
						router.push({ name:"orderPayment", params: { paymentMethod: 'icashpay', orderNo: orderNo }}); //前端付款功能
					}
				} else {
					//量製訂單先成立訂單，尚未付款
					if(orderType.value == 2 || orderType.value == 5){
						router.push({ name:"main", query: { orderNo: orderNo }});
					} else {
						router.push({ name:"main", query: { orderNo: orderNo }});
					}
				}
			} else {
				if(response.data.errorCode == -3){
					showErrorMessage(response.data.message, function(){
						location.reload();
					});
				} else {
					showErrorMessage(response.data.message);
				}
			}
		} catch (error) {
			if (!isNetworkError(error)) {
			console.log("orders/createOrder API error.", error);
			}
		}
	}
	isRun.value = false;
};

// #endregion

// #region 預約量身時段

//判斷orderType2.5是否顯示預約的時間
const isShowResvertionTime = ref(false);
const getMeasrueType5 = (cartList)=>{
	console.log("getMeasrueType5", cartList);
	for(var i=0; i<cartList.length; i++){
		if(cartList[i].measrueType !=5){
			isShowResvertionTime.value = true;
		}
	}
}

//量製預約顯示
const isTailoredModalOpen = ref(false);
const tailoredOpen = ()=> {
	isShowResvertionTime.value = false;
	getMeasrueType5(selectedProducts.value);
	isTailoredModalOpen.value = true;
	setTimeout(() => {
		flatpickr("#selectDate", {
			locale: MandarinTraditional,
			enableTime: false,
			time_24hr: true,
			disableMobile: true,
			formatDate: function(date) {
				var m = moment(date);
				return (m.year()-1911)+"-"+m.format("MM-DD");
			},
			onClose: function(selectedDates) {
				let s = "";
				if (selectedDates.length>0) {     
					s = moment(selectedDates[0]).format("YYYY-MM-DD");
				}
				selectDate.value = s;
				getMeasureTimeList();
			},
			onOpen: function(selectedDates, dateStr, instance) {
				$(instance.currentYearElement).on("blur", function() {
					var y = parseInt(this.value);
					if (y < 1900) y = y + 1911;
					instance.changeYear(y);
				});
				setTimeout(() => {
					if (selectDate.value) {
						instance.currentYearElement.value = moment(selectDate.value).year() - 1911;
					} else {
						var y = parseInt(instance.currentYearElement.value);
						if (y > 1900) y = y - 1911;
						instance.currentYearElement.value = y;
					}
				}, 0);
			},
			onMonthChange: function(selectedDates, dateStr, instance) {
				setTimeout(() => {
					var y = parseInt(instance.currentYearElement.value);
					if (y > 1900) y = y - 1911;
					instance.currentYearElement.value = y;
				}, 0);
			},
			onYearChange: function(selectedDates, dateStr, instance) {
				setTimeout(() => {
					var y = parseInt(instance.currentYearElement.value);
					if (y > 1900) y = y - 1911;
					instance.currentYearElement.value = y;
				}, 0);
			}
		});
	}, 500);
}
//量製預約隱藏
const tailoredHide = ()=> {
	isTailoredModalOpen.value = false;
}

//門市列表
const pcList = ref({});
const pcListFiter = ref([]); //結帳畫面的門市列表
const pcListTailored = ref([]); //預約量身的門市列表
const pcCityListTailored = ref([]); //預約量身的城市列表
const pcDetail = ref({}); // 選擇的門市
const fetchPCList = async() => {
	try {
		const response = await axios.get('/api/public/measure/physicalChannel');
		pcList.value = response.data;

		for (let item in pcList.value.pc) {
			// console.log(pcList.value.pc[item].serviceItem3);
			if (pcList.value.pc[item].serviceItem3) {
				//add pcList.value.pc[item] to pcListFiter
				pcListFiter.value.push(pcList.value.pc[item]);
			}
			if (pcList.value.pc[item].serviceItem2) {
				//add pcList.value.pc[item] to pcListFiter
				pcListTailored.value.push(pcList.value.pc[item]);

				//有量制預約門市的縣市
				const newCity = {
					value: pcList.value.pc[item].city,
					id: pcList.value.pc[item].cityId
				};
				//判斷是否有重複的縣市
				const isCityDuplicate = pcCityListTailored.value.some(cityObj => {
					return cityObj.id === newCity.id;
				});

				if (!isCityDuplicate) {
					pcCityListTailored.value.push(newCity);
				}
				//根據ID做排序
				// pcCityListTailored.value.sort((a, b) => a.id - b.id);
			}
		}
		pcListFiter.value.sort((a, b) => a.cityId - b.cityId);
		pcCityListTailored.value.sort((a, b) => a.id - b.id);
	} catch (error) {
		if (!isNetworkError(error)) {
		console.log("fetchPCList API error : " + error);
		}
	}
}

// 量製預約-選擇門市
// 判斷是否需要量製預約(1.使用原先的身形資料 2.預約量製時段)
const isMeasure = ref(2);
// 選中的門市、日期、時段
const selectedStore = ref("");
const selectTime = ref(); //選擇的時段，訂單要接收
const selectDate = ref();
// const selectDateROC = ref();
const dateTimeList = ref([]);

const ucz = ref({}); //userClothingSize
const getUserBodyData = async() => {
	const response = await axios.post('/api/public/member/user/clothingSize',{apiToken: token});
	ucz.value = response.data.userClothingSize;
	// console.log(ucz.value);

	if (isMeasure.value == 2 && selectTime.value == null) {
		if (ucz.value != null) {
			tailoredName.value = '請選擇預約門市量身';
			Measurements.value = '使用現有量身資料';
		} else {
			tailoredName.value = '請選擇預約門市量身';
			Measurements.value = '目前沒有量身資料';
		}
	} else {
		tailoredName.value = '門市量身時段預約';
		Measurements.value = '已選用現有量身資訊';
	}
}

const useOriginalData = async() => {
	if(ucz.value == null){
		showErrorMessage('很抱歉，您目前沒有身型資料，請選擇門市量身，謝謝');
	} else if (ucz.value != null) {
		//判斷產品的measureType
		// 0. 非量制 1.一般量制 2.量制上身 3.量制下身 4.量制外套 5.其他
		let measureTypeSet = new Set();
		tailoredCartList.value.forEach(x => {
			if (x.measrueType == 1 && !(ucz.value.height && ucz.value.height && ucz.value.weight && ucz.value.shoe && 
			ucz.value.head && ucz.value.neck && ucz.value.sleeve && ucz.value.waist && ucz.value.hip && ucz.value.thigh && ucz.value.inseam))
			{
				measureTypeSet.add(1)
			} else if (x.measrueType == 2 && !ucz.value.upperMeasurementsData){
				measureTypeSet.add(2)
			} else if (x.measrueType == 3 && !ucz.value.lowerMeasurementsData) {
				measureTypeSet.add(3)
			} else if (x.measrueType == 4 && !ucz.value.coatMeasurementsData) {
				measureTypeSet.add(4)
			} else if (x.measrueType == 5 && !ucz.value.otherMeasurementsData) {
				measureTypeSet.add(5)
			}
		})
		// 將 Set 轉換為陣列
		let measureTypeList = Array.from(measureTypeSet);
		measureTypeList.sort((a, b) => a - b);

		let measureMessage = '';
		for(let i = 0 ; i < measureTypeList.length ; i++){
			if (measureTypeList[i] == 1){
				measureMessage += '一般尺寸';
			} else if (measureTypeList[i] == 2){
				measureMessage += '上身尺寸';
			} else if (measureTypeList[i] == 3){
				measureMessage += '下身尺寸';
			} else if (measureTypeList[i] == 4){
				measureMessage += '外套尺寸';
			} else if (measureTypeList[i] == 5){
				measureMessage += '其他尺寸';
			}
			if ( i != (measureTypeList.length - 1)) {
				measureMessage += '、';
			}
		}
		// console.log(measureMessage);
		if (!measureMessage) {
			isMeasure.value = 1;
			isTailoredModalOpen.value = false;
			tailoredName.value = '門市量身時段預約';
			Measurements.value = '已選用現有量身資訊';
		} else {
			showErrorMessage('很抱歉，您目前沒有' + measureMessage + '，請選擇門市量身，謝謝');
		}
	}
}

const checkConditions = () => {
	if (!selectedStore.value) {
		showErrorMessage('不好意思，請先選擇門市');
	} else if (!selectDate.value) {
		showErrorMessage('不好意思，請先選擇日期');
	}
}

// 點擊門市時觸發的函數
const selectStore = (store) => {
	console.log(store);
	selectedStore.value = store;
	getMeasureTimeList();
}

//取得量身時段列表
const getMeasureTimeList = async () => {
	selectTime.value = null
	dateTimeList.value = []
	try{
		// console.log("getMeasureTimeList selectDate", selectDate.value);
		if (selectDate.value && selectedStore.value) {
			// console.log(selectedStore.value.id);
			const response = await axios.post('/api/public/measure/GetMeasureTimeList',{
				pcId: selectedStore.value.id,
				dateTime: selectDate.value
			})
			console.log(response.data);
			if (response.data.reservationsetting != null ) {
				dateTimeList.value = response.data.reservationsetting;
	
				//移除已滿的時段
				dateTimeList.value = dateTimeList.value.filter(timeSlot => timeSlot.reservationQty < timeSlot.maximumQty);
	
				// 在這裡按照開始時間排序
				dateTimeList.value.sort((a, b) => a.startTime.localeCompare(b.startTime));
				// console.log(dateTimeList.value);
			}else{
				// console.log(selectedStore.value);
				showErrorMessage("很抱歉，"+selectedStore.value.pC_Name+(selectDate.value.substring(0,4)-1911+selectDate.value.substring(4,10))+"未開放量製預約，請您重新選擇");
				orderForm.value.selectDateROC = '';
				selectTime.value = '';
			}
		}
	} catch (error) {
		if (!isNetworkError(error)) {
			console.log('GetMeasureTimeList API Error:', error);
			showErrorMessage('目前無法查詢到資料，請稍後再試，或請聯繫客服');
		}
	}
};

// 確定預約量身時段
const tailoredName = ref(); //儲存使用量身紀錄的狀態
const Measurements = ref(); //儲存使用量身預約的狀態
function tailoredAppointment() {
	if(isRun.value){
		return;
	}
	isRun.value=true;
	try {

		const _selectDate = ref(null);
		if(isShowResvertionTime.value){
			_selectDate.value = new Date(selectTime.value.startTime);
		}

		//點擊確認預約後，將selectTime.value 存入訂單的預約ID裡面
		const dateString = orderForm.value.selectDateROC;
		const yearInROC = parseInt(dateString.substr(0, 3), 10) + 1911;
		const formattedDateString = yearInROC + dateString.substr(3);

		// 轉換為 Date 物件
		const dateObject = new Date(formattedDateString);
		var nowDate = new Date();
		if (_selectDate.value > Date.now() || (!isShowResvertionTime.value && dateObject > nowDate)) {
			isMeasure.value = 2;
			tailoredHide();
			tailoredName.value = '已預約門市量身';
			Measurements.value = '使用現有量身資料';
		} else {
			showErrorMessage('不好意思，不可預約過去的日期');
			orderForm.value.selectDateROC = '';
			selectTime.value = '';
		}
	} catch (error) {
		if (!isNetworkError(error)) {
			console.log('tailoredAppointment error: ', error);
			showErrorMessage('不好意思！請選擇日期時段');
		}
	}
	isRun.value=false;
}
// #endregion

// #region 其他功能

//會員資訊
const member = ref({});//會員
const memberGet = async () => {
	member.value = shared.userInfo;
	if(member.value.commonMobileCarrier != null){
		orderForm.value.invoiceMobileCarrierNumber = member.value.commonMobileCarrier;
	}
}

//導頁至商品明細頁面
const toProductDetail = (productId) => {
	router.push({name:"productDetail", params: { productId: productId }});
}

const wishList = ref([]);
const inWishList = async () => {
	try {
		const wishListGet = await axios.post(config.contextPath + "/api/public/wishList/list",{apitoken:token});
		wishList.value = wishListGet.data.wishList;
	} catch (error) {
		console.log('wishList API 請求失敗' + error);
	}
}

const returnStep1 = () => {
	step.value = 1;
}

//數量專用控制modal顯示與隱藏
const modalContentQuantity = ref('');
const checkModalQuantity = ref(false);
var tempItem; //暫存準備要刪除的商品的購物車資訊 
//數量專用彈跳視窗顯示
const openModalQuantity = (item)=> {
	tempItem = item;
	checkModalQuantity.value = true;
	modalContentQuantity.value = "確定要刪除商品嗎？";
}
//數量專用彈跳視窗隱藏
const hideModalQuantity = ()=> {
	checkModalQuantity.value = false;
	updateCartItem(tempItem, 1);
	tempItem = null;
}
//數量專用彈跳視窗隱藏
const delModalQuantity = ()=> {
	checkModalQuantity.value = false;
	removeCartItem(tempItem.productId);
	tempItem = null;
}
// const skipPay = (orderNo) => {
// 	axios.get('/api/public/ecpay/skip-pay?orderNo=' + orderNo);
// 	router.push({ name:"main", query: { orderNo: orderNo }});
// }

//格式化 民國年月日
// function formatYearDate(Time, step){
//     //時間格式
//     const formattedDate = ref('');
//     const date = new Date(Time);
//     const year = date.getFullYear().toString().padStart(2, '0') - 1911;
//     const month = (date.getMonth() + 1).toString().padStart(2, '0'); 
//     const day = date.getDate().toString().padStart(2, '0');
//     formattedDate.value = `${year}${step}${month}${step}${day}`;
//     return formattedDate.value;
// }

// 對時間進行格式化
const formatTime = (time) => {
  const date = new Date(time);
  const hours = String(date.getHours()).padStart(2, '0');
  const minutes = String(date.getMinutes()).padStart(2, '0');
  return `${hours}:${minutes}`;
};

/**
 * 向設備發出詢問版本請求
 */
const requestDevGetVersion = () => {
    var checkDeviceResult = getDevicePlatform();
    console.log("-- checkDeviceResult: " + checkDeviceResult);
    if (checkDeviceResult == "ios") {
        if (window.webkit != null) {
            window.webkit.messageHandlers.reqDevGetVersion.postMessage("userCart.reqDevGetVersion");
        }
    }
}

const appVersion = ref(0.0);
/**
 * 收到設備確認是否已註冊過生物辨識回應
 */
 window.responseDevGetVersion = (versionName) => {
    var subVersion = versionName.split(".")[1]
    appVersion.value = parseInt(subVersion);
}
// #endregion

/*
//確認金額
const getPrice = async() => {
	price.value.general = await priceCheck(generalCartList.value, 1);
	price.value.tailored = await priceCheck(tailoredCartList.value, 2);
	price.value.preOrder = await priceCheck(preOrderCartList.value, 3);
	price.value.generalCommon = await priceCheck(generalCommonCartList.value, 4);
	price.value.tailoredCommon = await priceCheck(tailoredCommonCartList.value, 5);
	price.value.preOrderCommon = await priceCheck(preOrderCommonCartList.value, 6);
	if (orderType.value == 1) {
		price.value.curr = price.value.general;
	} else if (orderType.value == 2) {
		price.value.curr = price.value.tailored;
	} else if (orderType.value == 3) {
		price.value.curr = price.value.preOrder;
	} else if (orderType.value == 4) {
		price.value.curr = price.value.generalCommon;
	} else if (orderType.value == 5) {
		price.value.curr = price.value.tailoredCommon;
	} else if (orderType.value == 6) {
		price.value.curr = price.value.preOrderCommon;
	} else {
		price.value.curr = price.value.general;
	}
}

//確認金額
const priceCheck = async(list, type) => {
	var checkPrice = [];
	if (list) { 
		list.forEach((item) => {
			const currentItem = {
				productId: item.productId, // 商品ID
				quantity: item.productQuantity, // 商品數量
			};
			// 將目前商品資訊加入 checkPrice 數組
			checkPrice.push(currentItem);
		});
	}
	if (checkPrice.length) {
		try {
			const response = await axios.post("/api/public/shoppingCart/priceCheck", {
				apiToken: token,
				orderType: type,
				productList: checkPrice
			});
			if (response && response.data.success) {
				return response.data.price;
			} else {
				return 0;
			}
		} catch (error) {
			if (!isNetworkError(error)) {
			console.log("priceCheck API error.", error);
			return 0;
			}
		}
	} else {
		return 0;
	}
}*/
</script>

<style scoped>
.cart-list{
	background-color: white;
	display: flex;
	cursor: pointer;
}
.cart-list .cart-list-img {    
	max-width: 100%;
	max-height: 8rem;
    margin: calc(var(--bs-gutter-x) * .5);
	padding: 0px;
	border: 1px solid #dee2e6;
}
.cart-list hr {
	margin: 0rem 1rem 1rem 1rem;
    color: inherit;
    border: 0;
    border-top: 2px solid;
    opacity: .25;
}
.cart-note {
	background-color: white;
}

.cart-note input {
	width: auto;
	/* height: 50%; */
}
.cart-img {
	text-align: center;
	padding-left: 0px;
}
.product-details {
  display: flex;
  flex-direction: column;
  justify-content: center;
  padding-top: 5px;
  padding-bottom: 5px;
}
.product-quantity .quantity-button {
	color: #666;
    width: 35px;
    height: 35px;
    border: none;
    outline: none;
    cursor: pointer;
    background: #fff;
    text-align: center;
    font-weight: normal;
    white-space: nowrap;
    display: inline-block;
    background-image: none;
	border: 1px #666 solid;
}
.product-quantity .quantity-button:first-child {
	border-top-left-radius: 3px;
	border-bottom-left-radius: 3px;
}
.product-quantity .quantity-button:last-child {
	border-top-right-radius: 3px;
	border-bottom-right-radius: 3px;
}
.product-quantity .quantity-field {
    width: 50px;
    height: 35px;
    outline: none;
    margin: 0 -1px;
	padding-top: 4px;
    font-size: 18px;
    text-align: center;
	display: inline-block;
    border: 1px #666 solid;
	border-radius: 0px;
}
.cart-select {
	--bs-form-select-bg-img: url("@/assets/img/navy/Triangle.png");
    border: var(--bs-border-width) solid #666;
}
.btn-submit {
	font-size: 24px;
    font-weight: bold;
	padding: 0.375rem 3rem;
}
.form-control-checkout{
	border-color: #666;
}
.form-check {
	margin-bottom: 10px;
	padding-top: .5rem;
}
.form-check-input{
	border-radius: 50%;
	border-color: #666;
}
.form-check-input:checked[type=radio]{
	--bs-form-check-bg-image: url("@/assets/img/navy/Circular.png");
	background-color: #fff;
    border-color: #666;
}
.center-vertically {
  display: flex;
  align-items: center;
}
.form-check-input:checked[type=checkbox]{
	--bs-form-check-bg-image: url("@/assets/img/navy/Circular.png");
	background-color: #fff;
    border-color: #666;
}
.form-font {
	font-weight: 600;
	font-size: 16px;
}
.modal-space-text {
	position:absolute;
	top: 0;
	left: 0;
	right: 0;
	bottom: 0;
	opacity: 0.5;
	background-color: #000000;
	z-index:2900;
}
.modal-content-text {
	background-color: #ffffff;
    position: absolute;
	z-index: 3000;
    width: 90%;
	border-radius: 10px;
	margin-top: 30%;
    top: 0;
    left: auto;
    right: auto;
}
.modal-header-text {
	display: flex;
    align-items: flex-start;
    justify-content: space-between;
    padding-left: 1rem;
    border-top-left-radius: calc(0.3rem - 1px);
    border-top-right-radius: calc(0.3rem - 1px);
	background-color: #2B897B;
    color: #FFF;
}
.modal-body-text {
	position: relative;
    -webkit-box-flex: 1;
    -ms-flex: 1 1 auto;
    flex: 1 1 auto;
    padding: 1rem;
	text-align: center;
}
.modal-body-text p {
	margin-top: 0;
    margin-bottom: 1rem;
}
.modal-title-text {
    margin-bottom: 0;
    line-height: 1.5;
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
	border-radius: 0;
	color: var(--bs-secondary);
}
.nav-link.active.detail {
    background-color: white;
    color: black; 
	border-radius: 0;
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
	line-height: 2.5;
	font-weight: bold;
}
.nav-item {
	margin-bottom: 1px;
}
.nav-item .returned {
	padding-left:  1.5rem;
	padding-right:  1.5rem;
}
.nav-item .history {
	padding-left:  1rem;
	padding-right:  1rem;
}
.product-details .product-name {
	min-height: 3rem;
	/* padding-top: 0.5rem; */
	/*height: calc(100% - 5rem);*/
}
.cart-price {
	background-color: white;
	padding: 1rem 1.5rem;
}
.price-label {
	font-weight: bold;
	font-size: 16px;
}
.price-amount {
	font-size: 16px;
}

.tailored-background {
	position:absolute;
	top: 0;
	left: 0;
	right: 0;
	bottom: 0;
}
.modal-background {
	position:absolute;
	top: 0;
	left: 0;
	right: 0;
	bottom: 0;
}
.modal-background .col-12 {
	position: relative;
}
.tailored-space {
	position:absolute;
	top: 0;
	left: 0;
	right: 0;
	bottom: 0;
	opacity: 0;
	background-color: #000000;
	z-index:1800;
}
.border-line {
	border-bottom: 1px solid #8F8F8F;
}
.custom-accordion-button {
  color: var(--bs-accordion-color);
  background-color: var(--bs-accordion-bg);
  border-color: var(--bs-accordion-border);
}
.accordion-button::after {
    flex-shrink: 0;
    width: var(--bs-accordion-btn-icon-width);
    height: var(--bs-accordion-btn-icon-width);
    margin-left: auto;
    content: "";
    background-image: url("@/assets/img/navy/plus.png");
    background-repeat: no-repeat;
    background-size: var(--bs-accordion-btn-icon-width);
    transition: var(--bs-accordion-btn-icon-transition);
}
.accordion-button:not(.collapsed)::after {
    background-image: url("@/assets/img/navy/minus.png");
    /* transform: var(--bs-accordion-btn-icon-transform); */
}
.accordion-body {
    padding: var(--bs-accordion-body-padding-y) calc(var(--bs-accordion-body-padding-x) * 2);
}
.pcItem {
	border-bottom: var(--bs-accordion-border-width) solid #666;
}
.accordion-button:not(.collapsed) {
    box-shadow: inset 0 calc(-1 * var(--bs-accordion-border-width)) 0 #666;
}

.info-block {
	background-color: white;
	margin-bottom: 5px;
	padding: 1rem 2rem;
}
.info-block .block-title {
	font-size:16px;
	font-weight: bolder;
	border-bottom: 1px solid #dee2e6;
	padding-bottom: 0.5rem;
}
.info-block .block-content {
	padding: 0.5rem 0;
	margin-top: 1rem;
}
.info-block .block-content .divider {
	border-bottom: 1px solid #dee2e6;
	padding-top: 5px;
	margin: 0 0.5rem 5px;
}
.payment-info .item {
	font-size: 16px;
}
.payment-info .price {
	text-align: right;
	font-size: 16px;
}
.payment-info .point {
	font-size: 2rem;
	font-weight: bolder;
}
.payment-info .point .price {
	color: #F7931E;
}

.modal-footer-gray {
    background-color: #c3c3c3;
}

.modal-footer-blue {
    background-color: #2B897B;
}

.measure-date{
    border-bottom: 1px #dee2e6 solid;
    padding-bottom: 10px;
    margin-bottom: 10px;
    font-weight: bold;
    font-size: 20px;
}

#payment-method img {
	width: 100%;
	cursor: pointer;
}

#payment-method-full {
	margin-top: 5px;
	padding-left: 0px;
}

.orderTypeList {
	font-size: 20px;
	color: red;
	line-height: 1;
}


.tailored-overflow {
    overflow-y: auto;
    height: calc(100vh - 500px)
}

.text-red {
    color: red;
}

.product-checkbox{
	flex: none;
	width: 25px;
	height: 25px;
}

.align-left {
    float: left;
}

.align-right {
    text-align: right;
}

.measureType-5-text {
	width: 14rem;
    border-radius: 5px;
    border: 1px solid var(--bs-gray-600);
}

.img24x24 {
	width: 24px;
	height: 24px;
}

.col-customer-12 {
	flex: 0 0 auto;
    width: 12%;
}

.col-customer-13 {
	flex: 0 0 auto;
    width: 13%;
}

/* 讓已下架商品變淡 */
.product-unavailable {
	position: relative;
	opacity: 0.6;
}

/* 遮罩層，當商品下架時顯示，完全覆蓋商品 */
.overlay {
	position: absolute;
	top: 0;
	left: 0;
	width: 100%;
	height: 100%;
	background: rgba(255, 255, 255, 0.7);
	display: flex;
	justify-content: center;
	align-items: center;
	cursor: pointer;
	z-index: 10; /* 確保在最上層 */
}

/* 遮罩文字 */
.overlay-text {
	color: red;
	font-size: 14px;
	font-weight: bold;
	background: rgba(255, 255, 255, 0.8);
	padding: 5px 10px;
	border-radius: 5px;
}

.compare-content-ad {
    background-color: #ffffff;
    position: absolute;
    top: 118px;
    left: 0;
    right: 0;
    bottom: 51px;
    z-index: 2000;
}
</style>