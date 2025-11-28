<template>
  <div id="app">
    <!-- 装饰性背景元素 -->
    <div class="decorative-background">
      <div class="decorative-circle circle1"></div>
      <div class="decorative-circle circle2"></div>
      <div class="decorative-circle circle3"></div>
    </div>
    
    <!-- 音效控制按钮 -->
    <button 
      class="sound-control-btn"
      @click="toggleSound"
      :class="{ 'muted': !soundEnabled }"
      v-sound="'click'"
    >
      <span v-if="soundEnabled">🔊</span>
      <span v-else>🔇</span>
    </button>
    
    <!-- 页面过渡效果 -->
    <router-view v-slot="{ Component, route }">
      <transition 
        :name="route.meta.transition || 'fade-slide'"
        @before-enter="onPageTransition"
      >
        <component :is="Component" />
      </transition>
    </router-view>
    
    <div id="app-loaded"></div>
  </div>
</template>

<script setup>
import { onMounted, ref } from 'vue'
import { useRouter } from 'vue-router';

const router = useRouter();
const soundEnabled = ref(true);

onMounted(() => {
  // 禁用右键菜单（可选）
  // document.addEventListener('contextmenu', e => e.preventDefault())
  
  // 确保页面加载完成后应用动画
  setTimeout(() => {
    document.body.classList.add('loaded');
    document.body.classList.add('app-loaded');
  }, 300);
  
  // 尝试从localStorage恢复音效设置
  const savedSoundSetting = localStorage.getItem('soundEnabled');
  if (savedSoundSetting !== null) {
    soundEnabled.value = savedSoundSetting === 'true';
    if (window.$soundEffects) {
      window.$soundEffects.enabled = soundEnabled.value;
    }
  }
  
  // 注册路由切换音效
  router.beforeEach((to, from, next) => {
    // 仅在有前一个路由时播放切换音效
    if (from.path && window.$soundEffects) {
      window.$soundEffects.play('pageTransition');
    }
    next();
  });
  
  // 保存全局引用
  window.$soundEffects = window.$soundEffects || {};
})

// 切换音效
function toggleSound() {
  soundEnabled.value = !soundEnabled.value;
  if (window.$soundEffects) {
    window.$soundEffects.enabled = soundEnabled.value;
    // 播放确认音效
    if (soundEnabled.value) {
      window.$soundEffects.play('click');
    }
  }
  // 保存设置到localStorage
  localStorage.setItem('soundEnabled', soundEnabled.value);
}

// 页面过渡时的处理
function onPageTransition() {
  // 这里可以添加更多页面过渡逻辑
}
</script>

<style>
html, body {
  margin: 0;
  padding: 0;
  font-family: 'Noto Sans SC', 'PingFang SC', 'Microsoft YaHei', sans-serif;
  overflow-x: hidden;
  background-color: #fff5f9;
}

#app {
  width: 100%;
  min-height: 100vh;
  position: relative;
}

/* 装饰性背景 */
.decorative-background {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  z-index: -1;
  overflow: hidden;
}

.decorative-circle {
  position: absolute;
  border-radius: 50%;
  filter: blur(80px);
  opacity: 0.6;
}

.circle1 {
  width: 400px;
  height: 400px;
  background: linear-gradient(135deg, #ff6b9c 0%, #ff99cc 100%);
  top: -100px;
  right: -100px;
  animation: float 15s ease-in-out infinite;
}

.circle2 {
  width: 300px;
  height: 300px;
  background: linear-gradient(135deg, #99ccff 0%, #6bb6ff 100%);
  bottom: -150px;
  left: -100px;
  animation: float 18s ease-in-out infinite reverse;
}

.circle3 {
  width: 250px;
  height: 250px;
  background: linear-gradient(135deg, #ffd666 0%, #ffc857 100%);
  top: 50%;
  left: 20%;
  transform: translateY(-50%);
  animation: float 20s ease-in-out infinite 2s;
}

/* 音效控制按钮 */
.sound-control-btn {
  position: fixed;
  top: 20px;
  right: 20px;
  width: 50px;
  height: 50px;
  border-radius: 50%;
  background-color: #FF9EBB;
  border: none;
  color: white;
  font-size: 24px;
  cursor: pointer;
  box-shadow: 0 4px 12px rgba(255, 158, 187, 0.4);
  transition: all 0.3s ease;
  z-index: 1000;
  display: flex;
  align-items: center;
  justify-content: center;
}

.sound-control-btn:hover {
  transform: scale(1.1);
  box-shadow: 0 6px 16px rgba(255, 158, 187, 0.6);
}

.sound-control-btn.muted {
  background-color: #999;
  box-shadow: 0 4px 12px rgba(153, 153, 153, 0.4);
}

/* 页面过渡动画 */
.fade-slide-enter-active,
.fade-slide-leave-active {
  transition: all 0.6s ease;
}

.fade-slide-enter-from {
  opacity: 0;
  transform: translateY(30px);
}

.fade-slide-leave-to {
  opacity: 0;
  transform: translateY(-30px);
}

/* 加载动画 */
.app-loaded {
  animation: appear 0.5s ease-out;
}

@keyframes float {
  0%, 100% {
    transform: translate(0, 0) scale(1);
  }
  50% {
    transform: translate(30px, 30px) scale(1.05);
  }
}

@keyframes appear {
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
}

/* 移动端响应式 */
@media (max-width: 768px) {
  .sound-control-btn {
    width: 40px;
    height: 40px;
    font-size: 20px;
    top: 15px;
    right: 15px;
  }
  
  .circle1,
  .circle2,
  .circle3 {
    transform: scale(0.7);
  }
}
</style>
