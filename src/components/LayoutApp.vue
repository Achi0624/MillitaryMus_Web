<template>
	<div>
		<!-- Layout App -->
		<div class="layout-app">
			<!-- header -->
			<div class="row layout-app-head" style="background-color: #22425D;">
				<!-- <div v-if="showBack===true" class="col-auto pr-0 d-flex align-items-center text-center" @click="goBack()"><i style="width:40px; font-size: 1.2rem" class="fa fa-chevron-left"></i></div> -->
				<div class="col-auto title text-left">
					<img alt="網站LOGO" style="width: 125px; height: 39px;" src="@/assets/img/navy/logo.png" />
				</div>
				
				<div class="row p-0 col ml-2 text-right">
					<div class="row col-11 mx-0 p-0 list">
						<div class="col-9 p-0">
							<input type="text" id="query" class="form-control input-text" />
						</div>
						<div class="col-2 p-0">
							<img alt="列表" src="@/assets/img/navy/menu.png" @click="menuOpen()"/>
						</div>
					</div>
				</div>
				
			</div>
			<div class="row mx-0">
				<span>麵包屑</span>
			</div>
			<!-- body -->
			<div v-if="showBg=='1'" class="">
				<div class=""></div>
				<slot></slot>
			</div>
			<div v-else class="layout-app-body-nbg">
				<slot></slot>
			</div>
			<!-- footer -->
			<div class="footer">
				<div class="row footer-col-12 align-items-center justify-content-between">
					<div class="footer-col-auto m-0 text-center" v-if="footBarType==='1'">
						<div class="active-width">
							<img class="box-shadow activeButton" alt="首頁" src="@/assets/img/navy/mainActive.png" />
						</div>
					</div>
					<div class="footer-col-auto m-0 text-center" v-else-if="footBarType!=='1'">
						<button class="foot-button " type="button">
							<router-link :to="{ name: 'main' }"><img alt="首頁" class="unactiveButton" src="@/assets/img/navy/mainUnactive.png" /></router-link>
						</button>
					</div>
					
					<div class="footer-col-auto m-0 text-center" v-if="footBarType==='1'">
						<div class="active-width">
							<img class="box-shadow activeButton" alt="首頁" src="@/assets/img/navy/mainActive.png" />
						</div>
					</div>
					<div class="footer-col-auto m-0 text-center" v-else-if="footBarType!=='1'">
						<button class="foot-button " type="button">
							<router-link :to="{ name: 'main' }"><img alt="首頁" class="unactiveButton" src="@/assets/img/navy/mainUnactive.png" /></router-link>
						</button>
					</div>
	
					<div class="footer-col-auto m-0 text-center" v-if="footBarType==='1'">
						<div class="active-width">
							<img class="box-shadow activeButton" alt="首頁" src="@/assets/img/navy/mainActive.png" />
						</div>
					</div>
					<div class="footer-col-auto m-0 text-center" v-else-if="footBarType!=='1'">
						<button class="foot-button " type="button">
							<router-link :to="{ name: 'main' }"><img alt="首頁" class="unactiveButton" src="@/assets/img/navy/mainUnactive.png" /></router-link>
						</button>
					</div>
	
					<div class="footer-col-auto m-0 text-center" v-if="footBarType==='1'">
						<div class="active-width">
							<img class="box-shadow activeButton" alt="首頁" src="@/assets/img/navy/mainActive.png" />
						</div>
					</div>
					<div class="footer-col-auto m-0 text-center" v-else-if="footBarType!=='1'">
						<button class="foot-button " type="button">
							<router-link :to="{ name: 'main' }"><img alt="首頁" class="unactiveButton" src="@/assets/img/navy/mainUnactive.png" /></router-link>
						</button>
					</div>
	
					<div class="footer-col-auto m-0 text-center" v-if="footBarType==='1'">
						<div class="active-width">
							<img class="box-shadow activeButton" alt="首頁" src="@/assets/img/navy/mainActive.png" />
						</div>
					</div>
					<div class="footer-col-auto m-0 text-center" v-else-if="footBarType!=='1'">
						<button class="foot-button " type="button">
							<router-link :to="{ name: 'main' }"><img alt="首頁" class="unactiveButton" src="@/assets/img/navy/mainUnactive.png" /></router-link>
						</button>
					</div>
				</div>
			</div>
		</div>
	
		<!-- float button -->
		<!-- <div class="float-btn">
			<a href="https://www.facebook.com/ROCNAVY.tw/?locale=zh_TW"><img class="box-shadow float-btn-img" alt="FB" src="@/assets/img/navy/facebook_icon.png" /></a>
	
			<a class="mt-3"><img class="box-shadow float-btn-img" alt="b" src="@/assets/img/navy/Bell.png" /></a>
		</div> -->
		
		<!-- menu -->
		<div id="menu" class="menu-background d-none">
			<div class="menu-space" @click="menuHide()">
	
			</div>
			<div class="menu-list" style="overflow-y: scroll;">
				<div class="">
					<img alt="top" style="width: 250px; height: 100px;" src="@/assets/img/navy/menu-logo.png" />
				</div>
				<div class="pl-2 mt-2">
					<div class="row mx-0">
						<div class="col-auto px-0">
							<img alt="" class="user-img" src="@/assets/img/navy/UserCircle.png"/>
						</div>
						<div class="col-8 px-0">
							<div class="row mx-0">
								<div class="col-12 px-0 user-name">海軍上等兵</div>
								<div class="col-12 px-0 user-id">
									<div class="row mx-0">
										<div class="col px-0 user-id">
											王XX
										</div>
										<div class="col-auto px-0 d-flex align-items-end">
											<span class="logout clickable" @click="logout()">登出</span>
										</div>
									</div>
								</div>
							</div>
						</div>
					</div>
				</div>
				<div class="menu-body">
					<div class="menu-item" >
						<router-link :to="{ name: 'main' }"><img alt="首頁" class="menu-img" src="@/assets/img/navy/menu1.png" /></router-link>
					</div>
				</div>
			</div>
		</div>
	</div>
	</template>
	
	<script>
	export default {
		name : 'LayoutApp',
		props : ['active','footBarType', 'showBg', 'showBack'],
		data() {
			return {
				changePassForm: {
					pass: '',
					newPass: '',
					newPassCheck: ''
				},
				noticeMessages: [
					"跑馬燈測試1", 
					"跑馬燈測試2"
				],
				news: []
			};
		},
		created() {
			document.title = this.layoutType==0?this.$config.rSystemTitle+this.$config.rSystemName:this.$config.bSystemTitle+this.$config.bSystemName;
		},
		mounted () {
			// var self = this;
			// self.query();
		},
		methods : {
			
			hide() {
				console.log($('.dropdown-menu.show'));
				$('.dropdown-menu.show').removeClass('show');
			},
			close(){
				var self = this;
				self.isOpen = false;
				$('#checkTempApi').modal('hide');
			},
			// query() {
			// 	var self = this;
			//     $.post(self.$config.contextPath+"/mobile/getNews")
			// 	.done(function(json) {
			//         self.news = json.data.newsList;
			//     })
			//     self.lastSyncTime = 0;
			// },
			changePass() {
				var self = this;
				var msg = "";
				
				if (self.changePassForm.pass == "") {
					msg += "請輸入密碼！\n";
				}
	
				if (self.changePassForm.newPass == "") {
					msg += "請輸入新密碼！\n";
				}
	
				if (self.changePassForm.newPassCheck == "") {
					msg += "請輸入確認新密碼！\n";
				}
	
				if (msg != '') {
					self.$showErrorMessage(msg);
					return;
				}
	
				if (self.changePassForm.newPass !== self.changePassForm.newPassCheck) {
					self.$showErrorMessage("新密碼與確認新密碼不相符，請重新確認！");
					return;
				}
	
				$.post({
					url: self.$config.contextPath+"/api/changePass",
					type: "post",
					data: {
						pass: self.changePassForm.pass,
						newPass: self.changePassForm.newPass
					},
				}).done(function(result) {
					if (result.code == 0) {
						$("#changePassModal").modal("hide");
						
						self.changePassForm = {
							pass: '',
							newPass: '',
							newPassCheck: ''
						};
	
						self.$showMessage("密碼變更完成，請重新登入。", function() {
							
						});
					} else {
						self.$showErrorMessage(result.message);
					}
				}).fail(function(jqXhr, json) {
					if (jqXhr.status == 403) {
						self.$showErrorMessage("[5005]網頁已過期，請重新整理畫面。");
					} else {
						self.$showErrorMessage("系統忙碌中，請稍後再試。");
					}
					console.log("fail");
					console.log(jqXhr);
					console.log(json);
				})
			},
			menuOpen() {
				$('#menu').removeClass("d-none");
				$('#menu').prop("class", "menu-background menu-display");
			},
			menuHide() {
				$('#menu').removeClass("menu-display");
				$('#menu').prop("class", "menu-background d-none");
			},
			goBack() {
				console.log("back");
				history.go(-1);
			}
		}
	}
	</script>
	
	<style scoped>
	input.dummy {
		width:0;
		height:0;
		padding:0;
		margin:0;
		border-width:0;
	}
	
	.bg-circle {
		position: absolute;
		clip-path: ellipse(75% 50% at 50% 5%);
		background-color: #FFF;
		width: 100%;
		height: 238px;
	}
	
	.layout-app { width: 100%; height: 100vh; overflow: hidden; }
	.layout-app-head { 
		height: 59px;
		border-radius: 0px;
	}
	.layout-app-head .title { 
		padding-top: 10px;
		padding-bottom: 10px;
		padding-left: 23px;
	}
	.layout-app-head .title img { 
		width: 125px;
		height: 39px;
	}
	.layout-app-head .list { 
		margin-top: 15px;
		
	}
	.layout-app-head .list img { 
		width: 24px;
		height: 24px;
	}
	.layout-app-head .title .text { 
		margin-left: 14px;
		display: inline-block;
		vertical-align: middle; 
		font-size: 1.875rem;
		color: #464646;
		font-weight: normal;
		white-space: normal;
	}
	.layout-app-head .title .text span { 
		margin-left: 5px;
		color: #000000;
	}
	.layout-app-head .user {
		margin-top: 1.75rem;
		color: #000000;
		display: inline-block;
		vertical-align: middle;
		line-height: 4.25rem;
		padding: 0px;
	}
	.layout-app-head .user img {
		width: 1.625rem;
		margin-top: -0.3rem;
	}
	.layout-app-head .user span {
		display: inline-block;
		font-weight: 500;
		font-size: 1.125rem;
		min-width: 5.625rem;
	}
	.layout-app-body { 
		position: absolute;
		top: 80px;
		bottom: 70px; 
		left: 0;
		right: 0;
		overflow: auto;
		background-image: linear-gradient(to top, #1584A5, #3BAEC5);
	}
	.layout-app-body-nbg { 
		position: absolute;
		top: 59px;
		bottom: 70px; 
		left: 0;
		right: 0;
		overflow: auto;
	}
	
	.title-style {
		position: relative;
		z-index: 1;
	}
	.title-font {
		color:#454546;
		font-family: 'Noto Sans';
		font-weight: bold;
	}
	.title-shadow {
		text-shadow: 2px 4px 4px rgba(0, 0, 0, 0.15);
	}
	.subtitle-font {
		color:#454546;
		font-family: 'Noto Sans';
	}
	.menu-background {
		position:absolute;
		top: 0;
		left: 0;
		right: 0;
		bottom: 0;
	}
	
	.menu-list {
		background-color: #ffffff;
		position:absolute;
		top: 0;
		left: auto;
		right: 0;
		bottom: 0;
		width: 250px;
		z-index:2000;
	}
	
	.menu-body .menu-item {
		position: relative;
		padding-left: 1rem;
	}
	
	.menu-space {
		position:absolute;
		top: 0;
		left: 0;
		right: 0;
		bottom: 0;
		opacity: 0.5;
		background-color: #000000;
		z-index:1900;
	}
	.menu-display {
		display: flex;
		z-index: 1800;
	}
	.menu-img {
		width: 230px; 
		height: 60px;
	}
	.footer { 
		height: 70px;
		display: flex;
		-ms-flex-wrap: wrap;
		flex-wrap: wrap;
		position: absolute;
		bottom: 0;
		left: 0;
		right: 0;
		z-index: 900;
		box-shadow: 0 4px 30px rgba(0, 0, 0, 0.06);
	}
	
	.footer-col-12 {
		position: relative;
		width: 100%;
		max-width: 100%;
	}
	
	.foot-button {
		height: 53px;
		background:none;
		border:none;
		opacity: 0.9;
	}
	
	.footer .row {
		margin-right: 0px;
		margin-left: 0px;
	}
	.footer .box-shadow {
		box-shadow: 0px 4px 30px 0px #42D4FF80;
		border-radius: 45%;
	}
	.footer .activeButton {
		position: absolute;
		bottom: 11px;
		width: 70px; 
		height: 70px;
	}
	
	.footer .unactiveButton {
		width: 67px; 
		height: 51px;
	}
	
	.footer-col-auto {
		flex: 0 0 auto;
		max-width: 100%;
		padding-right: 0px;
		padding-left: 0px;
		width: 20%;
	}
	
	.footer .active-width {
		width: 25%;
	}
	
	.float-btn{
		box-shadow: 0 2px 10px 0 rgba(0, 0, 0, 0.1);
		position: fixed;
		bottom: 160px;
		right: 10px;
		display: flex;
		flex-flow: column;
		justify-content: center;
		align-items: center;
		z-index: 999;
		border-radius: 20px;
		cursor: pointer;
		background-color: #FFF;
		height:130px;
		width:50px;
	}
	
	.float-btn-img{
		width: 30px;
		height: 30px;
	}
	
	.user-img { 
		width: 42px; 
		height: 42px;
	}
	</style>