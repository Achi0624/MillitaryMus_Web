<template>
	<LayoutWeb :active="4" pageTitle="服務據點" :showGoBack="true">
		<div class="page">
			<div class="row mx-0">
				<div class="col p-0">
					<ul class="nav nav-tabs" id="myTab" role="tablist">
						<!-- 實體門市 -->
						<li class="nav-item px-2" role="physicalChannel-1" style="width:25%;">
							<button class="nav-link active detail px-1" id="detail-tab" data-bs-toggle="tab" type="button" @click="setActiveTab('physicalChannel-1')">實體門市</button>
						</li>
						<!-- 服務據點 -->
						<li class="nav-item px-2" role="physicalChannel-2" style="width:25%;">
							<button class="nav-link detail px-1" id="specification-tab" data-bs-toggle="tab" type="button" @click="setActiveTab('physicalChannel-2')">服務據點</button>
						</li>
						<!-- 量製據點 -->
						<li class="nav-item px-2" role="physicalChannel-3" style="width:25%;">
							<button class="nav-link detail px-1" id="returned-tab" data-bs-toggle="tab" type="button" @click="setActiveTab('physicalChannel-3')">量製據點</button>
						</li>
						<!-- 國軍營區 -->
						<!-- <li class="nav-item px-2" role="physicalChannel-4" style="width:25%;">
							<button class="nav-link detail px-1" id="returned-tab" data-bs-toggle="tab" type="button" @click="setActiveTab('physicalChannel-4')">國軍營區</button>
						</li> -->
					</ul>
				</div>
			</div>
			<div id="myTabContent">
				<!-- 實體門市 -->
				<div v-if="showPhysicalStoreList">
					<div v-for="(pc, index) in physicalStoreList" :key="index">
						<div class="row mx-3 px-0 pt-3 pb-3 border-line">
							<div class="col-10 px-0 fw-bold">
								<span>{{ pc.pC_Name }}</span>
							</div>
							<div class="col-2 px-0 text-center">
								<img v-if="!physicalStoreOpen[pc.id]" src="@/assets/img/icon/plus.png" class="img-plus-minus" @click="physicalChannelChange(pc.id)" />
								<img v-if="physicalStoreOpen[pc.id]" src="@/assets/img/icon/minus.png" class="img-plus-minus" @click="physicalChannelChange(pc.id)" />
							</div>
						</div>
						<div v-if="physicalStoreOpen[pc.id]" class="row mx-0 px-0 pt-3">
							<div class="row mx-0 px-3 d-flex align-items-center" v-if="pc.pC_Type === '1'">
								<table class="table table-bordered">
									<thead>
										<tr>
											<th scope="col" class="serviceItem-true">銷售</th>
											<th scope="col" class="serviceItem-true">取貨</th>
											<th scope="col" class="serviceItem-true">退貨</th>
											<th scope="col" class="serviceItem-true">量身</th>
											<th scope="col" class="serviceItem-true">修改</th>
										</tr>
									</thead>
									<tbody>
										<tr>
											<td class="serviceItem-false">{{ pc.serviceItem1 ? 'V' : '' }}</td>
											<td class="serviceItem-false">{{ pc.serviceItem3 ? 'V' : '' }}</td>
											<td class="serviceItem-false">{{ pc.serviceItem5 ? 'V' : '' }}</td>
											<td class="serviceItem-false">{{ pc.serviceItem2 ? 'V' : '' }}</td>
											<td class="serviceItem-false">{{ pc.serviceItem2 ? 'V' : '' }}</td>
										</tr>
									</tbody>
								</table>
							</div>
							<!-- 服務時間 -->
							<div class="px-3 store-sub-title">
								<span>服務時間</span>
							</div>
							<div class="px-3">
								<span>{{ pc.pcsosDesc }}</span>
							</div>
							<!-- 門市資訊 -->
							<div class="px-3 mt-3 store-sub-title">
								<span>聯絡資訊</span>
							</div>
							<div class="px-3">
								<img class="img-type" src="@/assets/img/icon/phone.svg">
								<span class="ms-2">{{ pc.phone }}</span>
							</div>
							<div class="px-3">
								<img class="img-type" src="@/assets/img/icon/landmark.svg">
								<a :href="pc.link" class="font-orange ms-2" target="_blank">{{ pc.address }}</a>
							</div>
							<!-- 門市公告 -->
							<div class="row col-12 mx-0 px-0 d-flex align-items-center" v-if="pc.displayMemo">
								<div class="col-12 px-0 align-items-center" v-html="pc.displayMemo"></div>
							</div>
						</div>
					</div>
				</div>
				<!-- 服務據點 -->
				<div v-if="showServiceSiteByCity">
					<StoreListComponent :storeList="serviceSiteByCity"></StoreListComponent>
				</div>
				<!-- 量製據點 -->
				<div v-if="showTailoringSiteByCity">
					<StoreListComponent :storeList="tailoringSiteByCity"></StoreListComponent>
				</div>
				<!-- 國軍營區 -->
				<!-- <div v-if="showMilitaryAreaByCity">
					<StoreListComponent :storeList="militaryAreaByCity"></StoreListComponent>
				</div> -->
			</div>
		</div>
	</LayoutWeb>
</template>

<script setup>
import { inject, ref, onMounted } from 'vue';
import LayoutWeb from '@/components/LayoutWeb.vue';
import StoreListComponent from '@/components/StoreListComponent.vue';

const showErrorMessage = inject('showErrorMessage');
const axios = inject('axios');
const loading = ref(false);
const querying = ref(false);
const isNetworkError = inject('isNetworkError');

const physicalStoreList = ref([]);     // pC_Type == 1
const serviceSiteByCity = ref([]);     // pC_Type == 2
const tailoringSiteByCity = ref([]);   // pC_Type == 3
// const militaryAreaByCity = ref([]);    // pC_Type == 4
const showPhysicalStoreList = ref(true);
const showServiceSiteByCity = ref(false);
const showTailoringSiteByCity = ref(false);
const showMilitaryAreaByCity = ref(false);
const physicalStoreOpen = ref({});

const getCityList = async () => {
	axios.get('/api/public/measure/cityPhysicalChannel').then(res => {
		if (res.data.success) {
		const list = res.data.list;

		const cityMap = (cityItem) => {
			const cityName = cityItem.city?.value || '未知縣市';

			for (const pc of cityItem.pcDetailList) {
				const type = Number(pc.pC_Type);
				pc.pcsosDesc = getOpenWeekRange(pc.pcsos);
				if (type === 1) {
					physicalStoreList.value.push(pc);
					physicalStoreOpen[pc.id] = false;

					let found = tailoringSiteByCity.value.find(c => c.city.value === cityName);
					if (!found) {
						found = { city: cityItem.city, pcList: [] };
						tailoringSiteByCity.value.push(found);
					}
					found.pcList.push(pc);
				} else if (type === 2) {
					let found = serviceSiteByCity.value.find(c => c.city.value === cityName);

					if (!found) {
						found = { city: cityItem.city, pcList: [] };
						serviceSiteByCity.value.push(found);
					}
					found.pcList.push(pc);
				} 
				// else if (type === 3) {
				// 	let found = tailoringSiteByCity.value.find(c => c.city.value === cityName);
				// 	if (!found) {
				// 		found = { city: cityItem.city, pcList: [] };
				// 		tailoringSiteByCity.value.push(found);
				// 	}
				// 	found.pcList.push(pc);
				// } else if (type === 4) {
				// 	let found = militaryAreaByCity.value.find(c => c.city.value === cityName);
				// 	if (!found) {
				// 		found = { city: cityItem.city, pcList: [] };
				// 		militaryAreaByCity.value.push(found);
				// 	}
				// 	found.pcList.push(pc);
				// }
			}
		};

		for (let city of list) {
			if (city.pcDetailList && city.pcDetailList.length > 0) {
				cityMap(city);
			}
		}

		} else {
			showErrorMessage(res.data.message);
		}
	}).catch(error => {
		if (!isNetworkError(error)) {
			console.log(error);
		}
	}).finally(() => {
		loading.value = false;
		querying.value = false;
	});
};


//門市展開
const physicalChannelChange = (id)=> {
	if(physicalStoreOpen.value[id] == false){
		for(let key in physicalStoreOpen.value){
			physicalStoreOpen.value[key] = false;
		}
		physicalStoreOpen.value[id] = true;
	} else {
		physicalStoreOpen.value[id] = false;
	}
}

//通路類型切換
function setActiveTab(tabName) {
	showPhysicalStoreList.value = tabName === 'physicalChannel-1';
	showServiceSiteByCity.value = tabName === 'physicalChannel-2';
	showTailoringSiteByCity.value = tabName === 'physicalChannel-3';
	showMilitaryAreaByCity.value = tabName === 'physicalChannel-4';
}

function getOpenWeekRange(pcsos) {
  const weekMap = {
    1: '週一',
    2: '週二',
    3: '週三',
    4: '週四',
    5: '週五',
    6: '週六',
    7: '週日'
  };

  const groups = [];

  // 排序後逐一分組
  const sorted = [...pcsos]
    .filter(p => p.openingTime && p.closingTime)
    .sort((a, b) => Number(a.openWeek) - Number(b.openWeek));

  let temp = [];

  for (let i = 0; i < sorted.length; i++) {
    const curr = sorted[i];
    const prev = temp[temp.length - 1];

    if (!prev) {
      temp.push(curr);
      continue;
    }

    const isConsecutive = Number(curr.openWeek) === Number(prev.openWeek) + 1;
    const sameTime = curr.openingTime === prev.openingTime && curr.closingTime === prev.closingTime;

    if (isConsecutive && sameTime) {
      temp.push(curr);
    } else {
      groups.push([...temp]);
      temp = [curr];
    }
  }

  if (temp.length) groups.push([...temp]);

  // 建立結果字串
  return groups.map(group => {
    const start = weekMap[group[0].openWeek];
    const end = weekMap[group[group.length - 1].openWeek];
    const time = `${group[0].openingTime}~${group[0].closingTime}`;
    return (start === end ? `${start} ${time}` : `${start}～${end} ${time}`);
  }).join('，');
}

onMounted(() => {
	getCityList();
});
</script>

<style scoped>
.border-line{
	border-bottom: 1px solid #E2E8F0 ;
}

.img-plus-minus{
	width: 26px;
	height: 26px;
}

.img-type{
	width: 20px;
	height: 20px;
}

.font-orange {
	color: #F7931E;
}

.serviceItem-true {
	color: #FFF;
	background-color: #4C9C95;
	text-align: center;
}
.serviceItem-false {
	color: #4C9C95;
	background-color: #FFF;
	text-align: center;
}

.nav-tabs {
	border: none;
	display: flex;
	justify-content: space-between;
	width: 100%;
}

.nav-tabs .nav-item {
flex: 1;
text-align: center;
}

.nav-tabs .nav-link {
	width: 100%;
	text-align: center;
	font-size: 16px;
	font-weight: 600;
	font-style: "Semi Bold";
	border-top: none;
	border-left: none;
	border-right: none;
	border-bottom: none;
	color: #323232;
}

.nav-tabs .nav-link.active{
	color: #323232;
	border-bottom: 4px solid #00B499;
}

.store-sub-title{
	font-size: 16px;
	font-weight: 600;
	font-style: "Semi Bold";
	color: #323232;
}
</style>