<template>
	<div>
		<!--Mobile Header-->
		<div v-if="isShowMobileMenu" id="mobileMask" @click="isShowMobileMenu = false"></div>
		<header id="mobileHeader" class="d-md-none">
			<div :class="[props.showGoBack ? ' h-50' : ' h-100']" class="container-fluid d-flex align-items-center">
				<!--Bars-->
				<div>
					<div class="image-item" @click="isShowMobileMenu = !isShowMobileMenu" role="button">
						<img src="@/assets/img/icon/header-icon-dropdown.svg" alt="功能" />
					</div>
				</div>
				<!--Logo-->
				<div class="mx-2 flex-grow-1">
					<p style="font-weight:bold; font-size:1rem; margin-bottom: 0px; padding-bottom: 0px;">國家軍事博物館</p>
				</div>
				<!--Scan-->
				<div class="me-2">
					<div class="image-item" @click="$router.push({ name: 'memberScan' })" role="button">
						<img src="@/assets/img/icon/circle-scan.svg" alt="訊息" />
					</div>
				</div>
				<!--Ticket-->
				<div class="me-2">
					<div class="image-item" @click="showTicketModal" role="button">
						<img v-if="hasViewedTicketNotification" src="@/assets/img/icon/header-icon-ticket-dot.svg" alt="票券" />
						<img v-else src="@/assets/img/icon/header-icon-ticket-white.svg" alt="票券" />
					</div>
				</div>
				<!--Notification-->
				<div class="me-2">
					<div class="image-item" @click="$router.push({ name: 'memberNotification' })" role="button">
						<img v-if="!allNotificationsRead" src="@/assets/img/icon/header-icon-notification-dot.svg" alt="訊息" />
						<img v-else src="@/assets/img/icon/header-icon-notification-white.svg" alt="訊息" />
					</div>
				</div>
			</div>
			<!--GoBack-->
			<div v-if="props.showGoBack" class="h-50 container-fluid d-flex align-items-center" @click="!props.goBackRoute ? $router.back() : $router.push(props.goBackRoute)" role="button">
				<div class="position-absolute">
					<div class="image-item">
						<img src="@/assets/img/icon/angle-left.svg" alt="回上頁" />
					</div>
				</div>
				<div class="flex-fill text-center">{{ props.pageTitle }}</div>
			</div>
		</header>
		<!--Mobile Nav-->
		<nav id="mobileNav">
			<ul class="dropdown-menu" :class="{ 'show': isShowMobileMenu }">
				<li class="dropdown-item">
					<div class="image-item logo">
						<h3>國家軍事博物館</h3>
					</div>
				</li>
				<!--SignInOut-->
				<li class="dropdown-item">
					<ul class="list-group">
						<li v-if="!shared.isLogin" class="list-group-item">
							<button type="button" id="mobileBtnLogin" class="w-100 btn btn-outline-light" @click="$router.push({ name: '' })">登入</button>
						</li>
						<template v-else>
							<li id="mobileUserInfo" class="list-group-item">
								<div class="d-flex">
									<div class="me-2">
										<div class="image-item">
											<img src="@/assets/img/icon/user.svg" alt="使用者" />
										</div>
									</div>
									<div class="me-2 flex-grow-1">{{ shared.userInfo.nickName ? shared.userInfo.nickName : shared.userInfo.userName }}</div>
									<div>
										<div class="image-item" @click="doLogout" role="button">
											<img src="@/assets/img/icon/sign-out.svg" alt="登出" />
										</div>
									</div>
								</div>
							</li>
							<li class="dropdown-divider"></li>
							<li id="mobilePointInfo" class="list-group-item">
								<div class="d-flex">
									<div class="me-2 flex-grow-1">核配點數</div>
									<div id="mobileAvailablePoints"><span class="me-1">{{ shared.userInfo.availableMilitaryPoints ?? 0 }}</span>pt</div>
								</div>
							</li>
						</template>
					</ul>
				</li>
				<li class="dropdown-divider"></li>
				<!--Menu-->
				<li class="dropdown-item">
					<ResponsiveMobileMenu @close="isShowMobileMenu = false" />
				</li>
				<li class="dropdown-item">國家軍事博物館 版權所有</li>
			</ul>
		</nav>
		<!--Desktop Header-->
		<header id="desktopHeader" class="d-none d-md-block">
			<div class="h-100 container-md d-flex align-items-center">
				<!--Logo-->
				<div class="me-2 flex-grow-1">
					<div class="image-item logo" @click="$router.push({ name: 'main' })" role="button">
						<img src="@/assets/img/logo-black.svg" alt="Logo" />
					</div>
				</div>
				<!--Desktop Nav-->
				<nav id="desktopNav">
					<ul class="nav align-items-center">
						<li v-for="(o, i) in menuList" :key="i" class="nav-link" @click="$router.push({ name: 'ProductList', params: { categoryId: o.MenuId } })" role="button">{{ o.MenuName }}</li>
						<li class="nav-link" @click="$router.push({ name: 'StoreList' })" role="button">服務據點</li>
						<li class="nav-link icon">
							<template v-if="isShowDesktopSearch">
								<div id="desktopSearch">
									<div class="image-item" @click="isShowDesktopSearch = false" role="button">
										<img src="@/assets/img/icon/circle-magnifying-glass.svg" alt="搜尋商品" />
									</div>
									<input type="text" class="form-control search" v-model.trim="queryForm.keyword" placeholder="請輸入關鍵字" @keyup.enter="searchKeyword" />
								</div>
							</template>
							<template v-else>
								<div class="image-item" @click="isShowDesktopSearch = true" role="button">
									<img src="@/assets/img/icon/circle-magnifying-glass.svg" alt="搜尋商品" />
								</div>
							</template>
						</li>
						<li class="nav-link icon">
							<div class="image-item" @click="$router.push({ name: 'cart' })" role="button">
								<div v-if="cartItemCount > 0" class="image-item-overlay image-item-count">{{ cartItemCount }}</div>
								<img src="@/assets/img/icon/circle-cart.svg" alt="購物車" />
							</div>
						</li>
						<li class="nav-link icon">
							<div class="dropdown">
								<div class="image-item" :data-bs-toggle="!shared.isLogin ? '' : 'dropdown'" @click="shared.isLogin ? null : $router.push({ name: 'sysUser' })" role="button">
									<img src="@/assets/img/icon/circle-user.svg" alt="會員專區" />
								</div>
								<ul v-if="shared.isLogin" class="dropdown-menu dropdown-menu-end text-center">
									<li><a class="dropdown-item" @click="$router.push({ name: 'sysUser' })" role="button">會員專區</a></li>
									<li>
										<hr class="dropdown-divider" />
									</li>
									<li><a class="dropdown-item" @click="doLogout" role="button">登出</a></li>
								</ul>
							</div>
						</li>
					</ul>
				</nav>
			</div>
		</header>
		<!--Main-->
		<main id="ctMainLayout1">
			<!--Content-->
			<div id="content" :class="{ 'py-3': (1 !== props.active) }" class="py-md-3 container-md">
				<slot/>
			</div>
			<!--Desktop Footer-->
			<footer id="desktopFooter" class="d-none d-md-block">
				<div class="py-3 container-md">
					<div class="row row-cols-5">
						<div>
							<div class="mb-5 py-2">
								<div class="image-item logo">
									<img src="@/assets/img/logo-black.svg" alt="Logo" />
								</div>
							</div>
							<div class="mb-3">
								<div class="me-2 image-item" @click="navigateToURL('https://www.facebook.com/p/%E9%99%B8%E8%BB%8D%E6%9C%8D%E8%A3%9D%E4%BE%9B%E5%94%AE%E7%AB%99-100064272904526/')" role="button">
									<img src="@/assets/img/icon/circle-facebook.svg" alt="Facebook" />
								</div>
								<div class="image-item" role="button">
									<img src="@/assets/img/icon/circle-instagram.svg" alt="Instagram" />
								</div>
							</div>
							<div id="desktopContact">
								客服中心服務時間：09:00-20:00<br />
								電話：(02)2391-6421<br />
								<!-- 免付費電話：0809-091-915<br /> -->
								電子信箱：contact@tai-nan.com
							</div>
						</div>
						<div>
							<ul class="list-group">
								<li class="list-group-item fw-semibold" @click="$router.push({ name: 'sysUser' })" role="button">會員中心</li>
								<li v-for="(o, i) in def.desktopBtmMemberMenuList" :key="i" class="list-group-item" @click="o.onClick" role="button">{{ o.text }}</li>
							</ul>
						</div>
						<div>
							<ul class="list-group">
								<li class="list-group-item fw-semibold" @click="$router.push({ name: 'faqList' })" role="button">常見問題</li>
								<li v-for="(o, i) in def.desktopBtmFaqMenuList" :key="i" class="list-group-item" @click="o.onClick" role="button">{{ o.text }}</li>
							</ul>
						</div>
						<div>
							<ul class="list-group">
								<li v-for="(o, i) in def.desktopBtmPolicyMenuList" :key="i" class="list-group-item fw-semibold" @click="o.onClick" role="button">{{ o.text }}</li>
							</ul>
						</div>
					</div>
					<div id="desktopCopyright">陸軍服裝供售站 版權所有</div>
				</div>
			</footer>
		</main>
		<!--Mobile Footer--> 	
		<footer id="mobileFooter" class="d-md-none">
			<div class="h-100 container-fluid">
				<div class="h-100 row row-cols-4 align-items-center">
					<div class="text-center">
						<div class="image-item" @click="$router.push({ name: 'main' })" role="button">
							<img v-if="1 === props.active" src="@/assets/img/icon/home-icon-beige.svg" alt="首頁" />
							<img v-else src="@/assets/img/icon/home-icon-white.svg" alt="首頁" />
						</div>
					</div>
					<div class="text-center">
						<div class="image-item" role="button">
							<!-- <div v-if="cartItemCount > 0" class="image-item-overlay image-item-count">{{ cartItemCount }}</div> -->
							<!-- <img v-if="2 === props.active" src="@/assets/img/icon/cart-green.svg" alt="檢視購物車" /> -->
							<img src="@/assets/img/icon/visitor-count-white.svg" alt="展廳人流" />
						</div>
					</div>
					<div class="text-center">
						<div class="image-item" role="button">
							<!-- <div v-if="orderCount > 0" class="image-item-overlay image-item-count">{{ orderCount }}</div>
							<img v-if="3 === props.active" src="@/assets/img/icon/order-green.svg" alt="檢視訂單" /> -->
							<img src="@/assets/img/icon/exhibition-surrounds-white.svg" alt="軍博環境" />
						</div>
					</div>
					<div class="text-center">
						<div class="image-item" @click="$router.push({ name: 'memberService' })" role="button">
							<img v-if="4 === props.active" src="@/assets/img/icon/member-service-beige.svg" alt="會員服務" />
							<img v-else src="@/assets/img/icon/member-service-white.svg" alt="會員服務" />
						</div>
					</div>
				</div>
			</div>
		</footer>
		<!--Ticket Modal-->
		<BootstrapModal id="ticketModal" title="通知" dialogClass="modal-dialog-centered" headerClass="bg-light" :onHidden="handleTicketModalClose">
			<!--Body-->
			<template v-slot:body>
				<div class="text-center py-2">
					請再次點擊上方票券圖示按鈕，顯示QR Code後掃描進入展區/戲劇表演廳
				</div>
			</template>
			<!--Footer-->
			<template v-slot:footer>
				<button type="button" class="btn btn-secondary" data-bs-dismiss="modal">確定</button>
			</template>
		</BootstrapModal>
		
		<!--QR Code Modal-->
		<BootstrapModal id="qrCodeModal" title="QR Code" dialogClass="modal-dialog-centered" headerClass="bg-light">
			<!--Body-->
			<template v-slot:body>
				<div class="text-center py-3">
					<div class="mb-3">
						<p class="mb-2">請於入口處閘門掃描此QR Code</p>
					</div>
					<div class="qr-code-container">
						<img src="@/assets/img/icon/header-icon-ticket-QRcode.svg" alt="QR Code" />
					</div>
					<div class="mt-3">
						<p class="text-muted small mb-2">本票券 <span class="text-danger">115年5月8日 19:00</span> 前有效</p>
						<img src="@/assets/img/icon/header-icon-ticket-qrcode-underline.svg" alt="separation line" class="text-align-center " />
					</div>
				</div>
			</template>
			<!--Footer-->
			<template v-slot:footer>
				<button type="button" class="btn btn-link text-warning p-0 border-0" data-bs-dismiss="modal">關閉</button>
			</template>
		</BootstrapModal>
		
	</div>
</template>

<script setup>
import { defineProps, ref, inject, onMounted, computed, nextTick } from 'vue';
import { getModal, getDevicePlatform } from '@/assets/js/common.js';
import BootstrapModal from '@/components/BootstrapModal.vue';
import ResponsiveMobileMenu from '@/components/ResponsiveMobileMenu.vue';

const router = inject('router');
const axios = inject('axios');
const shared = inject('shared');
const token = inject('token');
const active = inject('active');

const isNetworkError = inject('isNetworkError');
const activeNumber = ref(0);
const props = defineProps({
	active: Number,
	pageTitle: String,
	showGoBack: Boolean,
	goBackRoute: {
		type: Object,
		default: () => { }
	}
});
const def = {
	// Mobile
	mobilePolicyMenuList: [{
		text: '會員服務條款',
		onClick: () => {
			showModal(6);
		}
	}, {
		text: '隱私權保護政策',
		onClick: () => {
			showModal(8);
		}
	}, {
		text: '個人資料保護告知事項',
		onClick: () => {
			showModal(7);
		}
	}, {
		text: '反詐騙聲明',
		onClick: () => {
			showModal(9);
		}
	}],
	// Desktop
	desktopBtmMemberMenuList: [{
		text: '訂單查詢',
		onClick: () => {
			router.push({ name: 'orderList' });
		}
	}, {
		text: '追蹤商品',
		onClick: () => {
			router.push({ name: 'FavoritesList' });
		}
	}, {
		text: '常用代領人',
		onClick: () => {
			router.push({ name: 'userAgent' });
		}
	}, {
		text: '訊息',
		onClick: () => {
			router.push({ name: 'memberNotification' });
		}
	}, {
		text: '會員資料',
		onClick: () => {
			router.push({ name: 'userInfo' });
		}
	}, {
		text: '聯繫客服',
		onClick: () => {
			router.push({ name: 'caseRecord' });
		}
	}, {
		text: '眷屬設定',
		onClick: () => {
			router.push({ name: 'userFamily' });
		}
	}, {
		text: '心願商品',
		onClick: () => {
			router.push({ name: 'productWish' });
		}
	}],
	desktopBtmFaqMenuList: [{
		text: '註冊會員方法說明',
		onClick: () => {
			showModal(1);
		}
	}, {
		text: '訂購說明',
		onClick: () => {
			showModal(2);
		}
	}, {
		text: '運費說明',
		onClick: () => {
			showModal(3);
		}
	}, {
		text: '退換貨說明',
		onClick: () => {
			showModal(4);
		}
	}],
	desktopBtmPolicyMenuList: [{
		text: '會員服務條款',
		onClick: () => {
			showModal(6);
		}
	}, {
		text: '個人資料保護告知事項',
		onClick: () => {
			showModal(7);
		}
	}, {
		text: '隱私權保護政策',
		onClick: () => {
			showModal(8);
		}
	}, {
		text: '反詐騙聲明',
		onClick: () => {
			showModal(9);
		}
	}],
	modal: {
		type: '',
		html: ''
	}
};
const modal = ref(def.modal);
const isShowMobileMenu = ref(false);
const isShowDesktopSearch = ref(false);
const menuList = ref([]);
const footerItemList = ref([]);

// 通知是否已全部讀取的狀態
const allNotificationsRead = ref(false);

const cartItemCount = ref(0);
//const orderCount = ref(0);
//const voucherCount = ref(0);
const hasViewedTicketNotification = ref(false);
//註冊會員方法說明
const registerContent = ref('');
//訂購說明
const orderContent = ref('');
//運費說明
const shippingFeeContent = ref('');
//退換貨說明
const returnOrExchangeContent = ref('');
//會員服務條款
const membershipContent = ref('');
//個人資料保護告知事項
const noticeContent = ref('');
const noticeContentDependents = ref('');
//隱私權保護政策
const privacyContent = ref('');
//反詐騙聲明
const FraudPreventionNoticeContent = ref('');
const queryForm = ref({
	keyword: ''
});

const mobileHeaderHeight = computed(() => {
	const headerHeight = 3;
	const pageTitleHeight = ('' === (props.pageTitle ?? '') ? 0 : 3)
	return `calc(${headerHeight}rem + ${pageTitleHeight}rem)`;
});
// const mobileMainHeight = computed(() => {
// 	const isHome = (1 === props.active);
// 	const searchHeight = (isHome ? 5 : 0);
// 	const footerHeight = 3.75;
// 	return `calc(100vh - ${mobileHeaderHeight.value} - ${searchHeight}rem - ${footerHeight}rem)`;
// });
const mobileMenuHeight = computed(() => {
	const headerHeight = 3;
	const footerHeight = 3.75;
	const menuFirstItemsHeight = (shared.isLogin ? 17.6875 : 15.5625);
	const menuLastItemsHeight = 1.875;
	return `calc(100vh - ${headerHeight}rem - ${footerHeight}rem - ${menuFirstItemsHeight}rem - ${menuLastItemsHeight}rem)`;
});

const searchKeyword = () => {
	const routeUrl = router.resolve({
		path: '/QueryProduct',
		query: { keyword: queryForm.value.keyword }
	});
	window.open(routeUrl.href, '_self');

	var checkDeviceResult = getDevicePlatform();
	console.log('-- checkDeviceResult: ' + checkDeviceResult);
	if (checkDeviceResult == 'android') {
		if (window.armyECApp != null) {
			window.armyECApp.reqDevReload();
		} else {
			window.location.reload();
		}
	} else {
		window.location.reload();
	}
};

const doLogout = () => {
	axios.post('/api/public/member/apiLogout', {
		apiToken: token
	}).then(() => {
		const cookies = document.cookie.split(';');
		for (var i = 0; i < cookies.length; ++i) {
			document.cookie = cookies[i] + "=;expires=" + new Date(0).toUTCString();
		}
		requestDevLogout();
	}).catch((err) => {
		if (!isNetworkError(err)) { console.log(err); }
	});
};

const requestDevLogout = () => {
	console.log('----- requestDevLogout');
	var checkDeviceResult = getDevicePlatform();
	if (checkDeviceResult == 'android') {
		if (window.armyECApp != null) {
			window.armyECApp.reqDevLogout();
		}
	} else if (checkDeviceResult == 'ios') {
		if (window.webkit != null) {
			window.webkit.messageHandlers.reqDevLogout.postMessage('execLogout');
		}
	}

	let routeUrl = router.resolve({ path: '/' });
	window.open(routeUrl.href, '_self');

	if (checkDeviceResult == 'android') {
		if (window.armyECApp != null) {
			window.armyECApp.reqDevReload();
		} else {
			window.location.reload();
		}
	} else {
		window.location.reload();
	}
}

const showModal = (type) => {
	let html = null;
	switch (type ?? 0) {
		case 1:
			//註冊會員方法說明
			html = registerContent.value;
			break;
		case 2:
			//訂購說明
			html = orderContent.value;
			break;
		case 3:
			//運費說明
			html = shippingFeeContent.value;
			break;
		case 4:
			//退換貨說明
			html = returnOrExchangeContent.value;
			break;
		case 5:
			//APP操作懶人包說明
			html = '';
			break;
		case 6:
			//會員服務條款
			html = membershipContent.value;
			break;
		case 7:
			//個人資料保護告知事項
			html = (shared.userInfo.canUseMilitaryPoint ? noticeContent.value : noticeContentDependents.value);
			break;
		case 8:
			//隱私權保護政策
			html = privacyContent.value;
			break;
		case 9:
			//反詐騙聲明
			html = FraudPreventionNoticeContent.value;
			break;
		default:
			break;
	}
	if (html === null) { return; }

	const o = modal.value;
	o.type = type;
	o.html = html;
	nextTick(() => {
		getModal('policyModal').show();
	});
};

const getMenu = () => {
	axios.get('/api/public/catalog/menu').then((res) => {
		if (res.status !== 200) { return; }

		menuList.value = res.data;
	}).catch((err) => {
		if (!isNetworkError(err)) { console.log(err); }
	});
};

const getWidget = () => {
	axios.get('/api/public/core/widget').then((res) => {
		if (res.status !== 200) { return; }

		footerItemList.value = res.data.contentBeforeFooter.footerItems.filter((_, i) => i > 1);
	}).catch((err) => {
		if (!isNetworkError(err)) { console.log(err); }
	});
};

const getAllCount = () => {
	// 暫時註解掉 API 呼叫，只做畫面測試
	/*
	const data = { apiToken: token };

	axios.post('/api/public/member/allNotificationCount', data).then(res => {
		notificationCount.value = res.data.notificationCount;
	}).catch((err) => {
		if (!isNetworkError(err)) { console.log(err); }
	});

	axios.post('/api/public/shoppingCart/allCartItemCount', data).then(res => {
		cartItemCount.value = res.data.cartItemCount;
	}).catch((err) => {
		if (!isNetworkError(err)) { console.log(err); }
	});

	axios.post('/api/public/orders/allOrderCount', data).then(res => {
		orderCount.value = res.data.orderCount;
	}).catch((err) => {
		if (!isNetworkError(err)) { console.log(err); }
	});
	*/
}

//查詢Notic
const QueryNotice = async (type) => {
	const res = await axios.get('/api/public/member/getNotice?type=' + type);
	if (res.data.success) {
		return res.data.content;
	}
}

const navigateToURL = (url) => {
    if ('' === (url ?? '')) { return; }

    const isExternal = /^https?:\/\//i.test(url) && !url.includes(window.location.hostname);

    if (isExternal) {
        // 外部連結另開分頁
        window.open(url, '_blank', 'noopener,noreferrer');
    } else {
        // 內部連結直接跳轉
        window.location.href = url;
    }
};

const showTicketModal = () => {
	if (hasViewedTicketNotification.value) {
		// User has already seen the notification, show QR Code modal
		nextTick(() => {
			getModal('qrCodeModal').show();
		});
	} else {
		// First time viewing, show notification modal
		nextTick(() => {
			getModal('ticketModal').show();
		});
	}
};

const handleTicketModalClose = () => {
console.log('Modal is closing - setting ticket notification flag');
	// Set the flag that user has viewed the ticket notification
	hasViewedTicketNotification.value = true;
	// Store in localStorage to persist across sessions
	localStorage.setItem('hasViewedTicketNotification', 'true');
console.log('hasViewedTicketNotification set to:', hasViewedTicketNotification.value);
};

// 標記所有通知為已讀
const markAllNotificationsAsRead = () => {
	allNotificationsRead.value = true;
	localStorage.setItem('allNotificationsRead', 'true');
	console.log('All notifications marked as read');
	
	// 觸發自定義事件
	window.dispatchEvent(new CustomEvent('notificationStatusChanged'));
};

// 重置通知狀態（用於測試）
const resetNotifications = () => {
	allNotificationsRead.value = false;
	localStorage.removeItem('allNotificationsRead');
	console.log('Notifications reset to unread state');
	
	// 觸發自定義事件
	window.dispatchEvent(new CustomEvent('notificationStatusChanged'));
};

onMounted(async () => {
	window.currentLoginInfo = shared.loginInfo;
	activeNumber.value = active.value;
	getMenu();
	getWidget();
	getAllCount();

	// Check if user has already viewed the ticket notification
	const hasViewed = 	localStorage.getItem('hasViewedTicketNotification');
	if (hasViewed	 === 'true') {
		hasViewedTicketNotification.value = true;
	}

	// Check if all notifications have been read
	const notificationsRead = localStorage.getItem('allNotificationsRead');
	if (notificationsRead === 'true') {
		allNotificationsRead.value = true;
	}

	orderContent.value = await QueryNotice('order');
	shippingFeeContent.value = await QueryNotice('shippingFee');
	returnOrExchangeContent.value = await QueryNotice('returnOrExchange');
	membershipContent.value = await QueryNotice('membership');
	noticeContent.value = await QueryNotice('notice');
	noticeContentDependents.value = await QueryNotice('noticeDependents');
	privacyContent.value = await QueryNotice('privacy');
	FraudPreventionNoticeContent.value = await QueryNotice('FraudPreventionNotice');
	
	// 監聽 localStorage 變化
	const handleStorageChange = (event) => {
		if (event.key === 'allNotificationsRead') {
			allNotificationsRead.value = event.newValue === 'true';
		}
	};
	
	// 添加 storage 事件監聽器
	window.addEventListener('storage', handleStorageChange);
	
	// 也監聽自定義事件（用於同一頁面內的變化）
	window.addEventListener('notificationStatusChanged', () => {
		const status = localStorage.getItem('allNotificationsRead');
		allNotificationsRead.value = status === 'true';
	});
	
	// 提供測試方法
	window.markAllNotificationsAsRead = markAllNotificationsAsRead;
	window.resetNotifications = resetNotifications;
});
</script>

<style scoped>
/*-----Mobile-----*/
#mobileHeader,
#mobileFooter {
	z-index: 997;
	position: fixed;
}

#mobileHeader {
	top: 0;
	left: 0;
	width: 100%;
	height: v-bind(mobileHeaderHeight);
	box-shadow: 0 0.25rem 0.25rem 0 #00000026;
	background: white;
}

#mobileHeader .image-item.logo>img {
	width: 7.625rem;
}

#mobileNav .dropdown-menu {
	--bs-dropdown-zindex: 999;
	--bs-dropdown-min-width: 15.625rem;
	--bs-dropdown-padding-y: 0;
	--bs-dropdown-divider-margin-y: 0;
	--bs-dropdown-link-hover-bg: transparent;
	--bs-dropdown-link-hover-color: initial;
	--bs-dropdown-link-active-bg: transparent;
	--bs-dropdown-link-active-color: initial;
	--bs-border-width: 0;

	box-shadow: 0.125rem 0.125rem 1.25rem rgba(0, 0, 0, 0.3);
}

#mobileNav .dropdown-item:not(:first-child):not(:last-child) {
	--bs-dropdown-item-padding-x: 0;
	--bs-dropdown-item-padding-y: 0;
}

#mobileNav .dropdown-item:first-child {
	--bs-dropdown-item-padding-y: 0.625rem;

	display: flex;
	align-items: end;
	height: 11.25rem;
	background: center no-repeat url('@/assets/img/bg/menu-logo.png');
}

#mobileNav .dropdown-item:last-child {
	--bs-dropdown-item-padding-y: 0.375rem;
	--bs-dropdown-link-color: #FFFFFF;

	background: #AAAAAA;
	text-align: center;
	font-size: 0.75rem;
}

#mobileNav .dropdown-item .image-item.logo>img {
	width: 10.4375rem;
}

#mobileNav .list-group {
	--bs-list-group-item-padding-y: 1.032rem;
	--bs-list-group-border-width: 0;
}

#mobileNav .list-group-item {
	--bs-body-font-weight: 600;
	--bs-body-font-size: 1.125rem;

	font-weight: var(--bs-body-font-weight);
	font-size: var(--bs-body-font-size);
}

#mobileNav .list-group-item.prod-cat::after {
	content: '';
	position: absolute;
	top: var(--bs-list-group-item-padding-x);
	right: var(--bs-list-group-item-padding-y);
	transform: translate(-50%, 50%);
	width: 0.875rem;
	aspect-ratio: 1;
	background: center no-repeat url('@/assets/img/icon/angle-right.svg');
}

#mobileFooter {
	z-index: 997;
	position: fixed;              /* relative -> fixed */
	left: 0;
	right: 0;
	bottom: 0;
	width: 100%;
	height: 3.75rem;              /* 你原本的高度 */
	box-shadow: 0 0 0.25rem 0.25rem #00000026;
	background: #fff;             /* 建議加，避免覆蓋內容時透色 */
	padding-bottom: env(safe-area-inset-bottom); /* iOS 安全區 */
}

#mobileFooter .image-item {
	font-size: 0.75rem;
	color: #AAAAAA;
}


#mobileFooter .image-item.active {
	color: var(--bs-primary);
}

#mobileFooter .image-item.active>img {
	filter: invert(42%) sepia(66%) saturate(378%) hue-rotate(121deg) brightness(95%) contrast(95%);
}

#mobileMask {
	z-index: 998;
	position: absolute;
	top: 0;
	left: 0;
	width: 100%;
	height: 100%;
}

#mobileBtnLogin {
	--bs-btn-padding-y: 0.313rem;
	--bs-border-width: 1px;
	--bs-btn-font-weight: 500;
	--bs-btn-color: var(--color);
	--bs-btn-border-color: var(--border-color);
	--bs-btn-hover-color: var(--color);
	--bs-btn-hover-bg: var(--background);
	--bs-btn-hover-border-color: var(--border-color);
	--bs-btn-focus-shadow-rgb: 25, 135, 84;
	--bs-btn-active-color: var(--color);
	--bs-btn-active-bg: var(--background);
	--bs-btn-active-border-color: var(--border-color);
	--bs-btn-active-shadow: inset 0 3px 5px rgba(0, 0, 0, 0.125);
	--bs-btn-disabled-color: var(--color);
	--bs-btn-disabled-bg: var(--background);
	--bs-btn-disabled-border-color: var(--border-color);

	--border-color: var(--bs-primary);
	--background: transparent;
	--color: var(--bs-primary);
}

#mobileUserInfo {
	--bs-list-group-item-padding-y: 0.875rem;
	--bs-body-font-weight: 400;
}

#mobilePointInfo {
	--bs-list-group-item-padding-y: 0.469rem;
	--bs-body-font-weight: 400;
	--bs-body-font-size: 0.875rem;
}

#mobileAvailablePoints {
	font-weight: 600;
	color: var(--bs-primary);
}

#mobileMenuList {
	overflow-y: auto;
	height: v-bind(mobileMenuHeight);
}

#mobileSearch {
	height: 5rem;
}

#mobileSearch input.search {
	padding: 0.75rem 1rem;
}

#mobileSearch input.search::placeholder {
	text-align: center;
	background: calc(50% - 2.75rem) center no-repeat url('@/assets/img/icon/magnifying-glass.svg');
	font-weight: 500;
}

#mobileLink {
	height: 7.625rem;
}

</style>

<style scoped>
/*-----Desktop-----*/
#desktopHeader {
	z-index: 997;
	position: relative;
}

#desktopHeader {
	height: 4.5rem;
	box-shadow: 0 0.25rem 0.25rem 0 #00000026;
}

#desktopHeader .image-item.logo>img {
	width: 11.25rem;
}

#desktopNav .nav-link {
	--bs-nav-link-padding-x: 1.375rem;
	--bs-nav-link-color: initial;
	--bs-nav-link-hover-color: initial;
}

#desktopNav .nav-link.icon {
	--bs-nav-link-padding-x: 0.25rem;
	--bs-nav-link-padding-y: 0;
}

#desktopNav .nav-link.icon .image-item-count {
	width: 1.125rem;
	font-size: 0.75rem;
}

#desktopFooter {
	background: #F5F5F5;
	font-size: 0.875rem;
}

#desktopFooter .image-item.logo>img {
	width: 10rem;
}

#desktopFooter .list-group {
	--bs-body-bg: transparent;
	--bs-border-width: 0;
}

#desktopSearch {
	position: relative;
}

#desktopSearch input.search {
	padding-left: 2.25rem;
}

#desktopSearch .image-item {
	position: absolute;
	width: auto;
}

#desktopContact,
#desktopCopyright {
	font-size: 0.75rem;
}

#desktopCopyright {
	text-align: right;
}
</style>

<style scoped>
/*-----Common-----*/
main {
	overflow-y: auto;
	/* height: v-bind(mobileMainHeight); */
	padding-bottom: 0; /* 移除多餘留白，讓內容緊貼底部 footer */
}

.container-md {
	--bs-gutter-x: 0;
}

@media (min-width: 768px) {
	main {
		height: calc(100vh - 4.5rem);
	}

	#content {
		min-height: calc(100vh - 4.5rem - 21.9375rem);
	}
}

/* 移除內容最後一個區塊與固定底部列之間的底部間距 */
#content > :last-child { margin-bottom: 0 !important; }

input.search {
	--bs-body-bg: #F5F5F5;
	--bs-border-width: 0;
	--bs-border-radius: 1.5rem;
}

.image-item-count { 
	display: flex;
	align-items: center;
	justify-content: center;
	width: 1.5rem;
	aspect-ratio: 1;
	border-radius: 50%;
	background: #FF3232;
	text-align: center;
	color: var(--bs-white);
}

:deep(#policyModal .modal-title),
:deep(#policyModal .btn-close) {
	font-size: 1.5rem;
}

:deep(#policyModal .modal-title) {
	font-weight: 700;
}

:deep(#policyModal .modal-body) {
	font-size: 1.25rem;
}

:deep(#policyModal .modal-footer) {
	--bs-modal-padding: 0;
	--bs-modal-footer-gap: 0;
}

:deep(#policyModal .btn-primary) {
	--bs-btn-padding-x: var(--bs-modal-header-padding);
	--bs-btn-padding-y: var(--bs-modal-header-padding);
	--bs-btn-border-width: 0;
	--bs-border-radius: 0;
	--bs-btn-font-size: 1.5rem;
}

/* QR Code Modal Styling */
.qr-code-container {
	display: flex;
	justify-content: center;
	align-items: center;
	padding: 1rem;
}

.qr-code-placeholder {
	border: 2px solid #e9ecef;
	border-radius: 8px;
	padding: 1rem;
	background: white;
	box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}

.qr-code-placeholder svg {
	display: block;
	border-radius: 4px;
}

/* 為固定header留出空間 */
@media (max-width: 767px) {
	#ctMainLayout1 {
		padding-top: v-bind(mobileHeaderHeight);
		padding-bottom: 3.75rem; /* 為 footer 留出空間 */
	}
}
</style>