<template>
  <transition name="modal">
    <div 
      v-if="item" 
      class="modal-overlay fixed inset-0 z-50 flex items-center justify-center p-4 bg-gradient-to-br from-pink-900/70 to-blue-900/70 backdrop-blur-sm"
      @click.self="close"
    >
      <!-- 装饰性背景元素 -->
      <div class="absolute inset-0 overflow-hidden pointer-events-none">
        <div v-for="i in 8" :key="i" class="absolute rounded-full opacity-30 animate-pulse" 
          :class="getDecorationStyle(i)"
          :style="{
            background: getDecorationColor(i),
            width: `${80 + i * 40}px`,
            height: `${80 + i * 40}px`,
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            animationDelay: `${Math.random() * 5}s`,
            animationDuration: `${5 + Math.random() * 10}s`
          }"
        ></div>
      </div>
      
      <div 
        ref="modalRef"
        class="modal-content glass-effect rounded-3xl max-w-5xl w-full max-h-[90vh] flex flex-col md:flex-row relative border-2 border-white/30 z-10"
      >
        <!-- ESC 退出提示 -->
        <!-- <div class="esc-hint absolute top-4 left-4 z-10 glass-effect px-4 py-2 rounded-full text-white text-sm flex items-center gap-2 animate-pulse">
          <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 19l-7-7m0 0l7-7m-7 7h18"/>
          </svg>
          <span>按 <kbd class="px-2 py-1 bg-white/20 rounded-full">ESC</kbd> 退出</span>
        </div> -->

        <!-- 关闭按钮 -->
        <button 
          class="close-btn absolute top-4 right-4 z-10 w-12 h-12 rounded-full opacity-70 glass-effect flex items-center justify-center hover:bg-pink-500/40 transition-all duration-300 transform hover:scale-110"
          @click="close"
          aria-label="关闭"
        >
          <svg class="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/>
          </svg>
        </button>
        
        <!-- 装饰性圆形元素 -->
        <div class="absolute -top-6 -left-6 w-12 h-12 bg-yellow-300 rounded-full opacity-80 shadow-lg"></div>
        <div class="absolute -bottom-6 -right-6 w-16 h-16 bg-blue-400 rounded-full opacity-70 shadow-lg"></div>

        <!-- 视频播放器 -->
        <div class="video-container relative bg-gradient-to-r from-pink-900/30 to-blue-900/30 rounded-t-3xl md:rounded-l-3xl md:border-r-2 md:border-b-0 border-b-2 border-white/20 overflow-hidden flex-shrink-0 flex-1" style="min-width: 350px; min-height: 350px; z-index: 10;">
          <!-- 装饰性边框 - 修改为仅显示在容器边缘，不影响视频控件 -->
          <!-- <div class="absolute inset-x-0 top-0 bottom-0 h-full border-4 border-transparent rounded-t-3xl pointer-events-none z-5" style="background-image: linear-gradient(to right, #ff9a9e, #fad0c4, #fad0c4, #fad0c4, #a1c4fd, #c2e9fb); background-origin: border-box; background-clip: padding-box, border-box; box-sizing: border-box;"></div> -->
          
          <!-- 视频加载提示 -->
          <div v-if="!videoLoaded && !videoError" class="absolute inset-0 flex items-center justify-center bg-gradient-to-r from-pink-900/70 to-blue-900/70 z-20">
            <div class="text-white text-center bg-white/10 backdrop-blur-sm p-6 rounded-2xl shadow-xl">
              <div class="loading-spinner mb-3"></div>
              <p class="text-lg font-medium">视频加载中...</p>
            </div>
          </div>
          
          <!-- 视频错误提示 -->
          <div v-if="videoError" class="absolute inset-0 flex items-center justify-center bg-pink-900/60 z-20">
            <div class="text-white text-center p-8 bg-white/10 backdrop-blur-sm rounded-2xl shadow-xl">
              <svg class="w-16 h-16 mx-auto mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/>
              </svg>
              <p class="text-xl font-bold mb-2">视频加载失败</p>
              <p class="text-sm opacity-80 truncate max-w-md">请检查网络连接后重试</p>
            </div>
          </div>
          
          <video 
            ref="videoRef"
            :src="item.videoUrl"
            :poster="item.thumbnail"
            class="w-full h-full object-contain rounded-t-3xl"
            controls
            preload="metadata"
            playsinline
            @play="onVideoPlay"
            @pause="onVideoPause"
            @loadedmetadata="onVideoLoaded"
            @error="onVideoError"
            @loadstart="onVideoLoadStart"
            @canplay="onVideoCanPlay"
          >
            您的浏览器不支持视频播放
          </video>
        
          <div 
            v-if="!isPlaying && videoLoaded"
            class="play-overlay absolute inset-0 flex items-center justify-center bg-black/40 cursor-pointer"
            style="z-index: 10;"
            @click="togglePlay"
          >
            <div class="play-button w-20 h-20 rounded-full bg-primary-500/80 flex items-center justify-center hover:bg-primary-500 hover:scale-110 transition-all duration-300">
              <svg class="w-10 h-10 text-white ml-1" fill="currentColor" viewBox="0 0 24 24">
                <path d="M8 5v14l11-7z"/>
              </svg>
            </div>
          </div>
        </div>

        <!-- 作品信息 -->
        <div class="content-info p-6 overflow-y-auto flex-grow md:width: 400px; min-width: 300px;" style="max-height: none; width: 100%;" @wheel="handleWheelEvent">
          <!-- 标题和日期 -->
          <div class="header mb-6">
            <div class="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 mb-4">
              <h2 class="text-3xl font-bold gradient-text flex-1 text-center md:text-left text-shadow-lg">
                {{ item.title }}
              </h2>
              <div class="date text-pink-500 font-bold text-lg bg-pink-100/30 px-4 py-2 rounded-full">
                {{ formatDate(item.date) }}
              </div>
            </div>
            
            <!-- 分类 -->
            <div class="category inline-block px-6 py-3 bg-gradient-to-r from-pink-500/20 to-blue-500/20 text-blue-600 rounded-full font-semibold shadow-sm hover:shadow-md transition-all">
              {{ item.category }}
            </div>
          </div>

          <!-- 描述和详细信息 - 合并以减少垂直空间 -->
          <div class="description-details mb-6 bg-white/5 backdrop-blur-sm p-5 rounded-2xl space-y-4">
            <h3 class="text-xl font-bold text-pink-600 mb-2 flex items-center">
              <span class="w-8 h-8 bg-pink-200/50 rounded-full flex items-center justify-center mr-2 text-sm">✨</span>
              作品描述
            </h3>
            <p class="text-gray-700 leading-relaxed">
              {{ item.description }}
            </p>
            <h3 class="text-xl font-bold text-blue-600 mt-4 mb-2 flex items-center">
              <span class="w-8 h-8 bg-blue-200/50 rounded-full flex items-center justify-center mr-2 text-sm">💙</span>
              详细信息
            </h3>
            <p class="text-gray-700 leading-relaxed">
              {{ item.details }}
            </p>
          </div>

          <!-- 标签 -->
          <div class="tags mb-6">
            <h3 class="text-xl font-bold text-yellow-600 mb-3 flex items-center">
              <span class="w-8 h-8 bg-yellow-200/50 rounded-full flex items-center justify-center mr-2 text-sm">⭐</span>
              技术标签
            </h3>
            <div class="flex flex-wrap gap-3">
              <span 
                v-for="(tag, index) in item.tags" 
                :key="tag"
                :class="getTagClass(index)"
                class="tag px-4 py-2 text-white rounded-full font-medium text-sm hover:shadow-lg hover:scale-105 transition-all duration-300 cursor-default"
              >
                #{{ tag }}
              </span>
            </div>
          </div>

          <!-- 操作按钮 -->
          <div class="actions mt-6 flex flex-wrap gap-3 justify-center">
            <button class="btn-primary flex items-center px-8 py-3 rounded-full text-lg transform transition-all duration-300 hover:scale-105 hover:shadow-xl group">
              <svg class="w-5 h-5 mr-2 transform group-hover:rotate-12 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"/>
              </svg>
              下载视频
            </button>
            <button class="btn-secondary flex items-center px-8 py-3 rounded-full text-lg transform transition-all duration-300 hover:scale-105 hover:shadow-xl group">
              <svg class="w-5 h-5 mr-2 transform group-hover:rotate-12 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z"/>
              </svg>
              分享作品
            </button>
            <!-- 额外的喜欢按钮 -->
            <button class="btn-yellow flex items-center px-8 py-3 rounded-full text-lg transform transition-all duration-300 hover:scale-105 hover:shadow-xl group">
              <svg class="w-5 h-5 mr-2 transform group-hover:scale-125 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.054-1.054a4.5 4.5 0 00-6.364 0z"/>
              </svg>
              喜欢作品
            </button>
          </div>
        </div>
      </div>
    </div>
  </transition>
</template>

<script setup>
import { ref, watch, nextTick, onMounted, onUnmounted } from 'vue'
import { gsap } from 'gsap'
import { scaleIn } from '@/utils/animations'

const props = defineProps({
  item: {
    type: Object,
    default: null
  }
})

// 处理滚轮事件，阻止冒泡到背景页面
const handleWheelEvent = (e) => {
  e.stopPropagation()
}

const emit = defineEmits(['close'])

const modalRef = ref(null)
const videoRef = ref(null)
const isPlaying = ref(false)
const videoLoaded = ref(false)
const videoError = ref(null)
const isModalOpen = ref(false)

// 标签颜色数组
const tagColors = [
  'bg-gradient-to-r from-pink-500 to-pink-600',
  'bg-gradient-to-r from-blue-500 to-blue-600',
  'bg-gradient-to-r from-purple-500 to-purple-600',
  'bg-gradient-to-r from-yellow-500 to-yellow-600',
  'bg-gradient-to-r from-green-500 to-green-600'
]

// 装饰性元素动画效果
const getDecorationStyle = (index) => {
  const styles = [
    'animate-float-slow',
    'animate-float-medium',
    'animate-float-fast'
  ]
  return styles[index % styles.length]
}

// 装饰性元素颜色
const getDecorationColor = (index) => {
  const colors = [
    'rgba(244, 114, 182, 0.3)', // 粉色
    'rgba(96, 165, 250, 0.3)',  // 蓝色
    'rgba(251, 207, 232, 0.3)', // 浅粉色
    'rgba(252, 211, 77, 0.3)'   // 黄色
  ]
  return colors[index % colors.length]
}

// 获取标签样式
const getTagClass = (index) => {
  return tagColors[index % tagColors.length]
}

// 格式化日期
const formatDate = (date) => {
  const [year, month] = date.split('-')
  const months = ['一月', '二月', '三月', '四月', '五月', '六月', '七月', '八月', '九月', '十月', '十一月', '十二月']
  return `${year}年 ${months[parseInt(month) - 1]}`
}

// 关闭模态框 - 添加动画效果
const close = () => {
  // 停止视频播放
  if (videoRef.value) {
    videoRef.value.pause()
    videoRef.value.currentTime = 0
  }
  
  // 恢复背景页面滚动
  document.body.style.overflow = ''
  document.body.style.paddingRight = ''
  
  // 添加退出动画
  if (modalRef.value) {
    gsap.to(modalRef.value, {
      scale: 0.9,
      opacity: 0,
      duration: 0.3,
      ease: 'power2.out',
      onComplete: () => {
        emit('close')
      }
    })
  } else {
    emit('close')
  }
}

// 视频开始加载
const onVideoLoadStart = () => {
  console.log('视频开始加载...', props.item?.videoUrl)
}

// 视频可以播放
const onVideoCanPlay = () => {
  console.log('视频可以播放')
}

// 视频加载完成
const onVideoLoaded = () => {
  videoLoaded.value = true
  console.log('视频加载完成:', props.item?.videoUrl)
  
  // 视频加载完成后的微小动画效果
  if (videoRef.value) {
    gsap.from(videoRef.value, {
      opacity: 0.8,
      duration: 0.5,
      ease: 'power2.out'
    })
  }
}

// 视频加载错误
const onVideoError = (e) => {
  videoError.value = e
  console.error('视频加载失败:', props.item?.videoUrl, e)
}

// 切换播放状态
const togglePlay = () => {
  if (videoRef.value) {
    if (isPlaying.value) {
      videoRef.value.pause()
    } else {
      // 尝试播放，并处理可能的错误
      const playPromise = videoRef.value.play()
      if (playPromise !== undefined) {
        playPromise
          .then(() => {
            console.log('视频播放成功')
          })
          .catch(error => {
            console.error('视频播放失败:', error)
            // 改进的错误提示
            const errorMsg = document.createElement('div')
            errorMsg.className = 'fixed top-4 right-4 bg-red-500 text-white px-4 py-2 rounded-full z-50 shadow-lg animate-fade-out'
            errorMsg.textContent = '视频播放失败，请点击视频控制栏的播放按钮'
            document.body.appendChild(errorMsg)
            setTimeout(() => errorMsg.remove(), 3000)
          })
      }
    }
  }
}

// 视频播放事件
const onVideoPlay = () => {
  isPlaying.value = true
}

// 视频暂停事件
const onVideoPause = () => {
  isPlaying.value = false
}

// 监听 item 变化，执行入场动画
watch(() => props.item, async (newItem) => {
  if (newItem) {
    isModalOpen.value = true
    // 重置状态
    isPlaying.value = false
    videoLoaded.value = false
    videoError.value = null
    
    // 禁止背景页面滚动
    document.body.style.overflow = 'hidden'
    document.body.style.paddingRight = `${window.innerWidth - document.documentElement.clientWidth}px` // 补偿滚动条宽度
    
    await nextTick()
    if (modalRef.value) {
      // 优化入场动画
      gsap.fromTo(modalRef.value, 
        {
          scale: 0.8,
          opacity: 0,
          y: 20
        },
        {
          scale: 1,
          opacity: 1,
          y: 0,
          duration: 0.5,
          ease: 'elastic.out(1, 0.5)',
          onComplete: () => {
            // 入场动画完成后，为装饰性元素添加动画
            animateDecorations()
          }
        }
      )
    }
    
    // 确保视频元素存在后再加载
    if (videoRef.value) {
      try {
        videoRef.value.load()
        console.log('开始加载视频:', newItem.videoUrl)
      } catch (error) {
        console.error('视频加载出错:', error)
        videoError.value = error
      }
    }
  } else {
    isModalOpen.value = false
    // 恢复背景页面滚动
    document.body.style.overflow = ''
    document.body.style.paddingRight = ''
  }
})

// 装饰性元素动画
const animateDecorations = () => {
  const decorations = modalRef.value?.querySelectorAll('.modal-overlay > .absolute.rounded-full')
  if (decorations) {
    decorations.forEach((decor, index) => {
      gsap.to(decor, {
        x: Math.random() * 40 - 20,
        y: Math.random() * 40 - 20,
        duration: 8 + Math.random() * 10,
        ease: 'power2.inOut',
        repeat: -1,
        repeatType: 'reverse'
      })
    })
  }
}

// ESC 键关闭
const handleKeydown = (e) => {
  if (e.key === 'Escape' && isModalOpen.value) {
    close()
  }
}

// 增强的键盘事件监听
onMounted(() => {
  window.addEventListener('keydown', handleKeydown)
})

onUnmounted(() => {
  window.removeEventListener('keydown', handleKeydown)
})
</script>

<style scoped>
/* 全局动画定义 */
@keyframes fadeIn {
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
}

@keyframes spin {
  0% { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
}

@keyframes float-slow {
  0%, 100% { transform: translateY(0px); }
  50% { transform: translateY(-20px); }
}

@keyframes float-medium {
  0%, 100% { transform: translateY(0px); }
  50% { transform: translateY(-15px); }
}

@keyframes float-fast {
  0%, 100% { transform: translateY(0px); }
  50% { transform: translateY(-10px); }
}

@keyframes fade-out {
  0% { opacity: 1; transform: translateY(0); }
  90% { opacity: 1; }
  100% { opacity: 0; transform: translateY(-20px); }
}

/* 模态框样式 */
.modal-overlay {
  animation: fadeIn 0.5s ease-out;
  background: linear-gradient(to bottom right, rgba(244, 114, 182, 0.7), rgba(59, 130, 246, 0.7));
}

.modal-content {
  position: relative;
  box-shadow: 
    0 25px 50px rgba(244, 114, 182, 0.3), 
    0 0 100px rgba(59, 130, 246, 0.2),
    0 0 0 1px rgba(255, 255, 255, 0.1);
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}

/* 装饰性元素 */
.animate-float-slow {
  animation: float-slow 6s ease-in-out infinite;
}

.animate-float-medium {
  animation: float-medium 4s ease-in-out infinite;
}

.animate-float-fast {
  animation: float-fast 3s ease-in-out infinite;
}

.animate-fade-out {
  animation: fade-out 3s forwards;
}

/* 加载动画 */
.loading-spinner {
  width: 50px;
  height: 50px;
  margin: 0 auto;
  border: 4px solid rgba(255, 255, 255, 0.3);
  border-top: 4px solid #ff9a9e;
  border-radius: 50%;
  animation: spin 1s linear infinite;
}

/* 模态框过渡动画 */
.modal-enter-active,
.modal-leave-active {
  transition: opacity 0.5s ease;
}

.modal-enter-from,
.modal-leave-to {
  opacity: 0;
}

.modal-enter-active .modal-content,
.modal-leave-active .modal-content {
  transition: transform 0.5s ease, opacity 0.5s ease, box-shadow 0.5s ease;
}

.modal-enter-from .modal-content {
  transform: scale(0.8) translateY(20px);
  opacity: 0;
  box-shadow: 
    0 10px 30px rgba(244, 114, 182, 0.2), 
    0 0 50px rgba(59, 130, 246, 0.1);
}

.modal-leave-to .modal-content {
  transform: scale(0.9) translateY(10px);
  opacity: 0;
  box-shadow: 
    0 10px 20px rgba(244, 114, 182, 0.1), 
    0 0 30px rgba(59, 130, 246, 0.05);
}

/* 滚动条样式 */
.modal-content::-webkit-scrollbar {
  width: 10px;
}

.modal-content::-webkit-scrollbar-track {
  background: rgba(255, 255, 255, 0.1);
  border-radius: 5px;
  margin: 20px 0;
}

.modal-content::-webkit-scrollbar-thumb {
  background: linear-gradient(to bottom, #ff9a9e, #fad0c4, #fad0c4, #c2e9fb);
  border-radius: 5px;
  border: 2px solid transparent;
  background-clip: padding-box;
  transition: all 0.3s ease;
}

.modal-content::-webkit-scrollbar-thumb:hover {
  background: linear-gradient(to bottom, #ff6b6b, #feca57, #48dbfb, #54a0ff);
  transform: scaleX(1.2);
  box-shadow: 0 0 10px rgba(255, 107, 107, 0.3);
}

/* 文字阴影效果 */
.text-shadow-lg {
  text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.1);
}

/* 媒体查询以提高响应式体验 */
@media (max-width: 768px) {
  .modal-content {
    margin: 20px;
    max-height: calc(100vh - 40px);
  }
  
  .video-container {
  min-height: 350px !important;
  position: relative;
  z-index: 20;
}

.video-container video {
  position: relative;
  z-index: 10;
}
  
  .actions {
    flex-direction: column;
    gap: 12px;
  }
  
  .actions button {
    width: 100%;
    justify-content: center;
  }
  
  h2 {
    font-size: 2.5rem !important;
  }
  
  .tags {
    margin-bottom: 4rem;
  }
}

@media (max-width: 480px) {
  h2 {
    font-size: 2rem !important;
  }
  
  .video-container {
    min-height: 220px !important;
  }
  
  .content-info {
    padding: 1.5rem;
    overflow-y: auto;
    flex-grow: 1;
  }
}

/* 按钮悬停增强效果 */
.btn-primary:hover,
.btn-secondary:hover,
.btn-yellow:hover {
  position: relative;
  overflow: hidden;
}

.btn-primary:hover::after,
.btn-secondary:hover::after,
.btn-yellow:hover::after {
  content: '';
  position: absolute;
  top: 50%;
  left: 50%;
  width: 0;
  height: 0;
  background: rgba(255, 255, 255, 0.3);
  border-radius: 50%;
  transform: translate(-50%, -50%);
  animation: ripple 0.6s ease-out;
}

@keyframes ripple {
  0% {
    width: 0;
    height: 0;
  }
  100% {
    width: 300px;
    height: 300px;
    opacity: 0;
  }
}
</style>
