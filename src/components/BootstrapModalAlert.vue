<template>
<div :id="id" class="modal fade message-z" data-bs-backdrop="static" data-keyboard="false" tabindex="-1">
	<div class="modal-dialog modal-dialog-scrollable">
		<div class="modal-content">
			<div class="modal-header text-white" :class="['bg-'+bootstrapColor]">
				<h5 class="modal-title">{{ title }}</h5>
				<!-- Boostrap5的寫法 -->
				<!-- <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button> -->
				<!-- <button type="button" class="close" data-dismiss="modal">
					<span class="text-white" aria-hidden="true">&times;</span>
				</button> -->
			</div>
			<div class="modal-body" style="white-space: pre-line">{{ message }}</div>
			<div class="modal-footer">
				<button type="button" class="btn" :class="['btn-'+bootstrapColor]" @click="onClickOk">{{ buttonLabel }}</button>
			</div>
		</div>
	</div>
</div>
</template>

<script>
import $ from "jquery";
import "bootstrap";

export default {
	name: 'BootstrapModalAlert',
	data: function () {
		return {
			id: "bootstrap-modal-alert-"+new Date().getTime()
		}
	},
	props: ["bootstrapColor", "title", "message", "buttonLabel", "callback", "onHide"],
	mounted: function() {
		$("#"+this.id).modal("show").on("hidden.bs.modal", this.close);
	},
	methods: {
		close: function() {
			if (typeof(this.onHide)==="function") {
				this.onHide();
			}
			$("#"+this.id).modal("hide");
			this.$emit("close");
		},
		onClickOk: function() {
			if (typeof(this.callback)==="function") {
				this.callback();
			}
			
			this.close();
		}
	}
}
</script>

<style scoped>
.message-z {
	z-index: 3000 !important;
}

.modal-body {
	font-family: Noto Sans;
	letter-spacing: 0em;
}
</style>