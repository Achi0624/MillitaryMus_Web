<template>
<div class="row" style="font-size: 0.875rem; margin: 0;justify-content: center;    ">
	<!-- <div class="col text-right mr-2 pt-2">共 {{ totalCount.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",") }} 筆資料，共 {{ totalPage.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",") }} 頁</div> -->
	<!-- <div class="col text-right mr-2 pt-2">共 {{ totalPage.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",") }} 頁</div> -->
	<div class="col-auot">
		<ul class="pagination justify-content-end">
			<li class="page-item" :class="{ disabled : totalPage == 0 || page == 1 }">
				<a class="page-link clickable" @click="query(1)">start</a>
			</li>
			<li class="page-item" :class="totalPage == 0 || page == 1 ? 'disabled' : ''">
				<a class="page-link clickable" @click="query(page - 1)">prev</a>
			</li>
			<li v-for="n in list" :key="n" class="page-item" :class="{active : page == n}" @click="query(n)">
				<a class="page-link clickable">{{ n }}</a>
			</li>
			<li class="page-item" :class="totalPage == 0 || page == totalPage ? 'disabled' : ''">
				<a class="page-link clickable" @click="query(page + 1)">next</a>
			</li>
			<li class="page-item" :class="totalPage == 0 || page == totalPage ? 'disabled' : ''">
				<a class="page-link clickable" @click="query(totalPage)">end</a>
			</li>
		</ul>
	</div>
</div>
</template>

<script>
export default {
	name: 'PageBar',
	props: ["page", "totalPage", "size", "func","totalCount"],
	data: function () {
		return {
			pb: 5,
			list: [1]
		};
	},
	mounted: function() {
		if (!isNaN(this.size)) {
			this.pb = parseInt(this.size);
		}
	},
	watch:{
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
		query(page) {
			this.func(page);
		}
	}
}
</script>