<template>
	<LayoutWeb pageTitle="常見問題" :showGoBack="true" :goBackRoute="{ name: 'main' }">
		<div class="page">
			<div class="row mx-0 faqSelect">
				<div class="col px-3">
					<input v-model="searchKeywordWait" class="form-control input-text font font-size-13pt font-bold" placeholder="搜尋問題">
				</div>
				<div class="col-auto px-0 text-center faq-search-btn-margin">
					<div class="px-1 mt-1" style="border-left: 2px solid #C4C4C4;">
						<img class="search-btn-img" alt="search" src="@/assets/img/navy/search.png" @click="searchFaq(searchKeywordWait)"/>
					</div>
				</div>
			</div>
			<div class="accordion mx-3" id="accordionExample">
				<div class="accordion-item my-2 accordion-category" v-for="Category in faqCategory" :key="Category.id" >
					<h2 class="accordion-header" :id="'categoryHeading' + Category.id">
						<button 
							class="accordion-button custom-accordion-button blue-text accordion-category"
							:class="[faqCmap[Category.id] ? 'bak-minus' : 'bak-plus', faqCmap[Category.id] ? '' : 'collapsed']"
							type="button"
							role="button"
							:aria-expanded="faqCmap[Category.id] ? 'true' : 'false'"
							:aria-controls="'categoryCollapse' + Category.id"
							@click="changeCmapStatus(Category.id)"
						>
							{{ Category.name }}
						</button>
					</h2>
					<div
						:id="'categoryCollapse' + Category.id"
						class="accordion-collapse collapse"
						:aria-labelledby="'categoryHeading' + Category.id"
						:class="faqCmap[Category.id] ? 'show' : ''"
					>
						<div class="accordion-body py-0">
							<div class="accordion" :id="'categoryInnerAccordion' + Category.id">
								<div class="accordion-item accordion-question" v-for="(item, key) in getQuestionsByCategory(Category.id)" :key="key">
									<h2 class="accordion-header line-bottom" :id="'heading' + item.id" v-show="matchesSearch(item)">
										<button
											class="accordion-button custom-accordion-button"
											:class="[faqImap[item.id] ? 'bak-minus' : 'bak-plus', faqImap[item.id] ? '' : 'collapsed']"
											type="button"
											role="button"
											:aria-expanded="faqImap[item.id] ? 'true' : 'false'"
											:aria-controls="'collapse' + item.id"
											style="padding-top: 1rem; padding-bottom: 1rem;"
											@click="changeImapStatus(item.id)"
										>
											<span class="blue-text">Q{{ key+1 }}</span>
											<span class="font font-size-13pt font-bold">{{ item.name }}</span>
										</button>
									</h2>
									<div
										:id="'collapse' + item.id"
										class="accordion-collapse collapse font font-size-13pt"
										:aria-labelledby="'heading' + item.id"
										:class="faqImap[item.id] ? 'show' : ''"
									>
										<div class="accordion-body" v-html="item.content" v-show="matchesSearch(item)"></div>
									</div>
								</div>
							</div>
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

const isNetworkError = inject('isNetworkError');
const axios = inject('axios');

const faqItems = ref([]);
const faqCategory = ref([]);
const faqCmap = ref({});
const faqImap = ref({});

const fetchFaqList = async () => {
	try {
		const response = await axios.get('/api/public/faq-items');
		faqItems.value = response.data.faqITemDetails;
		faqCategory.value = response.data.faqCategoryDetails;
		const cmap = {};
		const imap = {};
		faqCategory.value.forEach(x => { cmap[x.id] = false; });
		faqItems.value.forEach(x => { imap[x.id] = false; });
		faqCmap.value = cmap;
		faqImap.value = imap;
	} catch (error) {
		if (!isNetworkError(error)) {
			console.error(' fetchFaqList API 請求失敗' + error);
		}
	}
};

const changeCmapStatus = (id) => {
	faqCmap.value[id] = !faqCmap.value[id];
};

const changeImapStatus = (id) => {
	faqImap.value[id] = !faqImap.value[id];
};

const getQuestionsByCategory = (categoryId) => {
	return faqItems.value.filter(item => item.categoryId === categoryId);
};

const searchKeyword = ref('');
const searchKeywordWait = ref('');

const matchesSearch = (item) => {
	const keyword = searchKeyword.value.toLowerCase();
	const itemName = item.name.toLowerCase();
	const itemContent = item.content.toLowerCase();
	return itemName.includes(keyword) || itemContent.includes(keyword);
};

const searchFaq = (keyword) => {
	searchKeyword.value = keyword;
};

onMounted(() => {
	fetchFaqList();
});
</script>

<style scoped>
.faqItem{
	border-bottom: 1px solid #666;
	border-top: 1px solid #666;
	font-size: 18px;
	padding: 1rem;
}
.faqSelect {
	height: 4rem;
    padding-bottom: 20px;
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
.bak-plus::after {
    background-image: url("@/assets/img/navy/plus.png");
	transition: var(--bs-accordion-btn-icon-transition);
}
.bak-minus::after {
    background-image: url("@/assets/img/navy/minus.png");
	transition: var(--bs-accordion-btn-icon-transition);
}
.accordion-category {
	border-radius: var(--bs-accordion-border-radius);
}

.accordion-question {
	border: 0;
}

.blue-text {
	color: #2B897B; 
	font-weight: bold; 
	font-size: 14pt;
}
.line-bottom {
	border-bottom: 1px solid #dee2e6;
}

.faq-search-btn-margin {
    margin-left: -60px;
}
</style>
