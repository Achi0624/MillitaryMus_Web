import { createApp, reactive, ref } from 'vue';
import App from './App.vue';
import router from './router';
import config from "@/assets/js/config.js";
import $ from 'jquery'
import axios from 'axios';
import numeral from 'numeral';
import CryptoJS from 'crypto-js'
import { getDevicePlatform } from '@/assets/js/common.js';
import LayoutWeb from '@/components/LayoutWeb.vue';

var app = createApp(App);

//註冊全域元件
app.component('LayoutWeb', LayoutWeb);

var globalShared = reactive({
	loginInfo: {
		login: false,
        menu: {},
		menuList: [],
		menuMap: {},
		menuTree: [],
		root: '',
		path: '',
		location: '',
		pageId: 0
	},
	// logoLoginPath: "/user-content/logo-login.png",
	// logoSearchBarPath: "/user-content/logo-login.png",
	// logoFooterPath: "/user-content/logo-login.png",
	userInfo: {},
	isLogin: false
});

var active = ref(0);

config.contextPath = $.trim(config.contextPath);
app.config.globalProperties.$config = config;

app.config.globalProperties.$jQuery = $;
app.config.globalProperties.$axios = axios;
app.config.globalProperties.$moment = moment;
app.config.globalProperties.$numeral = numeral;

// 因為alertQueue必須是響應式物件,需要設ref或reactive
var alertQueue = reactive([]);
app.config.globalProperties.$alertQueue = alertQueue;
function showAlert(bootstrapColor, title, message, callback, onHide) {
	alertQueue.push({
		id: "dAlert_"+new Date().getTime(),
		bootstrapColor: bootstrapColor,
		title: title,
		message: message,
		buttonLabel: "確認",
		callback: function() {
			if (typeof(callback)==="function") callback(); 
		},
		onHide: function() {
			if (typeof(onHide)==="function") onHide(); 
		}
	});
}

app.config.globalProperties.$showMessage = function (message, callback, onHide) {
	showAlert("primary", "訊息", message, callback, onHide);
};
app.config.globalProperties.$showErrorMessage = function (message, callback, onHide) {
	showAlert("danger", "錯誤", message, callback, onHide);
};
function showMessage(message, callback, onHide) {
	showAlert("primary", "訊息", message, callback, onHide);
}
// eslint-disable-next-line no-unused-vars
function showErrorMessage(message, callback, onHide) {
	showAlert("danger", "錯誤", message, callback, onHide);
}

var mode = $("#app").data("mode");
app.config.globalProperties.$mode = mode=="mobile"?mode:"web";
app.config.productionTip = false;

// iOS取得FcmToken callback
window.getFcmToken = function(fcmToken) {
	globalShared.fcmToken = fcmToken;
	
	$.post(config.contextPath+"/public/api/setDeviceToken", {
		deviceToken: fcmToken,
		userId: $.trim(globalShared.loginInfo.userId)
	})
	.fail(function(jqXhr, json) {
		console.log("fail");
		console.log(jqXhr);
		console.log(json);
	});
};

// App登出時清除FcmToken
window.logoutFcmToken = function() {
	var tkn = $.trim(globalShared.fcmToken);
	if (tkn!="") {
		$.post(config.contextPath+"/public/api/setDeviceToken", {
			deviceToken: tkn,
			userId: ""
		})
		.done(function() {
			// iOS登出(清空cookies)
			if (window.webkit && window.webkit.messageHandlers && window.webkit.messageHandlers.Logout) {
				window.webkit.messageHandlers.Logout.postMessage(null);
			}
			// Android登出(清空cookies)
			else if (window.tempDetector && window.tempDetector.logout) {
				window.tempDetector.logout();
			}
		})
		.fail(function(jqXhr, json) {
			console.log("fail");
			console.log(jqXhr);
			console.log(json);
		});
	}
}

/**
 * Register Device Token
 */
window.registerDeviceToken = function (deviceToken) {
	console.log("++++++++++++ registerDeviceToken");
	var deviceOs = getDevicePlatform();

	axios.post("/api/public/member/registerDeviceToken", {
		apiToken: getCookie('cookie_token'),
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

app.config.globalProperties.$shared = globalShared;

// 進入商品頁面需要登入"ProductList", "QueryProduct", "productDetail",
// 不需要登入的頁面名稱
var publicAppNames = [
	"login", "main", "forgetPassword", "SignUp", "MembershipTermsService", "PrivateProtect", "ImformationSecurity", "faqList", "StoreList", "noticeimg", "memberScan", "memberTicket", "memberNotification", "memberService", "visitorCount", "exhibitionSurrounds", "achievementBadgeReceived", "achievementBadgeCollection", "m8Tank", "elephantLinWang"
];
var publicAppNameDict = {};
((function(names) {
	for (var i=0; i<names.length; i++) {
		publicAppNameDict[names[i]] = true;
	}
})(publicAppNames));

// 路由
router.beforeEach(async (to, from, next) => {
	if (to.name == "login") {
		if (await checkLogin()) {
			next({
				name: "main"
			});
		} else {
			next();
		}
	} else {
		if (publicAppNameDict[to.name]===true) {
			next();
		} else {
			if (await checkLogin()) {
				next();
			} else {
				next({
					name: "login"
				});
			}
		}
	}
});

//getCookie
function getCookie(name) {
    const cookies = document.cookie.split('; ');
    for (let i = 0; i < cookies.length; i++) {
        const cookie = cookies[i];
        const [cookieName, cookieValue] = cookie.split('=');
        if (cookieName === name) {
            return decodeURIComponent(cookieValue);
        }
    }
    return null;
}

(function () {
	axios.get("/api/public/core/widget/logo")
	.then((response)=>{
		if (response.status==200) {
			globalShared.logoLoginPath = response.data.loginLogo.image;
			globalShared.logoSearchBarPath = response.data.searchBarLogo.image;
			globalShared.logoFooterPath = response.data.footerLogo.image;
		}
	})
	.catch(function (error) {
		console.log("fail");
		console.log(error);
	});
})();

// 登入檢查
const checkLogin = async () => {
	var isLogin = false;
	var currentCookieToken = getCookie('cookie_token');
	
	if (currentCookieToken) {
		await axios.post('/api/public/member',{apiToken: currentCookieToken})
		.then((response)=>{
			if (response.status==200) {
				if (response.data.success && response.data.userData) {
					isLogin = true;
					console.log("main.js checkLogin response:", response);
					globalShared.userInfo = response.data.userData;
					globalShared.isLogin = true;
				}
			}
		}).catch(function (error) {
			console.log("fail");
			console.log(error);
		});

		// if (!isLogin) {
		// 	document.cookie = "cookie_token=;expires = Thu, 01 Jan 1970 00:00:00 GMT";
		// }
	}
	return isLogin;
}
app.provide('checkLogin', checkLogin);

function encrypt(data) {
	if (data) {
		if (typeof data !== "string") {
			data = JSON.stringify(data);
		}
		data = encodeURIComponent(data);
		var srcs = CryptoJS.enc.Utf8.parse(data);
		var encrypted = CryptoJS.AES.encrypt(srcs, CryptoJS.enc.Utf8.parse(config.aqCC), {
			iv: CryptoJS.enc.Utf8.parse(config.vidWW),
			mode: CryptoJS.mode.CBC,
			padding: CryptoJS.pad.Pkcs7
		})
		return CryptoJS.enc.Base64.stringify(encrypted.ciphertext);
	} else {
		return "";
	}
}
app.provide('encrypt', encrypt);

function decrypt(data, passJson) {
	if (data && typeof data === "string") {
		var decrypted = CryptoJS.AES.decrypt(data, CryptoJS.enc.Utf8.parse(config.aqCC), {
			iv: CryptoJS.enc.Utf8.parse(config.vidWW),
			mode: CryptoJS.mode.CBC,
			padding: CryptoJS.pad.Pkcs7
		})
		if (passJson) {
			return JSON.parse(decodeURIComponent(CryptoJS.enc.Utf8.stringify(decrypted).toString()));
		} else {
			return decodeURIComponent(CryptoJS.enc.Utf8.stringify(decrypted).toString());
		}
		
	} else {
		return "";
	}
}
app.provide('decrypt', decrypt);

app.provide('needLogin', async () => {
	let isLogin = await checkLogin();
	if (!isLogin) {
		let routeUrl = router.resolve({name:"login"});
		showAlert("primary", "訊息", "真抱歉，您尚未登入，請登入後再進行操作。", () => {
			window.open(routeUrl.href, '_self');
		});
		return false;
	} else {
		return true;
	}
});
window.isShowNetworkError = false;
app.provide('isNetworkError', (error) => {
	if (error.message === 'Network Error') {
		if (!window.isShowNetworkError) {
			window.isShowNetworkError = true;
			showErrorMessage("真抱歉，APP使用中必須使用網際網路(民網)，您的手機目前似乎沒有連上網際網路，請連上網際網路，並關閉APP後重新開啟APP，謝謝 您。", () => {}, () => {
				window.isShowNetworkError = false;
			});
		}
		return true;
	} else {
		return false;
	}
});

//for vue3
app.provide('config', config);
app.provide('axios', axios);
app.provide('shared', globalShared);
app.provide('active', active);
app.provide('router', router);
app.provide('showSuccessMessage', function (message, callback, onHide) {
	showAlert('success', '訊息', message, callback, onHide);
});
app.provide('showMessage', function (message, callback, onHide) {
	showMessage(message, callback, onHide);
});
app.provide('showErrorMessage', function (message, callback, onHide) {
	showAlert('danger', '錯誤', message, callback, onHide);
});
app.provide('showInfoMessage', function (message, callback, onHide) {
	showAlert('primary', '訊息', message, callback, onHide);
});
app.provide('numeralFormat', function(value, format, nullFormat, zeroFormat) {
	if (nullFormat) {
		numeral.nullFormat(nullFormat);
	}
	if (zeroFormat) {
		numeral.zeroFormat(zeroFormat);
	}
	return numeral(value).format(format);
});
app.provide('dateFormat', function(value, format) {
	let date = moment(value).format(format);
	return (('Invalid date' === date) ? '' : date);
});

app.provide('token', getCookie('cookie_token'));
app.use(router).use(config).mount("#app");
window.app = app;