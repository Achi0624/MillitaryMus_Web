
<template>
    
  <ul id="mobileMenuList" class="list-group">
    
    <li class="list-group-item" @click="navigateTo('main')" role="button">首頁</li>
    <!-- <li class="dropdown-divider"></li> -->
    
    <!-- Tour Options -->
    <!-- <li class="list-group-item disabled-item" @click="handleDisabledClick('蜻蜓點水')" role="button">蜻蜓點水</li>
    <li class="list-group-item disabled-item" @click="handleDisabledClick('重點巡禮')" role="button">重點巡禮</li>
    <li class="list-group-item disabled-item" @click="handleDisabledClick('閒庭信步')" role="button">閒庭信步</li>
    <li class="list-group-item disabled-item" @click="handleDisabledClick('鉅細靡遺')" role="button">鉅細靡遺</li> -->
    
    <li class="dropdown-divider"></li>
    
    <!-- Features -->
    <!-- <li class="list-group-item disabled-item" @click="handleDisabledClick('3D//VR')" role="button">3D//VR</li>
    <li class="list-group-item disabled-item" @click="handleDisabledClick('戲劇表演預約')" role="button">戲劇表演預約</li> -->
    <li class="list-group-item" @click="navigateTo('achievementBadgeReceived')" role="button">勳章</li>
    
    <!-- Expandable Exhibition Items -->
    <li 
      class="list-group-item expandable-header" 
      @click.prevent="toggleExhibitionItems" 
      role="button"
    >
      <span>經典展品</span>
      <span :class="['toggle-icon', { 'expanded': isExhibitionExpanded }]">
        {{ isExhibitionExpanded ? '▼' : '▶' }}
      </span>
    </li>
    <!-- Exhibition Sub-items -->
    <template v-if="isExhibitionExpanded">
        <li 
            v-for="(item, index) in exhibitionSubItems" 
            :key="index"
            class="list-group-item sub-item" 
            @click="navigateToExhibition(item.route)" 
            role="button"
        >
            <span class="sub-item-text">{{ item.name }}</span>
            <span v-if="item.badge" class="item-badge">{{ item.badge }}</span>
      </li>
    </template>
  </ul>
</template>

<script setup>
import { ref, defineEmits } from 'vue';
import { useRouter } from 'vue-router';

// Props for handling events from parent (currently not used)
// const props = defineProps({
//   onNavigate: {
//     type: Function,
//     default: () => {}
//   }
// });

// Emit events to parent
const emit = defineEmits(['navigate', 'close']);

const router = useRouter();
const isExhibitionExpanded = ref(false);

const exhibitionSubItems = ref([
  { name: 'M8裝甲車', route: 'm8Tank', badge: 'NEW' },
  { name: '林旺大象', route: 'elephantLinWang', badge: 'HOT' }
]);

const toggleExhibitionItems = () => {
  console.log('Toggle clicked, current state:', isExhibitionExpanded.value);
  isExhibitionExpanded.value = !isExhibitionExpanded.value;
  console.log('New state:', isExhibitionExpanded.value);
};

// const handleDisabledClick = (itemName) => {
//   console.log(`${itemName} clicked - feature not yet implemented`);
  // Don't close the menu or emit any events
  // You could optionally show a toast or alert here
// };

const navigateTo = (routeName) => {
  if (routeName) {
    router.push({ name: routeName });
  }
  // Emit event to parent to close menu
  emit('navigate');
  emit('close');
};

const navigateToExhibition = (category) => {
  // For M8Tank, navigate to the specific route
  if (category === 'm8Tank') {
    router.push({ name: 'm8Tank' });
  } else if (category === 'elephantLinWang') {
    router.push({ name: 'elephantLinWang' });
  } else {
    // For future exhibition items, you might want to create a generic route
    console.log('Navigation for category:', category, 'not implemented yet');
  }
  
  // Close submenu and main menu
  isExhibitionExpanded.value = false;
  emit('navigate');
  emit('close');
};
</script>

<style scoped>
#mobileMenuList {
  margin: 0;
  padding: 0;
  list-style: none;
}

.list-group-item {
  cursor: pointer;
  transition: background-color 0.2s ease;
  user-select: none;
  border: none;
  border-bottom: 1px solid rgba(0, 0, 0, 0.05);
}

.list-group-item:hover {
  background-color: rgba(0, 123, 255, 0.05);
}

.list-group-item:active {
  background-color: rgba(0, 123, 255, 0.1);
}

.disabled-item {
  color: #6c757d !important;
  opacity: 0.7;
  position: relative;
}

.disabled-item:hover {
  background-color: rgba(108, 117, 125, 0.1) !important;
  cursor: default;
}

.disabled-item::after {
  content: '(開發中)';
  font-size: 0.7rem;
  color: #adb5bd;
  margin-left: 0.5rem;
}

.dropdown-divider {
  height: 0;
  margin: 0.5rem 0;
  overflow: hidden;
  border-top: 1px solid #e9ecef;
}

/* Expandable header styles */
.expandable-header {
  display: flex !important;
  justify-content: space-between;
  align-items: center;
  padding-right: 1rem !important;
}

.expandable-header:hover {
  background-color: rgba(0, 123, 255, 0.08);
}

.toggle-icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 24px;
  height: 24px;
  font-size: 12px;
  color: #666;
  transition: transform 0.3s ease;
}

.toggle-icon.expanded {
  transform: rotate(90deg);
}

/* Sub-items styles */
.sub-item {
  padding-left: 2.5rem !important;
  font-size: 0.95rem;
  color: #495057;
  position: relative;
  display: flex;
  justify-content: space-between;
  align-items: center;
  background-color: rgba(248, 249, 250, 0.8);
}

.sub-item::before {
  content: '•';
  position: absolute;
  left: 1.5rem;
  color: #999;
}

.sub-item:hover {
  background-color: rgba(0, 123, 255, 0.1);
  color: #007bff;
}

.sub-item-text {
  flex: 1;
}

.item-badge {
  background-color: #ff4757;
  color: white;
  padding: 2px 6px;
  border-radius: 4px;
  font-size: 0.7rem;
  font-weight: bold;
  margin-left: 8px;
}

/* Mobile responsive */
@media (max-width: 767px) {
  .list-group-item {
    padding: 1rem 1.25rem;
  }
  
  .sub-item {
    padding-left: 2rem !important;
  }
  
  .toggle-icon {
    width: 32px;
    height: 32px;
  }
}
</style>