<template>
<div>
	<div v-for="(node, index) in menuList" :key="index">
		<div class="menu-body" @click="toggleCollection(index)">
			<div class="menu-collection">
				{{node.MenuName}}
				<img v-if="!collectionOpen[index]" src="@/assets/img/icon/plus.png" class="collection-icon" />
				<img v-if="collectionOpen[index]" src="@/assets/img/icon/minus.png" class="collection-icon" />
			</div>
		</div>
		<div v-if="collectionOpen[index]" class="row mx-0">
			<div v-for="(child, childIndex) in node.ChildItems" :key="childIndex" class="col-6 collection-link" @click="goList(child.MenuId)">
				{{child.MenuName}}
			</div>
		</div>
	</div>
</div>
</template>

<script setup>
import { ref, inject, defineProps } from "vue";
import { getDevicePlatform } from '@/assets/js/common.js';

const router = inject('router');

defineProps({
	menuList: Array
});

const collectionOpen = ref({});
const toggleCollection = function(index) {
	if (collectionOpen.value[index]) {
		collectionOpen.value[index] = false;
	} else {
		collectionOpen.value[index] = true;
	}
};

const goList = (categoryId) => {
	console.log("---- goList categoryId: " + categoryId);
	let routeUrl = router.resolve({
		name: 'ProductList',
		params : { categoryId: categoryId }
	});
	
	window.open(routeUrl.href, '_self');
	
	var checkDeviceResult = getDevicePlatform();
	console.log("-- checkDeviceResult: " + checkDeviceResult);
	if (checkDeviceResult == "android") {
		if (window.armyECApp != null) {
			window.armyECApp.reqDevReload();
		} else {
			window.location.reload();
		}
	} else {
		window.location.reload();
	}
};
</script>

<style scoped>
.menu-body {
	padding: 1rem;
	border-bottom: 1px solid #dee2e6;
	background: #ffffff;
	cursor: pointer;
}

.menu-collection {
	position: relative;
}

.menu-collection .collection-icon {
	position: absolute;
	top: 0;
	right: 0;
	width: 26px;
	height: 26px;
}

.collection-link {
	background-color: #ffffff;
	cursor: pointer;
	color: inherit;
	padding: 1rem 1rem 1rem 2rem;
	border: 0.5px solid lightgray;
}
</style>