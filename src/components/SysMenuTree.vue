<script setup>
import { defineProps } from "vue";

defineProps({
	subNodes: Array,
	functions: Array,
	layer: Number,
	addModal: Function, 
	editModal: Function,
	deleteModal: Function,
	changeSort: Function,
})
</script>

<template>
<div class="col-12 p-0">
	<div v-for="(node, index) in subNodes" :key="node.sort">
		<div class="menu-bar menu-option menu-border row mx-0 align-items-center" >
			<div class="col-8 p-0 " >
				<span :style="node.parentId == null ? 'margin-left: 10px;' : 'margin-left: '+(10+20*layer)+'px;'">
					<img v-if="node.parentId != null" alt="" class="mb-2 belong-img" src="@/assets/img/icon/Belong.png"/>
					{{node.name}}
				</span>
			</div>
			<div class="col-2 p-0 menu-border-left menu-border-right">
				<div v-if="node.type == 0" type="button" class="btn p-0" @click="addModal(node)">
					<img alt="新增" class="clickable" src="@/assets/img/icon/NewMenu.png"/>
				</div>
				<div type="button" class="btn p-0" @click="editModal(node)">
					<img alt="編輯" class="clickable" src="@/assets/img/icon/EditMenu.png"/>
				</div>
				<div type="button" class="btn p-0">
					<img alt="刪除" class="clickable" @click="deleteModal(node, '目錄')" src="@/assets/img/icon/Delete.png"/>
				</div>
			</div>
			<div class="col-2 p-0 ">
				<div v-if="index != 0" type="button" class="btn p-0" @click="changeSort(node, 3)">
					<img alt="排序上升Top" class="clickable" src="@/assets/img/icon/CaretUpTop.png"/>
				</div>
				<div v-if="index != 0" type="button" class="btn p-0" @click="changeSort(node, 1)">
					<img alt="排序上升" class="clickable" src="@/assets/img/icon/CaretUp.png"/>
				</div>
				<div v-if="index != subNodes.length-1" type="button" class="btn p-0" @click="changeSort(node, 2)">
					<img alt="排序下降" class="clickable" src="@/assets/img/icon/CaretDown.png"/>
				</div>
				<div v-if="index != subNodes.length-1" type="button" class="btn p-0" @click="changeSort(node, 4)">
					<img alt="排序下降Bottom" class="clickable" src="@/assets/img/icon/CaretDownBottom.png"/>
				</div>
			</div>
		</div>
		<div v-if="node.isOpen && node.type == 0">
			<SysMenuTree :subNodes="node.subNodes" :layer="layer+1" :functions="functions" :addModal="addModal" :editModal="editModal" :deleteModal="deleteModal" :changeSort="changeSort"/>
		</div>
	</div>
</div>

</template>

<style scoped>
.menu-bar {
	background-color: #FFFFFF;
}
.menu-shadow {
	box-shadow: 2px 2px 2px rgba(0, 0, 0, 0.3);
}
.menu-option {
	font-family: Noto Sans;
	font-size: 18px;
	font-weight:bold;
	line-height: 22px;
	letter-spacing: 0em;
	text-align: left;
	color: #1C1C1C;
}
.menu-border {
	border: 1px solid #C4C4C4;
}
.menu-border-left {
	border-left: 1px solid #C4C4C4;
}

.menu-border-right {
	border-right: 1px solid #C4C4C4;
}
.menu-option:focus, .menu-option:hover {
    color: #1C1C1C;
    text-decoration: none;
    background-color: #D1EBFA;
}
.belong-img {
	width: 25px; 
	height: 25px;
}
</style>