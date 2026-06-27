<template>
    <LayoutWeb :active="4" pageTitle="展品導覽" :showGoBack="true" >
        <div class="exhibition-item-container">
            <!-- Background SVG -->
            <div class="m8Tank-background">
                <div class="m8Tank-svg-container" @click="handleSvgClick">
                    <img src="@/assets/img/m8Tank.svg" alt="m8Tank background" class="m8Tank-svg" />
                    <!-- Invisible clickable areas for buttons -->
                    <div class="audio-guide-btn" @click.stop="handleAudioGuide" title="語音導覽"></div>
                    <div class="model-3d-btn" @click.stop="handle3DModel" title="3D導覽"></div>
                </div>
            </div>
            <div class="exhibition-item-content">
                <div class="exhibition-item-text">
                    <h4 class="exhibition-item-title">名稱與別稱</h4>
                    <ul>
                        <li></li>
                        <li></li>
                        <li></li>
                    </ul>
                    <h4 class="exhibition-item-title">研發背景</h4>
                    <ul>
                        <li></li>
                        <li></li>
                        <li></li>
                    </ul>
                    <h4 class="exhibition-item-title">基本規格</h4>
                    <ul>
                        <li></li>
                        <li></li>
                        <li></li>
                    </ul>
                    <h4 class="exhibition-item-title">武裝配置</h4>
                    <ul>
                        <li></li>
                        <li></li>
                        <li></li>
                    </ul>
                    <h4 class="exhibition-item-title">動力與性能</h4>
                    <ul>
                        <li></li>
                        <li></li>
                        <li></li>
                    </ul>
                    <h4 class="exhibition-item-title">戰後服役</h4>
                    <ul>
                        <li></li>
                        <li></li>
                        <li></li>
                    </ul>
                </div>
                <!-- Podcast Player (appears at bottom when activated) -->
                <div v-if="showPodcastPlayer" >
                    <div class="podcast-player-overlay">
                        <div class="podcast-player-container">
                            <div class="podcast-close-container float-end">
                                <button class="close-player-btn" @click="showPodcastPlayer = false" title="關閉播客播放器">&times;</button>
                            </div>
                            <div>
                                <iframe src="https://embed.podcasts.apple.com/tw/podcast/%E6%9F%B5%E6%9F%B4116-16-%E6%89%80%E5%90%91%E6%8A%AB%E9%9D%A1%E7%9A%84%E8%B6%85%E9%9F%B3%E9%80%9F%E8%A3%9D%E7%94%B2%E6%88%B0%E8%BB%8A/id1569944357?i=1000642283311"></iframe>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </LayoutWeb>
</template>
<script setup>
import { ref } from 'vue';
// 響應式數據
const showPodcastPlayer = ref(false)
// 語音導覽處理函數
const handleAudioGuide = () => {
     console.log('M8Tank語音導覽按鈕被點擊');
    showPodcastPlayer.value = true
}

// 3D模型處理函數
const handle3DModel = () => {
    console.log('3D模型按鈕被點擊');
    // TODO: 實作3D模型功能
    // 例如：開啟3D查看器、載入3D模型等
    alert('3D模型功能');
}

// SVG 點擊處理（可選，用於除了按鈕之外的區域）
const handleSvgClick = (event) => {
    // 這個函數處理整個SVG區域的點擊事件
    // 由於按鈕使用了 @click.stop，所以點擊按鈕時不會觸發這個函數
    console.log('SVG 被點擊', event);
}
</script>
<style scoped>
.exhibition-item-content {
    position: relative;
    width: 100%;
}

.podcast-player-svg{
    width: 100%;
    max-width: 400px;
    display: block;
    margin: 0 auto 20px auto;
}

.m8Tank-svg-container {
    position: relative;
    display: inline-block;
    width: 100%;
}

.m8Tank-svg {
    width: 100%;
    height: auto;
    display: block;
}

/* Podcast Player Overlay */
.podcast-player-overlay {
    position: fixed;
    bottom: 3.75rem; /* Stick to top of mobile footer (footer height = 3.75rem) */
    left: 50%;
    transform: translateX(-50%);
    z-index: 1000;
    width: 90%;
    max-width: 402px;
}

.podcast-player-container {
    position: relative;
    background-color: rgba(255, 255, 255, 0.95);
    border-radius: 8px;
    box-shadow: 0 4px 20px rgba(0, 0, 0, 0.3);
    padding: 5px 5px 0px 10px;
}

.close-player-btn {
    /* position: absolute;
    top: -10px;
    right: -10px; */
    text-align: right;
    width: 30px;
    height: 30px;
    background-color: #ff4444;
    color: white;
    border: none;
    border-radius: 50%;
    cursor: pointer;
    font-size: 16px;
    font-weight: bold;
    display: flex;
    align-items: center;
    justify-content: center;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.3);
    z-index: 1001;
}

/* 關閉按鈕樣式 */
.close-btn {
    position: absolute;
    top: -5px;
    right: -5px;
    width: 25px;
    height: 25px;
    background-color: rgba(0, 0, 0, 0.7);
    color: white;
    border: none;
    border-radius: 50%;
    cursor: pointer;
    font-size: 18px;
    font-weight: bold;
    display: flex;
    align-items: center;
    justify-content: center;
    line-height: 1;
    transition: background-color 0.3s ease, transform 0.2s ease;
    z-index: 1001;
}

.close-btn:hover {
    background-color: rgba(0, 0, 0, 0.9);
    transform: scale(1.1);
}

/* 語音導覽按鈕點擊區域 */
.audio-guide-btn {
    position: absolute;
    left: 18.7%; /* 75/402 ≈ 18.7% */
    top: 75%; /* 369/492 ≈ 75% */
    width: 36.1%; /* 145/402 ≈ 36.1% */
    height: 8.1%; /* 40/492 ≈ 8.1% */
    cursor: pointer;
    /* 用於調試的半透明背景，正式版本可移除 */
    /* background-color: rgba(181, 157, 96, 0.3); */
    border-radius: 20px; /* 與SVG中的圓角一致 */
    transition: background-color 0.3s ease;
}

.audio-guide-btn:hover {
    background-color: rgba(181, 157, 96, 0.2);
}

/* 3D模型按鈕點擊區域 */
.model-3d-btn {
    position: absolute;
    left: 57%; /* 229/402 ≈ 57% */
    top: 75%; /* 369/492 ≈ 75% */
    width: 36.1%; /* 145/402 ≈ 36.1% */
    height: 8.1%; /* 40/492 ≈ 8.1% */
    cursor: pointer;
    /* 用於調試的半透明背景，正式版本可移除 */
    /* background-color: rgba(61, 61, 61, 0.3); */
    border-radius: 20px; /* 與SVG中的圓角一致 */
    transition: background-color 0.3s ease;
}

.model-3d-btn:hover {
    background-color: rgba(61, 61, 61, 0.2);
}
</style>