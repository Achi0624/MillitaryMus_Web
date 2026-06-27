import { createApp } from 'vue'
import { createRouter, createWebHashHistory } from 'vue-router'
import App from '../App.vue'
import MainView from "@/views/MainView.vue"
import LoginView from "@/views/LoginView.vue"
import ResetPassword from "@/views/ResetPassword.vue"
import productDetail from "@/views/productDetail.vue"
// import ProductTraceability from "@/views/ProductTraceability.vue"
import ProductList from "@/views/ProductList.vue"
import SysUser from "@/views/SysUser.vue"
import ServiceCustomer from "@/views/ServiceCustomer.vue"
import CaseRecord from "@/views/CaseRecord.vue"
import CaseDetail from "@/views/CaseDetail.vue"
import FaqList from "@/views/FaqList.vue"
import UserCart from "@/views/UserCart.vue"
import OrderPayment from "@/views/OrderPayment.vue"
import SignUp from "@/views/SignUp.vue"
import QueryProduct from "@/views/QueryProduct.vue"
import ForgetPassword from "@/views/ForgetPassword.vue"
import MembershipTermsService from "@/views/MembershipTermsService.vue"
import MemberNotification from "@/views/member/MemberNotification.vue"
import MemberScan from "@/views/member/MemberScan.vue"
import MemberTicket from "@/views/member/MemberTicket.vue"
import MemberService from "@/views/member/MemberService.vue"
import AchievementBadgeReceived from '@/views/member/AchievementBadgeReceived.vue'
import AchievementBadgeCollection from '@/views/member/AchievementBadgeCollection.vue'
import M8Tank from '@/views/member/M8Tank.vue'
import ElephantLinWang from '@/views/member/ElephantLinWang.vue'
import PrivateProtect from "@/views/PrivateProtect.vue"
import ImformationSecurity from "@/views/ImformationSecurity.vue"
import FavoritesList from "@/views/FavoritesList.vue"
import StoreList from "@/views/StoreList.vue"
import PasswordEdit from "@/views/PasswordEdit.vue"
import OrderSearch from "@/views/OrderSearch.vue"
import OrderDetail from "@/views/OrderDetail.vue"
import OrderDetailPay from "@/views/OrderDetailPay.vue"
import OrderReturnOrExchange from "@/views/OrderReturnOrExchange.vue"
import OrderExchange from "@/views/OrderExchange.vue"
import OrderExchangeProduct from "@/views/OrderExchangeProduct.vue"
import returnOrExchangeServiceInstructions from "@/views/returnOrExchangeServiceInstructions.vue"
import UserAgent from "@/views/UserAgent.vue"
import UserFamily from "@/views/UserFamily.vue"
import OrderAgentDetail from "@/views/OrderAgentDetail.vue"
import UserClothingSize from "@/views/UserClothingSize.vue"
import UserInfo from "@/views/UserInfo.vue"
import UserPoint from "@/views/UserPoint.vue"
import VisitorCount from "@/views/member/VisitorCount.vue"
import ExhibitionSurrounds from '@/views/member/ExhibitionSurrounds.vue'    
import ChangePhoneNumber from "@/views/ChangePhoneNumber.vue"
import ChangeEmail from "@/views/ChangeEmail.vue"
import MeasrueOrderChangeTime from "@/views/MeasrueOrderChangeTime.vue"
import UserBonus from "@/views/UserBonus.vue"
import NoticeImg from "@/views/NoticeImg.vue"
import UserVoucher from "@/views/UserVoucher.vue"
import ProductScoreList from '@/views/ProductScoreList.vue'
import ProductScoreAdd from '@/views/ProductScoreAdd.vue'
import AppScoreAdd from '@/views/AppScoreAdd.vue'
import LocationScoreAdd from '@/views/LocationScoreAdd.vue'
import ProductWish from '@/views/ProductWish.vue'


const routes = [
    {
        path: '/',
        name: 'main',
        component: MainView
    },
    {
        path: '/login',
        name: 'login',
        component: LoginView
    },
    {
        path: '/resetPassword',
        name: 'resetPassword',
        component: ResetPassword 
    },
    {
        // 商品明細
        path: '/product/:productId',
        name: 'productDetail',
        component: productDetail
    },
    // {
    //     // 生產履歷
    //     path: '/product/traceability/document/:productId',
    //     name: 'productTraceability',
    //     component: ProductTraceability
    // },
    {
        // 商品列表
        path: '/category/:categoryId',
        name: 'ProductList',
        component: ProductList
    },
    {
        path: '/member/profile',
        name: 'sysUser',
        component: SysUser
    },
    {
        path: '/case/report',
        name: 'serviceCustomer',
        component: ServiceCustomer
    },
    {
        path: '/case',
        name: 'caseRecord',
        component: CaseRecord
    },
    {
        path: '/case/detail/:caseId',
        name: 'caseDetail',
        component: CaseDetail,
        props: true
    },
    {
        path: '/faq/list',
        name: 'faqList',
        component: FaqList
    },
    {
        path: '/cart',
        name: 'cart',
        component: UserCart
    },
    {
        path: '/order/payment/:paymentMethod/:orderNo',
        name: 'orderPayment',
        component: OrderPayment,
        props: true
    },
    {
        path: '/login/register',
        name: 'SignUp',
        component: SignUp,
        props: true
    },
    {
        // 商品查詢
        path: '/QueryProduct',
        name: 'QueryProduct',
        component: QueryProduct,
        props: true
    },
    {
        path: '/login/password/forgot',
        name: 'forgetPassword',
        component: ForgetPassword,
        props: true
    },
    {
        // 會員服務條款
        path: '/membership',
        name: 'MembershipTermsService',
        component: MembershipTermsService
    },
    {
        // 隱私權保護政策
        path: '/privacy',
        name: 'PrivateProtect',
        component: PrivateProtect
    },
    {
        // 資安聲明
        path: '/security',
        name: 'ImformationSecurity',
        component: ImformationSecurity
    },
    {
        path: '/member/favorites',
        name: 'FavoritesList',
        component: FavoritesList,
    },
    {
        path: '/store/list',
        name: 'StoreList',
        component: StoreList,
    },
    {
        path: '/member/password/edit',
        name: 'passwordEdit',
        component: PasswordEdit,
    },
    {
        path: '/member/order/list',
        name: 'orderList',
        component: OrderSearch
    },
    {
        path: '/member/order/detail',
        name: 'orderDetail',
        component: OrderDetail
    },
    {
        path: '/member/order/detailPay',
        name: 'orderDetailPay',
        component: OrderDetailPay
    },
    {
        path: '/member/order/returnOrExchange',
        name: 'orderReturnOrExchange',
        component: OrderReturnOrExchange
    },
    {
        path: '/member/order/exchange',
        name: 'orderExchange',
        component: OrderExchange
    },
    {
        path: '/member/order/orderExchangeProduct',
        name: 'orderExchangeProduct',
        component: OrderExchangeProduct
    },
    {
        path: '/member/order/returnOrExchangeServiceInstructions',
        name: 'returnOrExchangeServiceInstructions',
        component: returnOrExchangeServiceInstructions
    },    
    {
        path: '/member/agent',
        name: 'userAgent',
        component: UserAgent
    },
    {
        path: '/member/family',
        name: 'userFamily',
        component: UserFamily
    },
    {
        path: '/member/order/agentDetail',
        name: 'orderAgentDetail',
        component: OrderAgentDetail
    },
    {
        path: '/member/size',
        name: 'userClothingSize',
        component: UserClothingSize
    },
    {
        path: '/member/info',
        name: 'userInfo',
        component: UserInfo
    },
    {
        path: '/member/point',
        name: 'userPoint',
        component: UserPoint
    },
    {
        path: '/member/MemberScan',
        name: 'memberScan',
        component: MemberScan
    },
    {
        path: '/member/MemberTicket',
        name: 'memberTicket',
        component: MemberTicket
    },
    {
        path: '/member/MemberNotification',
        name: 'memberNotification',
        component: MemberNotification
    },
    {
        path: '/member/MemberService',
        name: 'memberService',
        component: MemberService
    },
    {
        path: '/member/VisitorCount',
        name: 'visitorCount',
        component: VisitorCount
    },
    {
        path: '/member/ExhibitionSurrounds',
        name: 'exhibitionSurrounds',
        component: ExhibitionSurrounds
    },
    {
        path: '/member/AchievementBadgeReceived',
        name: 'achievementBadgeReceived',
        component: AchievementBadgeReceived
    },
    {
        path: '/member/AchievementBadgeCollection',
        name: 'achievementBadgeCollection',
        component: AchievementBadgeCollection
    },
    {
        path: '/member/M8Tank',
        name: 'm8Tank',
        component: M8Tank
    },
    {
        path: '/member/ElephantLinWang',
        name: 'elephantLinWang',
        component: ElephantLinWang
    },
    {
        path: '/member/ChangePhoneNumber',
        name: 'changePhoneNumber',
        component: ChangePhoneNumber
    },
    {
        path: '/member/ChangeEmail',
        name: 'changeEmail',
        component: ChangeEmail
    },
    {
        path: '/member/order/MeasrueOrderChangeTime',
        name: 'measrueOrderChangeTime',
        component: MeasrueOrderChangeTime
    },
    {
        path: '/member/bonus',
        name: 'userBonus',
        component: UserBonus
    },
    {
        path: '/noticeimg/:imgfilename',
        name: 'noticeimg',
        component: NoticeImg
    },
    {
        path: '/member/voucher',
        name: 'userVoucher',
        component: UserVoucher
    },
    {
        // 商品評論
        path: '/product/score/:id',
        name: 'productScoreList',
        component: ProductScoreList
    },
    {
        // 評價商品
        path: '/product/score/add',
        name: 'productScoreAdd',
        component: ProductScoreAdd
    },
    {
        // APP體驗
        path: '/app/score/add',
        name: 'appScoreAdd',
        component: AppScoreAdd
    },
    {
        // 門市體驗
        path: '/store/score/add',
        name: 'locationScoreAdd',
        component: LocationScoreAdd
    },
    {
        // 心願商品
        path: '/product/wish/add',
        name: 'productWish',
        component: ProductWish
    },
];

const router = createRouter({
    history: createWebHashHistory(process.env.BASE_URL),
    routes
})
createApp(App).use(router).mount('#app')

export default router;