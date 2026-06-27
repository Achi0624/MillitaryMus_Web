<template>
	<LayoutWeb :active="1">
		<!--輪播-->
		<div id="slider" class="mb-4">
			<swiper :spaceBetween="10" :centeredSlides="true" :autoplay="{
				delay: firstCarouselDelay,
				disableOnInteraction: false,
			}" :pagination="{
				clickable: true,
			}" :modules="modules" class="mySwiper">
				<swiper-slide>
					<div class="slide-item" role="button">
						<img class="img-fluid" src="@/assets/img/carousel-1.svg" alt="carousel 1" />
					</div>
				</swiper-slide>
				<swiper-slide>
					<div class="slide-item" role="button">
						<img class="img-fluid" src="@/assets/img/carousel-2.svg" alt="carousel 2" />
					</div>
				</swiper-slide>
				<swiper-slide>
					<div class="slide-item" role="button">
						<img class="img-fluid" src="@/assets/img/carousel-3.svg" alt="carousel 3" />
					</div>
				</swiper-slide>
			</swiper>
		</div>
		<!-- 必看展品推薦 -->
		<div id="swipeImagesSection" class="mb-4">
			<div class="d-flex align-items-center mb-3"> 
				<img src="@/assets/img/icon/line-recomm-title.svg" alt="" class="me-2 ms-1" style="width:20px;height:20px;" /> 
				<p class="mb-0 fs-4 fw-bold">必看展品推薦</p> 
			</div>
			<!-- <div class="d-flex flex-column">
				<img src="@/assets/img/icon/line-recomm-title.svg" alt="icon" style="width:24px;height:24px" class="mb-1" /> 
				<p class="mb-0">必看展品推薦</p> 
			</div> -->
			<div class="container-fluid">
				<swiper
					:slidesPerView="1.5"
					:spaceBetween="0"
					:centeredSlides="false"
					:autoplay="false"
					:modules="modules"
					class="swipeImagesSwiper"
				>
					<swiper-slide v-for="(img, idx) in recommendedImages" :key="idx">
						<div class="swipe-image-item" role="button">
							<img :src="img.imageUrl" alt="展品圖片" class="img-fluid" style="width: 100%; height: auto; object-fit: contain;" />
						</div>
					</swiper-slide>
				</swiper>
			</div>
		</div>
		<!-- 額外展品*2 -->
		<div id="swipeImagesSection" class="mb-4">
			<div class="container-fluid">
				<swiper
					:slidesPerView="1.5"
					:spaceBetween="0"
					:centeredSlides="false"
					:autoplay="false"
					:modules="modules"
					class="swipeImagesSwiper"
				>
					<swiper-slide v-for="(img, idx) in additionalEventsImages" :key="idx">
						<div class="swipe-image-item" role="button">
							<img :src="img.imageUrl" alt="額外活動圖片" class="img-fluid" />
						</div>
					</swiper-slide>
				</swiper>
			</div>
		</div>

		<!--payment result modal-->
		<div v-if="prModal" class="modal-result-background-text d-flex justify-content-center">
			<div v-if="showRepay" class="modal-result-card">
				<div class="modal-body-text d-flex row mx-0">
					<div class="col-12 order-create font font-bold font-size-24">
						{{ payMessage1 }}
					</div>
					<div class="col-12 prepare-product font font-bold font-size-20">
						{{ payMessage2 }}
					</div>
					<div class="col-6 px-2 mt-3 d-flex justify-content-center" v-if="!paySuccess">
						<router-link class="col-12 px-0" :to="{name:'orderDetail', query: { orderNo: orderNo}}">
							<button class="btn btn-repay font font-bold" type="button" style="width: 100%;">取消付款</button>
						</router-link>
					</div>
					<div class="col-6 px-2 mt-3 d-flex justify-content-center" v-if="!paySuccess">
						<button class="btn btn-repay font font-bold" type="button" style="width: 100%;" @click="rePay()">重新付款</button>
					</div>
					<div class="col-12 px-2 mt-3 d-flex justify-content-center" v-if="showClose">
						<button class="btn btn-primary font font-bold" type="button" style="width: 100%;" @click="prModal = false;">確認</button>
					</div>
				</div>
			</div>
			<div v-if="showScore" class="modal-result-card" >
				<div class="modal-body-text">
					<div class="order-satisfaction font font-bold font-size-24">
						使用滿意度調查
					</div>
					<div class="prepare-product font font-bold font-size-20">
						請您提供對本次購物體驗的滿意度
					</div>
					<div class="row mx-0 px-0">
						<div class="col-12 px-2 d-flex justify-content-center">
							<div v-if="score >= 1" class="mx-2" @click="changeScore(1)">
								<div class="star-active"></div>
							</div>
							<div v-else class="mx-2" @click="changeScore(1)">
								<div class="star-unactive"></div>
							</div>
							<div v-if="score >= 2" class="mx-2" @click="changeScore(2)">
								<div class="star-active"></div>
							</div>
							<div v-else class="mx-2" @click="changeScore(2)">
								<div class="star-unactive"></div>
							</div>
							<div v-if="score >= 3" class="mx-2" @click="changeScore(3)">
								<div class="star-active"></div>
							</div>
							<div v-else class="mx-2" @click="changeScore(3)">
								<div class="star-unactive"></div>
							</div>
							<div v-if="score >= 4" class="mx-2" @click="changeScore(4)">
								<div class="star-active"></div>
							</div>
							<div v-else class="mx-2" @click="changeScore(4)">
								<div class="star-unactive"></div>
							</div>
							<div v-if="score >= 5" class="mx-2" @click="changeScore(5)">
								<div class="star-active"></div>
							</div>
							<div v-else class="mx-2" @click="changeScore(5)">
								<div class="star-unactive"></div>
							</div>
						</div>
						<div class="col-12 px-2 mt-3 d-flex justify-content-center">
							<textarea class="form-control" id="reason" name="reason" rows="2" cols="50" placeholder="請輸入原因" v-model="reason"></textarea>
						</div>
						<div class="col-12 px-2 mt-3 d-flex justify-content-center " @click="updateScore()">
							<button class="btn btn-score font font-bold" type="button" style="width: 100%;">送出</button>
						</div>
					</div>
				</div>
			</div>
		</div>

		<!--付款成功顯示退換貨說明-->
		<div v-if="showReturnRegulation" class="modal-background-text d-flex justify-content-center">
			<div class="modal-space-text">
			</div>
			<div class="terms-service-text">
				<div class="modal-header-model py-3">
					<h5 class="title-font font-size-24"><b>訊息</b></h5>
					<button type="button" class="btn-close me-3" aria-label="Close" @click="showShippingRegulation()" style="font-size: 1.5rem;"></button>
				</div>
				<div class="row mx-0 px-0 mb-3 terms-service-overflow">
					<div class="col-12 px-2 d-flex justify-content-center">
						<div class="px-3" v-html="returnOrExchangeContent"></div>
					</div>
				</div>
				<div class="modal-body text-center color-white font-size-24 mt-3 py-3 modal-footer-blue" @click="showShippingRegulation()">
					我瞭解了
				</div>
			</div>
		</div>
		<!--顯示宅配說明 -->
		<div v-if="showHomeDeliveryRegulation" class="modal-background-text d-flex justify-content-center">
			<div class="modal-space-text">
			</div>
			<div class="terms-service-text">
				<div class="modal-header-model py-3">
					<h5 class="title-font font-size-24"><b>訊息</b></h5>
					<button type="button" class="btn-close me-3" aria-label="Close" @click="showScoreOpen()" style="font-size: 1.5rem;"></button>
				</div>
				<div class="row mx-0 px-0 mb-3 terms-service-overflow">
					<div class="col-12 px-2 d-flex justify-content-center">
						<div class="px-3">
							<br>
							<p class="text-center"><strong>「宅配」</strong></p>
							<p>1.訂單確認成立及完成付款後，預計5-7個工作天內(不含例假日及國定假日)配送至指定地點，本供售站與新竹貨運、嘉里大榮、中華郵政合作，貨運採直接配達，不會收到通知，須請您自行查詢訂單狀態確認。</p>
							<p>2. 實際送貨進度仍需視物流及宅配人員狀況為主，若送達至離島或偏遠地區，或遇連續假期及天災、人為不可抗拒因素，配送時間有可能順延或變動。</p>
							<p>3. 如有延遲配達問題，請電洽客服中心為您協助。</p>
						</div>
					</div>
				</div>
				<div class="modal-body text-center color-white font-size-24 mt-3 py-3 modal-footer-blue" @click="showScoreOpen()">
					我瞭解了
				</div>
			</div>
		</div>
		<!--顯示門市取貨說明-->
		<div v-if="showStoreNoRegulation" class="modal-background-text d-flex justify-content-center">
			<div class="modal-space-text">
			</div>
			<div class="terms-service-text">
				<div class="modal-header-model py-3">
					<h5 class="title-font font-size-24"><b>訊息</b></h5>
					<button type="button" class="btn-close me-3" aria-label="Close" @click="showScoreOpen()" style="font-size: 1.5rem;"></button>
				</div>
				<div class="row mx-0 px-0 mb-3 terms-service-overflow">
					<div class="col-12 px-2 d-flex justify-content-center">
						<div class="px-3"><br>
							<p class="text-center"><strong>「門市/服務據點取貨」</strong></p>
							<P>1.訂單確認成立及完成付款後，預計5-7個工作天內(不含例假日及國定假日)配達您填選的指定據點，並在送達後於1天內發送訊息及MAIL通知您前往取貨。</P>
							<P>2. 實際送貨進度仍需視物流及宅配人員狀況為主，若送達至離島或偏遠地區，或遇連續假期及天災、人為不可抗拒因素，配送時間有可能順延或變動。</P>
							<P>3. 如有延遲配達問題，請電洽客服中心為您協助。</P>
						</div>	
					</div>
				</div>
				<div class="modal-body text-center color-white font-size-24 mt-3 py-3 modal-footer-blue" @click="showScoreOpen()">
					我瞭解了
				</div>
			</div>
		</div>
		<!--顯示預購宅配說明 -->
		<div v-if="showPreOrderHomeDeliveryRegulation" class="modal-background-text d-flex justify-content-center">
			<div class="modal-space-text">
			</div>
			<div class="terms-service-text">
				<div class="modal-header-model py-3">
					<h5 class="title-font font-size-24"><b>訊息</b></h5>
					<button type="button" class="btn-close me-3" aria-label="Close" @click="showScoreOpen()" style="font-size: 1.5rem;"></button>
				</div>
				<div class="row mx-0 px-0 mb-3 terms-service-overflow">
					<div class="col-12 px-2 d-flex justify-content-center">
						<div class="px-3">
							<br>
							<p class="text-center"><strong>「預購商品-宅配」</strong></p>
							<p>1. 訂單確認成立及完成付款後，將於預購商品到貨後盡速為您出貨，
								<span v-if="preOrderShippingDate != null">預計出貨日期為民國年{{ preOrderShippingDate.substring(0,4)-1911+preOrderShippingDate.substring(4,10) }}，</span>
								本供售站與新竹貨運、嘉里大榮、中華郵政合作，貨運採直接配達，不會收到通知，須請您自行查詢訂單狀態確認。</p>
							<p>2. 實際送貨進度仍需視物流及宅配人員狀況為主，若送達至離島或偏遠地區，或遇連續假期及天災、人為不可抗拒因素，配送時間有可能順延或變動。</p>
							<p>3. 如有延遲配達問題，請電洽客服中心為您協助。</p>
						</div>
					</div>
				</div>
				<div class="modal-body text-center color-white font-size-24 mt-3 py-3 modal-footer-blue" @click="showScoreOpen()">
					我瞭解了
				</div>
			</div>
		</div>
		<!--顯示預購門市取貨說明-->
		<div v-if="showPreOrderStoreNoRegulation" class="modal-background-text d-flex justify-content-center">
			<div class="modal-space-text">
			</div>
			<div class="terms-service-text">
				<div class="modal-header-model py-3">
					<h5 class="title-font font-size-24"><b>訊息</b></h5>
					<button type="button" class="btn-close me-3" aria-label="Close" @click="showScoreOpen()" style="font-size: 1.5rem;"></button>
				</div>
				<div class="row mx-0 px-0 mb-3 terms-service-overflow">
					<div class="col-12 px-2 d-flex justify-content-center">
						<div class="px-3">
							<br>
							<p class="text-center"><strong>「預購商品-門市/服務據點取貨」</strong></p>
							<p>1. 訂單確認成立及完成付款後，將於預購商品到貨後盡速為您出貨，
								<span v-if="preOrderShippingDate != null">預計出貨日期為民國年{{ preOrderShippingDate.substring(0,4)-1911+preOrderShippingDate.substring(4,10) }}，</span>
								本供售站與新竹貨運、嘉里大榮、中華郵政合作，貨運採直接配達，不會收到通知，須請您自行查詢訂單狀態確認。</p>
							<p>2. 實際送貨進度仍需視物流及宅配人員狀況為主，若送達至離島或偏遠地區，或遇連續假期及天災、人為不可抗拒因素，配送時間有可能順延或變動。</p>
							<p>3. 如有延遲配達問題，請電洽客服中心為您協助。</p>
						</div>
					</div>
				</div>
				<div class="modal-body text-center color-white font-size-24 mt-3 py-3 modal-footer-blue" @click="showScoreOpen()">
					我瞭解了
				</div>
			</div>
		</div>
		<!--顯示量身資訊-->
		<div v-if="showMeasuredRegulation" class="modal-background-text d-flex justify-content-center">
			<div class="modal-space-text">
			</div>
			<div class="terms-service-text">
				<div class="modal-header-model py-3">
					<h5 class="title-font font-size-24"><b>訊息</b></h5>
					<button type="button" class="btn-close me-3" aria-label="Close" @click="showMeasuredRegulationOpen()" style="font-size: 1.5rem;"></button>
				</div>
				<div class="row mx-0 px-0 mb-3 terms-service-overflow">
					<div class="col-12 px-2 d-flex justify-content-center">
						<div class="px-3"><br>
							<p class="text-center"><strong>「量製品項」</strong></p>
							<p>1.量製品項將於量身日次日計起30個工作天內出貨(不含例假日及國定假日)配達您填選的指定據點，並在送達後於1天內發送訊息及MAIL通知您前往取貨。</p>
							<p>2. 實際送貨進度仍需視物流及宅配人員狀況為主，若送達至離島或偏遠地區，或遇連續假期及天災、人為不可抗拒因素，配送時間有可能順延或變動。</p>
							<p>3. 如有延遲配達問題，請電洽客服中心為您協助。</p>
						</div>
					</div>
				</div>
				<div class="modal-body text-center color-white font-size-24 mt-3 py-3 modal-footer-blue" @click="showMeasuredRegulationOpen()">
					我瞭解了
				</div>
			</div>
		</div>

		<!--密碼到期提示訊息 modal-->
		<div v-if="isPasswordExpiry" class="modal-background-text">
			<div class="modal-space-text">

			</div>
			<div class="modal-content-text">
				<div class="modal-header-text">
					<h5 class="modal-title-text"><b>安全提醒：變更密碼</b></h5>
				</div>
				<div class="modal-body-text">
					為了提升您的帳戶安全，我們建議您每180天變更一次密碼。您的密碼已經超過180天沒有更新了。建議您現在變更密碼。
				</div>
				<div class="modal-end-text mt-3 p-0 text-end">
					<div class="col-6 px-0 terms-service-title modal-footer-gray justify-content-center font font-bold font-size-14pt " @click="extendPassword()">
						稍後再說
					</div>
					<div class="col-6 px-0 terms-service-title modal-footer-blue color-white justify-content-center font font-bold font-size-14pt " @click="changePassword()">
						立即變更密碼
					</div>
				</div>
			</div>
		</div>

		
	</LayoutWeb>
</template>

<script setup>
import { inject, ref, onMounted, onBeforeUnmount } from 'vue';
import LayoutWeb from "@/components/LayoutWeb.vue";
import { useRoute } from 'vue-router';
import { Swiper, SwiperSlide } from 'swiper/vue';
// Import Swiper styles
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';
//Swiper各功能
import { Autoplay, Pagination, Navigation } from 'swiper/modules';
import axios from 'axios';
import { getDevicePlatform } from '@/assets/js/common.js';


//4張推薦圖片
const recommendedImages = [
  { imageUrl: require('@/assets/img/recommended-30mins.svg'), alt: '30分鐘推薦' },
  { imageUrl: require('@/assets/img/recommended-60mins.svg'), alt: '60分鐘推薦' },
  { imageUrl: require('@/assets/img/recommended-90mins.svg'), alt: '90分鐘推薦' },
  { imageUrl: require('@/assets/img/recommended-120mins.svg'), alt: '120分鐘推薦' }
];

//2張額外活動圖片
const additionalEventsImages = [
  { imageUrl: require('@/assets/img/additional-event-1.svg'), alt: '3D//UR' },
  { imageUrl: require('@/assets/img/additional-event-2.svg'), alt: '戲劇表演預約' },
];

const route = useRoute()
// Import Swiper Vue.js components
//模組
const modules = [Autoplay, Pagination, Navigation];
//call API用
const token = inject('token');
const showErrorMessage = inject('showErrorMessage');
const showSuccessMessage = inject('showInfoMessage');
const isNetworkError = inject('isNetworkError');
//現在時間
const nowTime = new Date();
//首頁API
const tempFirstSlides = ref([]);
const firstSlides = ref([]); //第一個輪播圖數據
//let firstAds = ref([]);//第一個廣告
const tempSecondSlides = ref([]);
const secondSlides = ref([]); //第二個輪播圖數據
const secondCarouselDelay = ref(3000);//第二組輪播圖的delay
const firstCarouselDelay = ref(3000);//第一組輪播圖的delay 先初始化一個數據再賦值
const firstAdsDelay = ref(3000);//第一個廣告delay
const secondContents = ref("");//腰帶廣告圖片
const secondContentsDelay = ref(3000);//腰帶廣告delay
const contentBeforeFooters = ref([]);//靜態4張圖片

const orderNo = ref('');//付款完成訂單的編號
const score = ref(0);//滿意度分數
const reason = ref('');//不滿意理由

//廣告蓋板
const isModalOpen = ref(false);//廣告視窗
const tempFrontContents = ref([]);//蓋板廣告
const frontContents = ref([]);//蓋板廣告
const frontContentsDelay = ref(3000);//蓋板廣告delay

//精選商品分類
let categoryList = ref([])//精選商品分類

//限時秒殺
const isShowCountDown = ref(false);//是否顯示現實秒殺區塊
let endTime = ""; // 活動結束時間
let countdownList = ref([])//限時秒殺
const countDownHour = ref("00");
const countDownMinute = ref("00");
const countDownSecond = ref("00");
//把資料庫的結束時間塞進一個變數

//品牌促銷
const tempBrandSales = ref([]);
const brandSales = ref([]);//品牌促銷

//首頁輪播圖
let fetchSlides = async () => {
	try {
		var showWidgetState = !(token === undefined || token == null || token == "") ? "y" : "n";
		const response = await axios.get('/api/public/core/widget?showWidgetState=' + showWidgetState);
		console.log(response);

		//輪播圖
		if (response.status == 200 && response.data.firstCarousel.isPublish) {
			firstCarouselDelay.value = response.data.firstCarousel.carouselChangeSecond;
			tempFirstSlides.value = response.data.firstCarousel.carouselItems;
			tempFirstSlides.value.forEach(item => {
				if (new Date(item.publishStartTime) < nowTime && nowTime < new Date(item.publishEndTime)) {
					firstSlides.value.push(item);
				}
			})
		}
		//firstAds = response.data.firstAds.carouselItems.filter((o) => (new Date(o.publishStartTime) < nowTime && nowTime < new Date(o.publishEndTime)));
		firstAdsDelay.value = response.data.firstAds.carouselChangeSecond;
		if (response.status == 200 && response.data.secondCarousel.isPublish) {
			secondCarouselDelay.value = response.data.secondCarousel.carouselChangeSecond;
			tempSecondSlides.value = response.data.secondCarousel.carouselItems;
			tempSecondSlides.value.forEach(item => {
				if (new Date(item.publishStartTime) < nowTime && nowTime < new Date(item.publishEndTime)) {
					secondSlides.value.push(item);
				}
			})
		}
		secondContents.value = response.data.secondContent.carouselItems;
		secondContentsDelay.value = response.data.secondContent.carouselChangeSecond;
		contentBeforeFooters.value = response.data.contentBeforeFooter.footerItems;

		//蓋板廣告
		if (response.status == 200 && response.data.frontContent.isPublish) {
			frontContentsDelay.value = response.data.frontContent.carouselChangeSecond;
			tempFrontContents.value = response.data.frontContent.carouselItems;
			tempFrontContents.value.forEach(item => {
				if (new Date(item.publishStartTime) < nowTime && nowTime < new Date(item.publishEndTime)) {
					frontContents.value.push(item);
				}
			});
			if (frontContents.value.length > 0) {
				modalOpen();
			}
		}

		//精選商品
		categoryList.value = response.data.categoryList.carouselItems.filter((_, i) => i < 6);

		//限時商品
		const countDownEndTime = response.data.countdownList.countdown;
		countdownList = response.data.countdownList.countdownItems;
		countdownList = addItem(countdownList, "countdownList");
		// 將資料庫中的時間轉換為 JavaScript 的 Date 對象
		endTime = new Date(countDownEndTime);

		//品牌促銷
		if (response.status == 200) {
			tempBrandSales.value = response.data.brandSale.carouselItems;
			tempBrandSales.value.forEach(item => {
				if (new Date(item.publishStartTime) < nowTime && nowTime < new Date(item.publishEndTime)) {
					brandSales.value.push(item);
				}
			})
		}
	} catch (error) {
		if (!isNetworkError(error)) {
			console.error('API 請求失敗' + error);
		}
	}
};

const formatTime = (time) => {
	return time < 10 ? `0${time}` : time;
};

//計算距離限時秒殺的結束時間還有多久
const updateCountdown = () => {
	const now = new Date();
	const timeDiff = endTime - now;
	if (timeDiff <= 0) {
		isShowCountDown.value = false;
	} else {
		isShowCountDown.value = true;
	}
	const hours = Math.floor((timeDiff / (1000 * 60 * 60)));
	const max99Hours = Math.floor((timeDiff / (1000 * 60 * 60))) > 99 ? 99 : Math.min(hours % 100, 99);
	const minutes = Math.floor((timeDiff / 1000 / 60) % 60);
	const seconds = Math.floor((timeDiff / 1000) % 60);
	countDownHour.value = `${formatTime(max99Hours)}`;
	countDownMinute.value = `${formatTime(minutes)}`;
	countDownSecond.value = `${formatTime(seconds)}`;
};

const prModal = ref(false);

let countDownTimer;
let categoryTimer;

//對話框相關
const shippingMethod = ref(0);
const orderType = ref(0);
const showReturnRegulation = ref(false);//退換貨說明
const showHomeDeliveryRegulation = ref(false);//宅配說明
const showStoreNoRegulation = ref(false);//門市取貨說明

//量身
const showMeasuredRegulation = ref(false);//量身資訊

//預購相關
const showPreOrderHomeDeliveryRegulation = ref(false);//預購宅配說明
const showPreOrderStoreNoRegulation = ref(false);//預購門市取貨說明
const preOrderShippingDate = ref("");
const returnOrExchangeContent = ref("");//退換貨內容

const showShippingRegulation = () => {
	showReturnRegulation.value = false;

	if (shippingMethod.value == 1 && (orderType.value != 3 && orderType.value != 6)) {
		showStoreNoRegulation.value = true;
	} else if (shippingMethod.value == 2 && (orderType.value != 3 && orderType.value != 6)) {
		showHomeDeliveryRegulation.value = true;
	} else if (shippingMethod.value == 1 && (orderType.value == 3 || orderType.value == 6)) {
		showPreOrderStoreNoRegulation.value = true;
	} else if (shippingMethod.value == 2 && (orderType.value == 3 || orderType.value == 6)) {
		showPreOrderHomeDeliveryRegulation.value = true;
	}
}

const showScoreOpen = () => {
	showHomeDeliveryRegulation.value = false;
	showStoreNoRegulation.value = false;
	showReturnRegulation.value = false;
	showPreOrderHomeDeliveryRegulation.value = false;
	showPreOrderStoreNoRegulation.value = false;
	showScore.value = true;
}
const showRepay = ref(true);//關閉prModal裡的內容
const showMeasuredRegulationOpen = () => {
	showMeasuredRegulation.value = false;
	showRepay.value = false;
	prModal.value = true;
	showScore.value = true;
}

const paySuccess = ref(false);
const showScore = ref(false);
const showClose = ref(false);
const payMessage1 = ref('');
const payMessage2 = ref('');
const orderPaymentMethod = ref(0);

onMounted(async () => {
	window.localStorage.removeItem('anchorProductId');
	console.log("orderNo:" + route.query.orderNo);
	if (typeof (route.query.orderNo) == "undefined") {
		orderNo.value = '';
	} else {
		orderNo.value = route.query.orderNo;
		var order = await getOder();
		console.log(order);
		if (order && order.transactionType == 1 && order.orderSource == 1 && !order.orderScore) {
			console.log("flag1");
			if ((order.orderType == 2 || order.orderType == 5) && order.orderStatus == 101) {
				console.log("flag2");
				paySuccess.value = true;
				showScore.value = false;
				payMessage1.value = '訂單已成立！';
				payMessage2.value = '請依預約時間前往門市量身製作,量身完成後須在門市操作扣除核配點數/支付商品金額，請預留足夠點數';
				prModal.value = true;
				showClose.value = true;
			} else if ((order.orderType == 2 || order.orderType == 5) && order.orderStatus == 110) {
				console.log("flag3");
				showMeasuredRegulation.value = true;
			} else {
				console.log("flag4");
				if ((order.shippingMethod == 1 || order.shippingMethod == 2) && (order.orderType == 3 || order.orderType == 6) && order.orderStatus == 110) {
					console.log("flag5");
					orderType.value = order.orderType;
					preOrderShippingDate.value = order.preOrderShippingDate;
				}
				console.log("flag6");
				if (order.shippingMethod == 1 || order.shippingMethod == 2) {
					console.log("flag7");
					if (order.orderStatus == 110) {
						console.log("flag8");
						shippingMethod.value = order.shippingMethod;
						orderType.value = order.orderType;
						paySuccess.value = true;
						showReturnRegulation.value = true;
						payMessage1.value = (order.orderType != 2 && order.orderType != 5) ? '訂單已成立！' : '付款成功';
						payMessage2.value = '我們將立即準備您的商品';
						prModal.value = true;
					} else if (order.orderStatus == 102) {
						console.log("flag9");
						paySuccess.value = false;
						showScore.value = false;
						payMessage1.value = '付款未成功';
						payMessage2.value = '請重新操作';
						prModal.value = true;
						orderPaymentMethod.value = order.paymentMethod;
					}
				} else { // 無自費訂單
					if (order.orderStatus == 110) {
						paySuccess.value = true;
						showScore.value = true;
						payMessage1.value = (order.orderType != 2 && order.orderType != 5) ? '訂單已成立！' : '付款成功';
						payMessage2.value = '我們將立即準備您的商品';
						prModal.value = true;
					}
				}
			}
		}
	}

	// inWishList();
	returnOrExchangeContent.value = await QueryNotice('returnOrExchange');
	countDownTimer = setInterval(updateCountdown, 1000);
	fetchSlides();

	requestDevGetVersion();

	if (token != null) {
		requestDevDeviceToken();
		checkPasswordExpiry();
	}
});

const QueryNotice = async (type) => {
	const res = await axios.get('/api/public/member/getNotice?type=' + type);
	if (res.data.success) {
		return res.data.content;
	}
}

const getOder = async () => {
	var order = null;
	await axios.post("/api/public/orders/query/detail", {
		apiToken: token,
		orderNo: orderNo.value
	}).then((response) => {
		if (response.status == 200) {
			if (response.data.success) {
				order = response.data.data.order;
			}
		}
	}).catch(function (error) {
		if (!isNetworkError(error)) {
			console.log("fail");
			console.log(error);
		}
	});
	return order;
};

//彈跳視窗顯示
const modalOpen = () => {
	var dateStr = (new Date()).toLocaleDateString();
	var lastModalOpenDate = window.localStorage.getItem('lastModalOpenDate');
	if (lastModalOpenDate == null || lastModalOpenDate === 'undefined') {
		isModalOpen.value = true;
	} else {
		if (dateStr != lastModalOpenDate) {
			isModalOpen.value = true;
		} else {
			isModalOpen.value = false;
		}
	}
}

//滿意度改分數
const changeScore = (value) => {
	score.value = value;
};

//滿意度上傳
const updateScore = async () => {
	reason.value = reason.value.trim();
	if (score.value == 0) {
		prModal.value = false;
		showErrorMessage("請選擇滿意度。", () => { }, function () {
			prModal.value = true;
		});
		return;
	} else if (score.value < 3 && reason.value == "") {
		prModal.value = false;
		showErrorMessage("請輸入原因。", () => { }, function () {
			prModal.value = true;
		});
		return;
	}

	await axios.post("/api/public/orders/score", {
		apiToken: token,
		orderNo: orderNo.value,
		orderScore: score.value,
		reason: reason.value,
	}).then((response) => {
		if (response.status == 200) {
			if (response.data.success) {
				prModal.value = false;
				showSuccessMessage(response.data.message);
			} else {
				prModal.value = false;
				showErrorMessage(response.data.message);
			}
		}
	}).catch(function (error) {
		if (!isNetworkError(error)) {
			console.log("fail");
			console.log(error);
		}
	});
};

// 在组件销毁前清除定时器
onBeforeUnmount(() => {
	clearInterval(countDownTimer);
	clearInterval(categoryTimer);
});

// const navigateToURL = (url) => {
// 	if (url != null && url !== "undefined" && url != "") {
// 		window.location.href = url;
// 	}
// };

//addIteme共用
const addItem = (List, name) => {
	let now = new Date();
	let result = ref([]);
	if (name === "firstAds") {
		if (List && List.length > 0) {
			for (let k = 0; k < (500 / List.length); k++) {
				for (let i = 0; i < List.length; i++) {
					if (new Date(List[i].publishStartTime) < now && now < new Date(List[i].publishEndTime)) {
						result.value.push(List[i]);
					}
				}
			}
		}
	}
	if (name === "categoryList") {
		for (let i = 0; i < List.length; i++) {
			if (new Date(List[i].publishStartTime) < now && now < new Date(List[i].publishEndTime)) {
				result.value.push(List[i]);
			}
		}
		if (result.value.length < 8) {
			let lostCount = 8 - result.value.length;
			for (let i = 0; i < List.length; i++) {
				if (new Date(List[i].publishStartTime) < now && now < new Date(List[i].publishEndTime)) {
					result.value.push(List[i]);
					lostCount--;
				}
				if (lostCount === 0) {
					break;
				}
			}
		}
	}
	if (name === "countdownList") {
		for (let i = 0; i < List.length; i++) {
			if (new Date(List[i].publishStartTime) < now && now < new Date(List[i].publishEndTime)) {
				result.value.push(List[i]);
			}
		}
		if (result.value.length < 3) {
			let lostCount = 3 - result.value.length;
			for (let i = 0; i < List.length; i++) {
				if (new Date(List[i].publishStartTime) < now && now < new Date(List[i].publishEndTime)) {
					result.value.push(List[i]);
					lostCount--;
				}
				if (lostCount === 0) {
					break;
				}
			}
		}
	}
	return result;
}
const router = inject('router');
const rePay = () => {
	//前端付款功能
	if (orderPaymentMethod.value == 1) {
		router.push({ name: "orderPayment", params: { paymentMethod: 'ecpay', orderNo: orderNo.value } });
	} else if (orderPaymentMethod.value == 2) {
		router.push({ name: "orderPayment", params: { paymentMethod: 'linepay', orderNo: orderNo.value } });
	}
};

const appVersionName = ref("");

/**
 * 向設備發出詢問版本請求
 */
const requestDevGetVersion = () => {
	var checkDeviceResult = getDevicePlatform();
	console.log("-- checkDeviceResult: " + checkDeviceResult);
	if (checkDeviceResult == "android") {
		if (window.armyECApp != null) {
			window.armyECApp.reqDevGetVersion();
		}
	} else if (checkDeviceResult == "ios") {
		if (window.webkit != null) {
			window.webkit.messageHandlers.reqDevGetVersion.postMessage("mainView.reqDevGetVersion");
		}
	}
}

/**
 * 收到設備確認是否已註冊過生物辨識回應
 */
window.responseDevGetVersion = (versionName) => {
	appVersionName.value = "版本v" + versionName;
}

/**
 * 向設備發出詢問版本請求
 */
const requestDevDeviceToken = () => {
	var checkDeviceResult = getDevicePlatform();
	console.log("-- checkDeviceResult: " + checkDeviceResult);
	if (checkDeviceResult == "android") {
		if (window.armyECApp != null) {
			window.armyECApp.reqDevDeviceToken();
		}
	} else if (checkDeviceResult == "ios") {
		if (window.webkit != null) {
			window.webkit.messageHandlers.reqDevDeviceToken.postMessage("mainView.reqDevDeviceToken");
		}
	}
}

/**
 * 收到設備確認是否已註冊過生物辨識回應
 */
window.responseDevDeviceToken = (deviceToken) => {
	console.log("-- deviceToken:" + deviceToken);
	var deviceOs = getDevicePlatform();
	axios.post("/api/public/member/registerDeviceToken", {
		apiToken: token,
		deviceToken: deviceToken,
		deviceType: deviceOs
	}).then((response) => {
		console.log(response.data)
	})
		.catch(function (error) {
			console.log("fail");
			console.log(error);
		});
}

/**
 * 判斷使用者密碼是否過期
 */
const isPasswordExpiry = ref(false);
const checkPasswordExpiry = async () => {
	console.log('判斷使用者密碼是否過期');
	
	if (!token) {
		console.log('Token is not available');
		return;
	}
	
	try {
		const response = await axios.post("/api/public/member/checkPasswordExpiry", { apiToken: token });
		console.log("checkPasswordExpiry:", response.data);
		if (response.data.success) {
			isPasswordExpiry.value = true;
		}
	} catch (error) {
		if (!isNetworkError(error)) {
			console.log('checkPasswordExpiry API Error:', error)
			showErrorMessage('目前無法查詢到資料，請稍後再試，或請聯繫客服');
		}
	}
}

const extendPassword = async () => {
	console.log('沿用舊密碼');
	
	if (!token) {
		console.log('Token is not available');
		return;
	}
	
	try {
		const response = await axios.post("/api/public/member/extendPasswordExpiry", { apiToken: token });
		console.log("extendPasswordExpiry:", response.data);
		if (response.data.success) {
			isPasswordExpiry.value = false;
		}
	} catch (error) {
		if (!isNetworkError(error)) {
			console.log('extendPassword API Error:', error)
			showErrorMessage('目前無法查詢到資料，請稍後再試，或請聯繫客服');
		}
	}
}

const changePassword = () => {
	router.push({ name: "passwordEdit" });
}
</script>

<style scoped>
.bar-start::before {
	background: #00B499;
}

#mobileProdCat .row-cols-3>*>.image-item>img {
	width: 7.1875rem;
}

#desktopProdCat .row-cols-md-6>*>.image-item>img {
	width: 9.6875rem;
}

#slider .swiper-slide .slide-item {
	padding-bottom: 2rem;
}

#slider .swiper-slide .slide-item>img {
	width: 100%;
}

#slider .swiper-slide .slide-item>img,
#bestSellers .swiper-slide .slide-item>img,
#specialOffer .swiper-slide .slide-item>img {
	max-width: 100%;
}

:deep(#slider .swiper-pagination-bullet) {
	--swiper-pagination-bullet-width: 12px;
	--swiper-pagination-bullet-height: 12px;
	--swiper-pagination-bullet-border-radius: 50%;
	--swiper-pagination-color: #d1ba22;
	opacity: 0.3;
}

:deep(#slider .swiper-pagination-bullet-active) {
	opacity: 1;
}

@media (min-width: 768px) {
	.block-title {
		font-size: 1.5rem;
	}
}

/*-----Modal-----*/
.modal-background-text {
	position: absolute;
	top: 0;
	left: 0;
	right: 0;
	bottom: 0;
}

.modal-space-text {
	position: fixed;
	inset: 0;
	z-index: 1999;
	background: rgba(0,0,0,.5);
	display: flex;
	align-items: center;       /* 垂直置中 */
	justify-content: center;   /* 水平置中 */
	padding: 16px;             /* 讓小螢幕邊緣留白 */
}
.terms-service-text {
  position: relative;
  z-index: 2000;
  /* width: 90%; */
  max-width: 720px;
  background-color: #fff;
  border-radius: 10px;
  max-height: min(90vh, 90dvh);
  display: flex;
  flex-direction: column;
  overflow: hidden;
}
.modal-header-model { flex: 0 0 auto; }
.modal-footer-blue  { flex: 0 0 auto; }
.terms-service-overflow { flex: 1 1 auto; overflow: auto; }
/* 小螢幕微調：讓寬度更貼邊但仍留白 */
@media (max-width: 480px){
  .terms-service-text { width: 96vw; }
}

.modal-content-text {
	background-color: #ffffff;
	position: absolute;
	z-index: 2000;
	width: 100%;
	border-radius: 10px;
	margin: 50% auto;
	top: 0;
	left: auto;
	right: auto;
}

.modal-result-background-text{
  position: fixed; inset: 0; z-index: 2000;
  background: rgba(0,0,0,.5);
  display: flex;
  flex-direction: column;   /* 讓子項目上下排列 */
  align-items: center;
  justify-content: center;
  gap: 16px;                /* 兩張卡片的間距 */
  padding: 16px;
  overflow: auto;
}
.modal-result-card,
.modal-result-first-text,
.modal-result-second-text{
  width: min(92vw, 640px);       /* 手機 92vw，桌機最多 640px */
  background: #fff;
  border-radius: 12px;
  box-shadow: 0 10px 30px rgba(0,0,0,.18);
  overflow: hidden;               /* 邊角圓角不被內部滾動破壞 */
  display: flex;
  flex-direction: column;
  max-height: min(90vh, 90dvh);   /* 視窗 90% 高，鍵盤彈出也安全 */
}

.modal-header-text {
	display: flex;
	align-items: flex-start;
	justify-content: center;
	padding: 1rem;
	border-bottom: 1px solid #e9ecef;
	border-top-left-radius: .3rem;
	border-top-right-radius: .3rem;
	background-color: #2B897B;
	color: #fff;
}

.modal-body-text {
	position: relative;
	-webkit-box-flex: 1;
	-ms-flex: 1 1 auto;
	flex: 1 1 auto;
	padding: 1rem;
	text-align: center;
}

.modal-end-text {
	display: -webkit-box;
	display: -ms-flexbox;
	display: flex;
	-webkit-box-align: center;
	-ms-flex-align: center;
	align-items: center;
	-webkit-box-pack: end;
	-ms-flex-pack: end;
	justify-content: center;
	padding: 1rem;
	border-top: 1px solid #e9ecef;
}

.modal-title-text {
	margin-bottom: 0;
	line-height: 1.5;
}

.order-create {
	display: flex;
	justify-content: center;
	color: #F7931E;
	padding: 16px;
}

.order-satisfaction {
	display: flex;
	justify-content: center;
	color: #212529;
	padding: 16px;
}

.prepare-product {
	text-align: center;
	margin-bottom: 16px;
}

.btn-score {
	font-size: 26px;
	font-weight: bold;
	color: #FFF;
	background-color: rgb(95, 141, 218);
}

.btn-repay {
	font-size: 26px;
	font-weight: bold;
	color: #FFF;
	background-color: #115740;
}

.title-font {
	font-family: Noto Sans;
	font-weight: bold;
	letter-spacing: 0em;
	text-align: center;
}

.terms-service-overflow {
	overflow-y: auto;
	height: calc(100vh - 318px)
}

.modal-body {
	font-family: Noto Sans;
	letter-spacing: 0em;
}

.modal-footer-gray {
	background-color: #c3c3c3;
}

.modal-footer-blue {
	background-color: #2B897B;
}

.modal-header-model {
	display: flex;
	align-items: flex-start;
	justify-content: space-between;
	padding-left: 1rem;
	border-top-left-radius: calc(0.3rem - 1px);
	border-top-right-radius: calc(0.3rem - 1px);
	background-color: #2B897B;
	color: #FFF;
}

.terms-service-title {
	display: flex;
	color: #212529;
	padding: 16px;
}

.terms-service-text {
	background-color: #ffffff;
	position: absolute;
	z-index: 2000;
	/* width: 90%; */
	border-radius: 10px;
	margin-top: 10%;
	top: 0;
	left: auto;
	right: auto;
	height: calc(100vh - 220px)
}

/* 星星列：在窄螢幕自適應大小與間距 */
.star-active, .star-unactive{
  width: clamp(28px, 8vw, 40px);
  height: clamp(28px, 8vw, 40px);
  background-size: contain;
  background-repeat: no-repeat;
}

@media (max-width: 400px){
  .font-size-24{ font-size: 20px !important; }
  .font-size-20{ font-size: 16px !important; }
}

textarea#reason{ width: 100%; }
.btn-score, .btn-repay, .btn-deepblue{ width: 100%; }
</style>