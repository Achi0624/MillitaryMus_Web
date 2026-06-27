<template>
	<div id="app">
		<router-view :key="$route.fullPath" />
		<ShowMessage :alert-queue="$alertQueue" />
	</div>
</template>

<script>
import ShowMessage from '@/components/ShowMessage.vue';

export default {
	name: 'AppView',
	components: {
		ShowMessage
	}
}
</script>

<style>
@import '~bootstrap/dist/css/bootstrap.min.css';
@import '@/assets/fontawesome-free-5.15.4-web/css/all.min.css';
@import '@/assets/css/common.css';
</style>