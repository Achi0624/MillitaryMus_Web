<template>
<div class="d-flex justify-content-end">
	<div class="me-2 align-self-center">共 {{ numeralFormat(totalCount) }} 筆資料，共 {{ numeralFormat(totalPage) }} 頁</div>
	<div class="align-self-center">
		<ul class="mb-0 pagination">
			<li class="page-item" :class="{ disabled : totalPage == 0 || page == 1 }">
				<a class="page-link clickable" @click="func(1)">最前頁</a>
			</li>
			<li class="page-item" :class="{ disabled : totalPage == 0 || page == 1 }">
				<a class="page-link clickable" @click="func(page - 1)">上一頁</a>
			</li>
			<li class="page-item" :class="{active : page == n}" v-for="n in list" :key="n" @click="func(n)">
				<a class="page-link clickable">{{ n }}</a>
			</li>
			<li class="page-item" :class="{ disabled : totalPage == 0 || page == totalPage }">
				<a class="page-link clickable" @click="func(page + 1)">下一頁</a>
			</li>
			<li class="page-item" :class="{ disabled : totalPage == 0 || page == totalPage }">
				<a class="page-link clickable" @click="func(totalPage)">最末頁</a>
			</li>
		</ul>
	</div>
</div>
</template>

<script>
export default {
	name: 'PageBar',
	props: ['page', 'pageSize', 'totalCount', 'totalPage', 'func'],
	data() {
		return {
			pb: 9,
			list: [1]
		};
	},
	mounted() {
		if (!isNaN(this.pageSize)) {
			this.pb = parseInt(this.pageSize);
		}
	},
	watch: {
		page: function() {
			this.convertPageBar();
		},
		totalPage: function() {
			this.convertPageBar();
		},
		totalCount: function() {
			this.convertPageBar();
		}
	},
	methods: {
		convertPageBar() {
			const pb = (this.pb / 2) | 0;
			let list = [];
			let s = this.page - pb;
			let s2 = this.totalPage - this.page;
			if (s2 < pb) s = s - (pb - s2);
			if (s < 1) s = 1;
			for (let i = 0; i < this.pb; i++) {
				let p = s + i;
				if (p <= this.totalPage) {
					list.push(p);
				}
			}
			if (list.length == 0) list = [1];
			this.list = list;
		},
		numeralFormat(value) {
			if (value) {
				return value.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',');
			}
		}
	}
}
</script>