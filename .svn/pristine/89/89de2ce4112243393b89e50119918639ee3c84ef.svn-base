<template>
    <LayoutWeb :active="4" pageTitle="聯繫客服" :showGoBack="true">
        <div class="page">
            <div class="form-body">
                <div class="mb-3">
                    <label for="caseCategory" class="form-label">服務類型</label>
                    <select class="form-select" id="caseCategory" v-model="CCID">
                        <option value="" disabled selected>請選擇</option>
                        <option v-for="(value, key) in category" :key=key :value=value.id >{{value.name}}</option>
                    </select>
                </div>
                <div v-if="isShowAskDetail" class="mb-3">
                    <div>訂單編號:&nbsp;{{askDetail.order}}</div>
                    <div>成立時間:&nbsp;{{ askDetail.createOn.substring(0,4)-1911+askDetail.createOn.replace('T',' ').substring(4,19)}}</div>
                    <div>訂單類型:&nbsp;{{askDetail.orderType}}</div>
                    <div>訂單來源:&nbsp;{{askDetail.orderSource}}</div>
                    <div>配送方式:&nbsp;{{askDetail.shippingMethod}}</div>
                    <div>總自付金額:&nbsp;{{ askDetail.totalProductAmount-askDetail.totalMilitaryPoints+askDetail.shippingFee }}</div>
                    <div>使用核配額度:&nbsp;{{askDetail.totalMilitaryPoints}}</div>
                    <div>訂單狀態:&nbsp;{{ orderMap }}</div>
                    <div>提問時間:&nbsp;{{ nowTime.substring(0,4)-1911+nowTime.replace(/\//g, '-').substring(4) }}</div>
                </div>
                <label for="content" class="form-label">內容說明</label>
                <textarea id="content" v-model="content" placeholder="輸入內容"></textarea>
                <div class="g-recaptcha mb-2 mt-2">
                    <div class="input-group">
                        <input type="text" autocomplete="off" class="form-control" alt="請輸入圖形驗證碼" title="請輸入圖形驗證碼" placeholder="請輸入圖形驗證碼" v-model="checkCode" />
                        <img class="captchaImage" :src="'/captcha/img/' + sessId" />
                        <button class="btn btn-primary" type="button" alt="重新取得驗證碼" title="重新取得驗證碼" @click="reloadCaptcha"><i class="anticon anticon-reload"><svg viewBox="64 64 896 896" class="" data-icon="reload" width="1em" height="1em" fill="currentColor" aria-hidden="true" focusable="false"><path d="M909.1 209.3l-56.4 44.1C775.8 155.1 656.2 92 521.9 92 290 92 102.3 279.5 102 511.5 101.7 743.7 289.8 932 521.9 932c181.3 0 335.8-115 394.6-276.1 1.5-4.2-.7-8.9-4.9-10.3l-56.7-19.5a8 8 0 0 0-10.1 4.8c-1.8 5-3.8 10-5.9 14.9-17.3 41-42.1 77.8-73.7 109.4A344.77 344.77 0 0 1 655.9 829c-42.3 17.9-87.4 27-133.8 27-46.5 0-91.5-9.1-133.8-27A341.5 341.5 0 0 1 279 755.2a342.16 342.16 0 0 1-73.7-109.4c-17.9-42.4-27-87.4-27-133.9s9.1-91.5 27-133.9c17.3-41 42.1-77.8 73.7-109.4 31.6-31.6 68.4-56.4 109.3-73.8 42.3-17.9 87.4-27 133.8-27 46.5 0 91.5 9.1 133.8 27a341.5 341.5 0 0 1 109.3 73.8c9.9 9.9 19.2 20.4 27.8 31.4l-60.2 47a8 8 0 0 0 3 14.1l175.6 43c5 1.2 9.9-2.6 9.9-7.7l.8-180.9c-.1-6.6-7.8-10.3-13-6.2z"></path></svg></i></button>
                    </div>
                </div>
                <div class="row">
                    <div class="col-6">
                        <button type="button" class="w-100 btn btn-outline-primary" @click="resetForm">重新填寫</button>
                    </div>
                    <div class="col-6">
                        <button type="button" class="w-100 btn btn-primary fw-semibold" @click="caseSumbit">確認送出</button>
                    </div>
                </div>
            </div>
        </div>
    </LayoutWeb>
</template>
    
<script setup>
    import { inject, ref, onMounted} from 'vue';
    import LayoutWeb from "@/components/LayoutWeb.vue";
    import { useRoute} from 'vue-router';

    const route = useRoute();
    const shared = inject('shared');
    const axios = inject('axios');
    const token = inject('token');
    const isNetworkError = inject('isNetworkError');
    const showErrorMessage = inject('showErrorMessage');
    const showSuccessMessage = inject('showInfoMessage');

    //訂單狀態用
    const orderInformation = ref();
    const orderMap = ref('');//訂單狀態MAP
    const orderMapStatus = new Map([
        [100, '已取消'],
        [101, '未付款'],
        [102, '待付款'],
        [110, '已付款'],
        [115, '揀貨中'],
        [120, '配送中'],
        [121, '部分出貨'],
        [130, '已送達'],
        [131, '部分送達指定門市(待取貨)'],
        [190, '已取貨'],
        [191, '部分取貨'],
        [192, '未收貨退貨'],
        [200, '已取消'],
        [201, '退貨訂單成立'],
        [210, '已安排退貨物流'],
        [220, '退貨商品已收件(已簽收)'],
        [221, '部分退貨商品已收件(已簽收)'],
        [230, '退貨商品已返回倉庫'],
        [231, '退貨商品已返回倉庫'],
        [290, '完成確認'],
        [291, '部分完成'],
        [300, '已取消'],
        [301, '已成立'],
        [310, '已付款-理貨中'],
        [320, '已出貨'],
        [321, '部分出貨'],
        [330, '已送達指定門市(待取貨)'],
        [331, '部分送達指定門市(待取貨)'],
        [340, '完成(門市取貨 / 已送達指定地址)'],
        [341, '部分完成(門市取貨 / 已送達指定地址)'],
        [350, '退貨商品已收件(已簽收)'],
        [351, '部分退貨商品已收件(已簽收)'],
        [360, '退貨商品已返回倉庫'],
        [361, '部分退貨商品已返回倉庫'],
        [390, '已取貨'],
        [391, '退貨商品已確認'],
        [396, '已回收'],

    ])

    const nowTime = new Date().toLocaleString();
    //提問資訊
    const askDetail = ref({
        createOn:'',
        order:'',
        orderType:'',
        orderSource:'',
        shippingMethod:'',
        shippingFee:'',
        totalProductAmount:'',
        totalMilitaryPoints:''
    })
    const isShowAskDetail = ref(false);
    const checkOrder = ()=>{
        console.log("test");
        if(route.query.orderNo){
            askDetail.value.order = route.query.orderNo;
            console.log(askDetail.value.order);
            getOrderDetail(askDetail.value.order);
            isShowAskDetail.value = true;
        }
    }
    const getOrderDetail = async(orderNo)=>{
        try{
            const response = await axios.post('/api/public/orders/query/detail',{
                "apiToken":token,
                "orderNo":orderNo
            });
            console.log(response.data);
            if(response.data.success){
                orderInformation.value = response.data.data.order;
                askDetail.value.createOn = orderInformation.value.createdOn;
                askDetail.value.orderSource = orderInformation.value.orderSource == 1 ? '一般EC平台銷售訂單':'pos訂單';
                askDetail.value.shippingMethod = orderInformation.value.shippingMethod == 1?'門市取貨':'宅配至個人地址';
                askDetail.value.shippingFee = orderInformation.value.shippingFee;
                askDetail.value.totalProductAmount = orderInformation.value.totalProductAmount;
                askDetail.value.totalMilitaryPoints = orderInformation.value.totalMilitaryPoints;
                orderMap.value = orderMapStatus.get(orderInformation.value.orderStatus);

                switch (orderInformation.value.orderType) {
                    case 0 :
                        askDetail.value.orderType = '換貨訂單';
                        break;
                    case 1 :
                        askDetail.value.orderType = '一般軍品';
                        break;
                    case 2 :
                        askDetail.value.orderType = '量身軍品';
                        break;
                    case 3 :
                        askDetail.value.orderType = '預購軍品';
                        break;
                    case 4 :
                        askDetail.value.orderType = '一般商品';
                        break;
                    case 5 :
                        askDetail.value.orderType = '量身商品';
                        break;
                    case 6 :
                        askDetail.value.orderType = '預購商品';
                        break;
                }

                CCID.value = category.value.length > 0 ? category.value[0].id : '';
            }else{
                showErrorMessage(response.data.message)
            }
        }catch(error){
            if (!isNetworkError(error)) {
            console.error(' casesRecordAPI 請求失敗' + error);
            }
        }
    }
    onMounted(() => {
        memberDetail();
        fetchCategory();
        //判斷導頁過來時是否為訂單明細
        checkOrder();
        reloadCaptcha();
    });
    
    const reloadCaptcha = () => {
        axios.get('/captcha/gen/csAddCase').then(res => {   
            if(res.data.success) {
                sessId.value = res.data.sessId;
            }           
        }).catch(function (error) {
            if (!isNetworkError(error)) {
                console.log(error);
            }
        }).finally(function () {
        });
    }

    const back = () => {
        window.history.back();
    }

    const member = ref({});
    const memberDetail = async () => {
        member.value = shared.userInfo;
    }

    const category = ref([]);
    const fetchCategory = async () => {
        try{
            const caseCategoryGet = await axios.get('/api/public/case/caseCategory');
            category.value = caseCategoryGet.data;
        } catch (error){
            if (!isNetworkError(error)) {
                console.error('category API 請求失敗', error);
            }
        }
    }

    const CCID = ref('');
    const content = ref('');
    const sessId = ref("");
    const checkCode = ref("");

    const selectedFile = ref(null);
    
    const guestName = ref('');
    const guestSex = ref('');
    const guestPhone = ref('');
    const guestEmail = ref('');

    const isRun = ref(false);
    
    const resetForm = () => {
        CCID.value = '';
        content.value = '';
        checkCode.value = '';
    };

    const caseSumbit = async () => {
        if(isRun.value){
            return;
        }
        isRun.value = true;
        
        if (!CCID.value) {
            showErrorMessage("請選擇服務類型");
        } else if (!content.value.trim()) {
            showErrorMessage("請輸入內容說明");
        } else if(checkCode.value == "") {
            showErrorMessage("請輸入圖形驗證碼");
        } else {
            try {
                let sexId = 0;
                if (member.value.sex == "男" || guestSex == "man"){
                    sexId = 1;
                } else if (member.value.sex == "女" || guestSex == "lady") {
                    sexId = 2;
                }
    
                const caseFormData = new FormData();
    
                if (selectedFile.value) {
                    const fileblob = new Blob([selectedFile.value], {type: selectedFile.value.type});
                    caseFormData.append("AttachFiles", fileblob);
                }
    
                if (token) {
                    caseFormData.append('ApiToken', token);
                    caseFormData.append("CustomerName", member.value.userName);
                    caseFormData.append("Identity", member.value.memberType);
                    caseFormData.append("CellPhone", member.value.phoneNumber);
                    caseFormData.append("Email", member.value.email);
                } else {
                    caseFormData.append("CustomerName", guestName.value);
                    caseFormData.append("Identity", "訪客");
                    caseFormData.append("CellPhone", guestPhone.value);
                    caseFormData.append("Email", guestEmail.value);
                }

                if(askDetail.value.order){
                    caseFormData.append("RelatedOrderNo", askDetail.value.order);
                }

                caseFormData.append("Sex", sexId);
                caseFormData.append("CS_CCId", String(CCID.value));
                if(route.query.orderNo){
                    caseFormData.append("Content", content.value+`\n\n\n參考資料:\n訂單編號:${askDetail.value.order}\n成立時間:${askDetail.value.createOn.substring(0,4)-1911+askDetail.value.createOn.replace('T',' ').substring(4,19)}
                    \n訂單類型:${askDetail.value.orderType}\n訂單來源:${askDetail.value.orderSource}\n配送方式:${askDetail.value.shippingMethod}
                    \n總自付金額:${askDetail.value.totalProductAmount - askDetail.value.totalMilitaryPoints + askDetail.value.shippingFee}
                    \n使用核配額度:${askDetail.value.totalMilitaryPoints}\n訂單狀態:${orderMap.value || ''}\n提問時間:${ nowTime.substring(0,4)-1911+nowTime.replace(/\//g, '-').substring(4) }`);
                } else {
                    caseFormData.append("Content", content.value);
                }
                
                caseFormData.append("SessId", sessId.value);
                caseFormData.append("CheckCode", checkCode.value);
                
                await axios.post("/api/public/case/createCase", caseFormData)
                .then((response) => {
                    if (response.data.success) {
                        showSuccessMessage(response.data.message, () => {}, function(){
                            back();
                        });
                    } else {
                        showErrorMessage(response.data.message);
                    }
                });
            } catch (error) {
                if (!isNetworkError(error)) {
                    console.error('caseSumbit API 請求失敗', error);
                    showErrorMessage("目前無法查詢到資料，請稍後再試，或請聯繫客服");
                }
            }
        }
        isRun.value = false;
    }
</script>

<style scoped>
.form-body {
    background-color: white;
    padding: 1rem 2rem;
}
.form-label {
    font-weight: bolder;
}
textarea {
  width: 100%;
  height: 150px;
  padding: 12px 20px;
  box-sizing: border-box;
  border: 2px solid #ccc;
  border-radius: 4px;
  font-size: 16px;
  resize: none;
}
</style>