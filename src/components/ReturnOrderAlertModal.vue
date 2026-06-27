<template>
    <div v-if="props.visible" class="modal-background d-flex justify-content-center">
        <div class="modal-space-text" @click="closedModal()">
        </div>
        <div class="modal-content-text">
            <div class="modal-header-text py-3">
                <h5 class="title-font font-size-16pt"><b>訊息</b></h5>
                <button type="button" class="btn-close me-3" aria-label="Close" @click="closedModal()" style="font-size: 1.5rem;"></button>
            </div>
            <div class="row mx-0 my-3">
                <div class="col-12 px-3">
                    <span v-if="props.textType === 1" class="custom-text">
                        因訂單為上一年度，若您有退貨需求，請至門市或致電客服中心 02-2391-6421，由客服專員人工為您服務。<br>造成不便之處，還請見諒。
                    </span>
                    <span v-else class="custom-text">
                        因應年度會計作業，今年度退貨申請只到12/15，若您有退貨需求，請至門市或致電客服中心 02-2391-6421，由客服專員人工為您服務。<br>造成不便之處，還請見諒。
                    </span>
                </div>
            </div>
            <div class="row modal-body text-center mx-0 mt-3">
                <div class="col p-3 modal-footer-blue" @click="closedModal()">
                    確認
                </div>
            </div>
        </div>
    </div>
</template>

<script setup>
import { defineProps, defineEmits } from 'vue';

const props = defineProps({
    visible: {
        type: Boolean
    },
    textType: {
        type: Number
    }
});

const emit = defineEmits(["closeModal"]);
function closedModal() {
    emit("closeModal");
}


</script>

<style scoped>
.modal-background {
	position:absolute;
	top: 0;
	left: 0;
	right: 0;
	bottom: 0;
}

.modal-space-text {
	position:absolute;
	top: 0;
	left: 0;
	right: 0;
	bottom: 0;
	opacity: 0.5;
	background-color: #000000;
	z-index:1900;
}

.modal-content-text {
	background-color: #ffffff;
    position: absolute;
	z-index: 2000;
    width: 90%;
	border-radius: 10px;
    margin-top: 10%;
    top: 0;
    left: auto;
    right: auto;
}

.modal-header-text{ 
	display: flex;
    align-items: flex-start;
    justify-content: space-between;
    padding-left: 1rem;
    border-top-left-radius: calc(0.3rem - 1px);
    border-top-right-radius: calc(0.3rem - 1px);
    background-color: #2B897B;
    color: #FFF;
}

.title-font {
    font-family: Noto Sans;
    font-weight: bold;
    letter-spacing: 0em;
    text-align: center;
}

.modal-footer-blue {
    background-color: #2B897B;
    color: #FFF;
    font-weight: bold;
    font-size: 14pt;
    font-family: 'Noto Sans CJK';
    font-style: normal;
}

.custom-text {
  text-align: justify; /* 文字兩端對齊 */
  font-size: 14px; /* 可根據需要調整字體大小 */
  line-height: 1.6; /* 增加行間距，提升可讀性 */
  word-break: break-word; /* 如果單詞過長，允許換行 */
}

</style>