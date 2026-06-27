<template>
    <LayoutWeb :active="4" pageTitle="勳章蒐集" :showGoBack="true">
        <div class="achievement-collection-container">
            <!-- Achievement badges grid -->
            <div class="badges-grid">
                <!-- Row 1 -->
                <div class="badge-item achieved">
                    <img src="@/assets/img/achievementBadgeRoyaltyEmbeded.svg" alt="忠勤勳章" class="badge-image" />
                </div>

                <div class="badge-item">
                    <img src="@/assets/img/achievementBadgeNationGloryEmpty.svg" alt="忠勇勳章" class="badge-image" />
                </div>

                <!-- Row 2 -->
                <div class="badge-item">
                    <img src="@/assets/img/achievementBadgeCloudDirectorEmpty.svg" alt="雲麾勳章" class="badge-image" />
                </div>

                <div class="badge-item">
                    <img src="@/assets/img/achievementBadgeBraveryEmpty.svg" alt="寶鼎勳章" class="badge-image" />
                </div>

                <!-- Row 3 -->
                <div class="badge-item">
                    <img src="@/assets/img/achievementBadgeSkySunEmpty.svg" alt="青天白日勳章" class="badge-image" />
                </div>

                <div class="badge-item">
                    <img src="@/assets/img/achievementBadgeJewelPotEmpty.svg" alt="國光勳章" class="badge-image" />
                </div>
            </div>
        </div>
    </LayoutWeb>
</template>

<script>
export default {
    name: 'AchievementBadgeCollection',
    data() {
        return {
            // Future: could make badges dynamic based on user achievements
        }
    }
}
</script>

<style scoped>
.achievement-collection-container {
    padding: 20px 16px;
    background-color: #f8f9fa;
    min-height: calc(100vh - 120px);
}

.badges-grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 20px;
    max-width: 500px;
    margin: 0 auto;
}

.badge-item {
    display: flex;
    justify-content: center;
    align-items: center;
}

.badge-image {
    width: 180px;
    height: 180px;
    object-fit: contain;
    transition: transform 0.2s ease, filter 0.2s ease;
}

.badge-image:hover {
    transform: scale(1.05);
}

.badge-label {
    font-size: 16px;
    font-weight: bold;
    color: #666;
    margin-bottom: 4px;
    font-family: 'Noto Sans CJK TC', 'Microsoft JhengHei', sans-serif;
}

.achieved-label {
    color: #333;
}

.badge-status {
    font-size: 12px;
    color: #999;
    font-family: 'Noto Sans CJK TC', 'Microsoft JhengHei', sans-serif;
}

/* .badge-item.achieved .badge-image {
    filter: drop-shadow(0 0 10px rgba(255, 215, 0, 0.5));
} */

/* Responsive design */
@media (max-width: 480px) {
    .achievement-collection-container {
        padding: 16px 12px;
    }
    
    .badges-grid {
        gap: 15px;
        max-width: 420px;
    }
    
    .badge-image {
        width: 160px;
        height: 160px;
    }
}

@media (max-width: 360px) {
    .badges-grid {
        gap: 12px;
        max-width: 340px;
    }
    
    .badge-image {
        width: 140px;
        height: 140px;
    }
}
</style>