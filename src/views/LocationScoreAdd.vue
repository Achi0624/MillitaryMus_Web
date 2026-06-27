<template>
    <LayoutWeb :active="4" pageTitle="門市體驗" :showGoBack="true">
        <div class="page">
            <div class="px-3 py-3 mb-2 bg-white">
                <div class="row mx-0 mb-3">
                    <div class="col-12 p-0 t16b">
                        <span style="color: #FD5D5DE5">*</span>門市
                    </div>
                    <div class="col-12 p-0">
                        <select name="location" id="location" class="form-select" v-model="form.PC_Id">
                            <option value="">請選擇門市</option>

                            <optgroup
                                v-for="grp in groupedPC"
                                :key="grp.type"
                                :label="grp.typeName"
                            >
                                <option
                                v-for="s in grp.stores"
                                :key="s.id"
                                :value="s.id"
                                >
                                {{ s.pC_Name }}
                                </option>
                            </optgroup>
                        </select>
                    </div>
                </div>
                <div class="row mx-0 align-items">
                    <div class="col-3 p-0 t16b">
                        <span style="color: #FD5D5DE5">*</span>體驗評價
                    </div>
                    <div class="col-7 p-0">
                        <ScoreActionView :score="form.score" @updateScore="updateProductScore($event)" />
                    </div>
                </div>
                <div class="row mx-0 my-2">
                    <textarea class="form-control" cols="5" rows="5" placeholder="輸入內容(選填)" v-model="form.scoreReason" maxlength="500"></textarea>
                </div>
                <div class="g-recaptcha mb-2 mt-2">
                    <div class="input-group">
                        <input type="text" autocomplete="off" class="form-control" alt="請輸入圖形驗證碼" title="請輸入圖形驗證碼" placeholder="請輸入圖形驗證碼" v-model="form.checkCode" />
                        <img class="captchaImage" :src="'/captcha/img/' + sessId" />
                        <button class="btn btn-primary" type="button" alt="重新取得驗證碼" title="重新取得驗證碼" @click="reloadCaptcha"><i class="anticon anticon-reload"><svg viewBox="64 64 896 896" class="" data-icon="reload" width="1em" height="1em" fill="currentColor" aria-hidden="true" focusable="false"><path d="M909.1 209.3l-56.4 44.1C775.8 155.1 656.2 92 521.9 92 290 92 102.3 279.5 102 511.5 101.7 743.7 289.8 932 521.9 932c181.3 0 335.8-115 394.6-276.1 1.5-4.2-.7-8.9-4.9-10.3l-56.7-19.5a8 8 0 0 0-10.1 4.8c-1.8 5-3.8 10-5.9 14.9-17.3 41-42.1 77.8-73.7 109.4A344.77 344.77 0 0 1 655.9 829c-42.3 17.9-87.4 27-133.8 27-46.5 0-91.5-9.1-133.8-27A341.5 341.5 0 0 1 279 755.2a342.16 342.16 0 0 1-73.7-109.4c-17.9-42.4-27-87.4-27-133.9s9.1-91.5 27-133.9c17.3-41 42.1-77.8 73.7-109.4 31.6-31.6 68.4-56.4 109.3-73.8 42.3-17.9 87.4-27 133.8-27 46.5 0 91.5 9.1 133.8 27a341.5 341.5 0 0 1 109.3 73.8c9.9 9.9 19.2 20.4 27.8 31.4l-60.2 47a8 8 0 0 0 3 14.1l175.6 43c5 1.2 9.9-2.6 9.9-7.7l.8-180.9c-.1-6.6-7.8-10.3-13-6.2z"></path></svg></i></button>
                    </div>
                </div>
                <div class="row mx-0">
                    <div class="col-6 px-0">
                        <button type="button" class="w-100 btn btn-outline-primary" @click="reset">重新填寫</button>
                    </div>
                    <div class="col-6 ps-2 pe-0">
                        <button type="button" class="w-100 btn btn-primary fw-semibold" @click="save">確認送出</button>
                    </div>
                </div>
            </div>
            <div class="border col p-1 bg-white" v-for="(value, key) in ueList" :key="key">
                <div class="row mx-0">
                    <div class="col-8 align-items d-flex">
                        <div class="people"></div>
                        <span class="t16b">{{ value.nickname }}</span>
                    </div>
                    <div class="col-4 align-items d-flex">
                        <span class="t14t">{{  momentFormatMinguo(value.createOn, 'YYYY/MM/DD HH:mm')  }}</span>
                    </div>
                </div>
                <div class="row mx-0 px-3 t16b">
                    {{ value.pC_Name }}
                </div>
                <div class="row mx-0 px-3 py-2">
                    <ScoreView :score="value.score" :isSizeL="false"></ScoreView>
                </div>
                <div class="row mx-0 mb-1 px-3">
                    <div class="wrap-text">
                        {{ value.scoreReason }}
                    </div>
                </div>
            </div>
        </div>
    </LayoutWeb>
</template>

<script setup>
import { inject , ref , onMounted} from 'vue';
import LayoutWeb from '@/components/LayoutWeb.vue';
import ScoreActionView from '@/components/ScoreActionView.vue';
import ScoreView from '@/components/ScoreView.vue';
import { useRouter } from 'vue-router';
import axios from 'axios'; 
import { deepCopy, isBlank, momentFormatMinguo } from '@/assets/js/common';
import { computed } from 'vue';

const showSuccessMessage = inject('showInfoMessage');
const showErrorMessage = inject('showErrorMessage');
const isNetworkError = inject('isNetworkError');
const router = useRouter();
const token = inject('token');

const appScore = {
    UserExperienceType: '2',
    apiToken: token,
    score: 0,
    scoreReason: '',
    checkCode: '',
    sessId: '',
    PC_Id: ''
};

const form = ref(deepCopy(appScore));
const sessId = ref("");
const pcList = ref([]);
const ueList = ref([]);

// 類別名稱 map（若 API 有回 pcTypes，就用它建立；否則 fallback）
const pcTypeNameMap = ref({
  '1': '實體門市',
  '2': '服務據點',
  '3': '量製據點',
  '4': '國軍營區',
  '5': '其他國軍合作通路',
})

// 類別排序：先 1,2,3，再其他（照數字升冪）
const typeOrder = ['1', '2', '3']
const sortType = (a, b) => {
  const ia = typeOrder.indexOf(a)
  const ib = typeOrder.indexOf(b)
  if (ia !== -1 || ib !== -1) {
    if (ia === -1) return 1
    if (ib === -1) return -1
    return ia - ib
  }
  return Number(a) - Number(b)
}

const query = async () => {
    let data = {
    apiToken: token,
    userExperienceType: "2"
    }
    const res = await axios.post('/api/public/member/experience/query', data);
    //console.log(res.data);
    if (res.data.success){
        ueList.value = res.data.data;
    } else {
        showErrorMessage("系統忙碌中，請稍後再試");
    }
}

// 取得門市清單
const fetchPCList = async () => {
  try {
    const { data } = await axios.get('/api/public/measure/physicalChannel')
    pcList.value = data.pc || []

    // 如果有回 pcTypes，就更新名稱 map（更安全）
    if (Array.isArray(data.pcTypes)) {
      const m = {}
      data.pcTypes.forEach(t => { m[String(t.value)] = t.name })
      Object.assign(pcTypeNameMap.value, m)
    }
    console.log('fetchPCList', pcList.value)
  } catch (error) {
    console.log('fetchPCList API error : ', error)
  }
}

const groupedPC = computed(() => {
  const groups = {}
  for (const s of pcList.value) {
    const t = String(s.pC_Type ?? '')
    if (!groups[t]) groups[t] = []
    groups[t].push(s)
  }
  // 類別順序
  const sortedTypeKeys = Object.keys(groups).sort(sortType)
  // 每組內店名照字母（可改成 storeNo 或其他）
  sortedTypeKeys.forEach(k => {
    groups[k].sort((a, b) => a.pC_Name.localeCompare(b.pC_Name, 'zh-Hant'))
  })

  return sortedTypeKeys.map(typeKey => ({
    type: typeKey,
    typeName: pcTypeNameMap.value[typeKey] ?? `類別 ${typeKey}`,
    stores: groups[typeKey],
  }))
})


const updateProductScore = (newScore) => {
    form.value.score = newScore; // 更新主畫面資料
};

const reloadCaptcha = () => {
    axios.get('/captcha/gen/userAdd').then(res => {   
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

const reset = () => {
    form.value = deepCopy(appScore);
}

const save = async () => {
    //console.log("appScore", form.value);

    let errItem = [];
    if(isBlank(form.value.PC_Id)){
        errItem.push('請選擇門市');
    }
    if(isBlank(form.value.score)){
        errItem.push('請選擇體驗評價');
    }
    if(isBlank(form.value.checkCode)){
        errItem.push('請輸入驗證碼');
    }
    //console.log(errItem)
    if (errItem.length > 0) {
        showErrorMessage(errItem.join('\n'));
        return;
    }

    form.value.sessId = sessId.value;

    const res = await axios.post('/api/public/member/experience/Save', form.value);
    //console.log("save res:", res);
    if (res.data.success) {
        showSuccessMessage("感謝您的評價！", null, () => {
            router.push({
                name: "sysUser", 
            });
        });
    } else {
        showErrorMessage(res.data.message);
    }
}

onMounted(()=>{
    reloadCaptcha();
    fetchPCList();
    query();
});
</script>

<style scoped>
.people {
    width: 32px;
    height: 32px;
}

.t14t {
    font-size: 14px;
    font-weight: 400;
    color: #8F8F8F;
}

.t16b {
    font-size: 16px;
    font-weight: 600;
    color: #20232A;
}

.align-items {
	align-items: center; /* 垂直居中 */
}
</style>