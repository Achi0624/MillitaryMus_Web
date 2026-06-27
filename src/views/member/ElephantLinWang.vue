<template>
    <LayoutWeb :active="4" pageTitle="展品導覽" :showGoBack="true" >
        <div class="exhibition-item-container">
            <!-- Background SVG -->
            <div class="elephant-background">
                <div class="elephant-svg-container" @click="handleSvgClick">
                    <img src="@/assets/img/elephant.svg" alt="elephant background" class="elephant-svg" />
                    <!-- Invisible clickable areas for buttons -->
                    <div class="audio-guide-btn" @click.stop="handleAudioGuide" title="語音導覽"></div>
                    <div class="model-3d-btn" @click.stop="handle3DModel" title="3D導覽"></div>
                </div>
            </div>
            <div class="exhibition-item-content">
                <div class="exhibition-item-text">
                    <h4 class="exhibition-item-title">出生背景</h4>
                    <ul>
                        <li></li>
                        <li></li>
                        <li></li>
                    </ul>
                    <h4 class="exhibition-item-title">二戰時期</h4>
                    <ul>
                        <li></li>
                        <li></li>
                        <li></li>
                    </ul>
                    <h4 class="exhibition-item-title">戰後來台</h4>
                    <ul>
                        <li></li>
                        <li></li>
                        <li></li>
                    </ul>
                    <h4 class="exhibition-item-title">台北動物園時期</h4>
                    <ul>
                        <li></li>
                        <li></li>
                        <li></li>
                    </ul>
                    <h4 class="exhibition-item-title">象徵地位</h4>
                    <ul>
                        <li></li>
                        <li></li>
                        <li></li>
                    </ul>
                    <h4 class="exhibition-item-title">晚年與逝世</h4>
                    <ul>
                        <li></li>
                        <li></li>
                        <li></li>
                    </ul>
                </div>
            </div>
        </div>
        <!-- Podcast Player (appears at bottom when activated) -->
        <div v-if="showPodcastPlayer" >
            <div class="podcast-player-overlay">
                <div class="podcast-player-container">
                    <div class="podcast-close-container float-end">
                        <button class="close-player-btn" @click="showPodcastPlayer = false" title="關閉播客播放器">&times;</button>
                    </div>
                    <div>
                        <iframe src="https://embed.podcasts.apple.com/tw/podcast/ep44-%E6%9E%97%E6%97%BA%E9%A6%AC%E8%98%AD%E7%AB%99%E8%B5%B7%E4%BE%86/id1651548431?i=1000723517550"></iframe>
                    </div>
                </div>
            </div>
        </div>
    </LayoutWeb>
</template>

<script setup>
import { ref } from 'vue'

// 響應式數據
const showPodcastPlayer = ref(false)
// const showPodcast = ref(false)
// const podcastUrl = ref('https://embed.podcasts.apple.com/tw/podcast/ep44-%E6%9E%97%E6%97%BA%E9%A6%AC%E8%98%AD%E7%AB%99%E8%B5%B7%E4%BE%86/id1651548431?i=1000723517550')

// 語音導覽處理函數
const handleAudioGuide = () => {
    console.log('林旺大象語音導覽按鈕被點擊');
    showPodcastPlayer.value = true
}

// // 關閉播客播放器
// const closePodcastPlayer = () => {
//     showPodcastPlayer.value = false
// }

// 3D模型處理函數
const handle3DModel = () => {
    console.log('林旺大象3D模型按鈕被點擊');
    // TODO: 實作3D模型功能
    // 例如：開啟3D查看器、載入3D模型等
    //alert('3D模型檢視功能啟動中...\n準備顯示林旺大象的3D模型！');
}
</script>
<style scoped>
.exhibition-item-container {
    position: relative;
    width: 100%;
}

.elephant-background {
    position: relative;
    display: flex;
    justify-content: center;
    align-items: center;
}

.elephant-svg-container {
    position: relative;
    display: inline-block;
    width: 100%;
}

.elephant-svg {
    width: 100%;
    height: auto;
    display: block;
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

/* 關閉按鈕樣式 */
/* .close-btn {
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
} */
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

.exhibition-item-content {
    position: relative;
    z-index: 1;
    max-width: 700px;
    margin: 0 auto;
    padding: 20px 16px;
    background-color: rgba(255, 255, 255, 0.9);
    border-radius: 8px;
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
    /* text-align: center; */
}

.podcast-player-svg{
    width: 100%;
    max-width: 400px;
    display: block;
    margin: 0 auto 20px auto;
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

.podcast-player-svg-wrapper {
    position: relative;
    display: inline-block;
    width: 100%;
}

.elephant-podcast-player {
    width: 100%;
    height: auto;
    display: block;
    cursor: pointer;
}

/* Close button */
/* .podcast-close-container {
    position: fixed;
    top: 5px;
    right: 35px;
    width: 0;
    height: 0;
    z-index: 1;
} */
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

.close-player-btn:hover {
    background-color: #cc3333;
    transform: scale(1.1);
}

/* Play button area (based on the attached image - appears to be in the center-left area) */
.play-button-area {
    position: absolute;
    left: 18%; /* Adjusted based on the play button position in the image */
    top: 35%; /* Adjusted vertical position */
    width: 20%; /* Adjusted width to cover the play button area */
    height: 35%; /* Adjusted height to cover the play button area */
    cursor: pointer;
    border-radius: 50%;
    /* Debugging outline - remove in production */
    background-color: rgba(255, 0, 0, 0.3);
    transition: background-color 0.3s ease;
}

.play-button-area:hover {
    background-color: rgba(255, 255, 255, 0.2);
}

/* Hidden iframe for Apple Podcast */
.podcast-iframe {
    position: fixed;
    bottom: calc(3.75rem + 175px + 20px); /* Above footer + player height + margin */
    left: 50%;
    transform: translateX(-50%);
    width: 90%;
    max-width: 402px;
    height: 175px;
    border: none;
    border-radius: 8px;
    box-shadow: 0 4px 20px rgba(0, 0, 0, 0.3);
    background-color: white;
    z-index: 999;
}
</style>