<template>
  <transition name="modal">
    <div 
      v-if="item" 
      class="modal-overlay fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
      @click.self="close"
    >
      <div 
        ref="modalRef"
        class="modal-content glass-effect rounded-2xl max-w-5xl w-full max-h-[90vh] overflow-y-auto relative"
      >
        <!-- ESC 退出提示 -->
        <div class="esc-hint absolute top-4 left-4 z-10 glass-effect px-4 py-2 rounded-full text-white text-sm flex items-center gap-2 animate-pulse">
          <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 19l-7-7m0 0l7-7m-7 7h18"/>
          </svg>
          <span>按 <kbd class="px-2 py-1 bg-white/20 rounded">ESC</kbd> 退出</span>
        </div>

        <!-- 关闭按钮 -->
        <button 
          class="close-btn absolute top-4 right-4 z-10 w-10 h-10 rounded-full glass-effect flex items-center justify-center hover:bg-red-500/30 transition-all duration-300"
          @click="close"
        >
          <svg class="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/>
          </svg>
        </button>

        <!-- 视频播放器 -->
        <div class="video-container relative bg-black rounded-t-2xl" style="aspect-ratio: 16/9; min-height: 400px;">
          <!-- 视频加载提示 -->
          <div v-if="!videoLoaded && !videoError" class="absolute inset-0 flex items-center justify-center bg-black/60 z-20">
            <div class="text-white text-center">
              <div class="loading-spinner mb-3"></div>
              <p>视频加载中...</p>
            </div>
          </div>
          
          <!-- 视频错误提示 -->
          <div v-if="videoError" class="absolute inset-0 flex items-center justify-center bg-red-900/60 z-20">
            <div class="text-white text-center p-6">
              <svg class="w-16 h-16 mx-auto mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/>
              </svg>
              <p class="text-lg font-bold mb-2">视频加载失败</p>
              <p class="text-sm opacity-80">{{ item.videoUrl }}</p>
            </div>
          </div>
          
          <video 
            ref="videoRef"
            :src="item.videoUrl"
            :poster="item.thumbnail"
            class="w-full h-full object-contain"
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

          <!-- 自定义播放控制层 - 暂时禁用以排查问题 -->
          <!-- 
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
          -->
        </div>

        <!-- 作品信息 -->
        <div class="content-info p-8">
          <!-- 标题和日期 -->
          <div class="header mb-6">
            <div class="flex items-start justify-between mb-4">
              <h2 class="text-4xl font-bold gradient-text flex-1">
                {{ item.title }}
              </h2>
              <div class="date text-primary-400 font-bold text-lg ml-4">
                {{ formatDate(item.date) }}
              </div>
            </div>
            
            <!-- 分类 -->
            <div class="category inline-block px-4 py-2 bg-primary-500/20 text-primary-600 rounded-full font-semibold">
              {{ item.category }}
            </div>
          </div>

          <!-- 描述 -->
          <div class="description mb-6">
            <h3 class="text-xl font-bold text-dark-800 mb-3">作品描述</h3>
            <p class="text-dark-600 leading-relaxed text-lg">
              {{ item.description }}
            </p>
          </div>

          <!-- 详细信息 -->
          <div class="details mb-6">
            <h3 class="text-xl font-bold text-dark-800 mb-3">详细信息</h3>
            <p class="text-dark-600 leading-relaxed">
              {{ item.details }}
            </p>
          </div>

          <!-- 标签 -->
          <div class="tags">
            <h3 class="text-xl font-bold text-dark-800 mb-3">技术标签</h3>
            <div class="flex flex-wrap gap-3">
              <span 
                v-for="tag in item.tags" 
                :key="tag"
                class="tag px-4 py-2 bg-gradient-to-r from-primary-500 to-primary-600 text-white rounded-full font-medium hover:shadow-lg hover:scale-105 transition-all duration-300 cursor-default"
              >
                #{{ tag }}
              </span>
            </div>
          </div>

          <!-- 操作按钮 -->
          <div class="actions mt-8 flex gap-4">
            <button class="btn-primary flex items-center">
              <svg class="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"/>
              </svg>
              下载视频
            </button>
            <button class="btn-secondary flex items-center">
              <svg class="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z"/>
              </svg>
              分享作品
            </button>
          </div>
        </div>
      </div>
    </div>
  </transition>
</template>

<script setup>
import { ref, watch, nextTick } from 'vue'
import { gsap } from 'gsap'
import { scaleIn } from '@/utils/animations'

const props = defineProps({
  item: {
    type: Object,
    default: null
  }
})

const emit = defineEmits(['close'])

const modalRef = ref(null)
const videoRef = ref(null)
const isPlaying = ref(false)
const videoLoaded = ref(false)
const videoError = ref(null)

// 格式化日期
const formatDate = (date) => {
  const [year, month] = date.split('-')
  const months = ['一月', '二月', '三月', '四月', '五月', '六月', '七月', '八月', '九月', '十月', '十一月', '十二月']
  return `${year}年 ${months[parseInt(month) - 1]}`
}

// 关闭模态框
const close = () => {
  // 停止视频播放
  if (videoRef.value) {
    videoRef.value.pause()
    videoRef.value.currentTime = 0
  }
  emit('close')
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
  
  // 输出视频元素的实际尺寸
  if (videoRef.value) {
    console.log('视频元素尺寸:', {
      videoWidth: videoRef.value.videoWidth,
      videoHeight: videoRef.value.videoHeight,
      clientWidth: videoRef.value.clientWidth,
      clientHeight: videoRef.value.clientHeight,
      offsetWidth: videoRef.value.offsetWidth,
      offsetHeight: videoRef.value.offsetHeight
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
            // 如果自动播放失败，可能需要用户交互
            alert('视频播放失败，请点击视频控制栏的播放按钮')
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
    // 重置状态
    isPlaying.value = false
    videoLoaded.value = false
    videoError.value = null
    
    await nextTick()
    if (modalRef.value) {
      // 确保动画完成后设置最终状态
      const animation = scaleIn(modalRef.value, 0.5, 0)
      
      // 监听动画完成事件
      animation.then(() => {
        // 确保最终状态正确
        modalRef.value.style.opacity = '1'
        modalRef.value.style.transform = ''
      }).catch(() => {
        // 如果动画失败，直接设置最终状态
        modalRef.value.style.opacity = '1'
        modalRef.value.style.transform = ''
      })
    }
    
    // 确保视频元素存在后再加载
    if (videoRef.value) {
      videoRef.value.load()
      console.log('开始加载视频:', newItem.videoUrl)
    }
  }
})

// ESC 键关闭
const handleKeydown = (e) => {
  if (e.key === 'Escape') {
    close()
  }
}

// 添加/移除键盘事件监听
watch(() => props.item, (newItem) => {
  if (newItem) {
    window.addEventListener('keydown', handleKeydown)
  } else {
    window.removeEventListener('keydown', handleKeydown)
  }
})
</script>

<style scoped>
.modal-overlay {
  animation: fadeIn 0.3s ease-out;
  background: rgba(26, 22, 37, 0.85);
}

.modal-content {
  position: relative;
  box-shadow: 0 25px 50px rgba(236, 72, 153, 0.3), 0 0 100px rgba(139, 92, 246, 0.2);
}

.play-button {
  box-shadow: 0 10px 30px rgba(236, 72, 153, 0.5), 0 0 60px rgba(139, 92, 246, 0.3);
}

/* 加载动画 */
.loading-spinner {
  width: 40px;
  height: 40px;
  margin: 0 auto;
  border: 4px solid rgba(236, 72, 153, 0.3);
  border-top: 4px solid #ec4899;
  border-radius: 50%;
  animation: spin 1s linear infinite;
}

@keyframes spin {
  0% { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
}

/* 模态框过渡动画 */
.modal-enter-active,
.modal-leave-active {
  transition: opacity 0.3s ease;
}

.modal-enter-from,
.modal-leave-to {
  opacity: 0;
}

.modal-enter-active .modal-content,
.modal-leave-active .modal-content {
  transition: transform 0.3s ease, opacity 0.3s ease;
}

.modal-enter-from .modal-content,
.modal-leave-to .modal-content {
  transform: scale(0.9);
  opacity: 0;
}

/* 滚动条样式 */
.modal-content::-webkit-scrollbar {
  width: 8px;
}

.modal-content::-webkit-scrollbar-track {
  background: rgba(255, 255, 255, 0.1);
}

.modal-content::-webkit-scrollbar-thumb {
  background: rgba(14, 165, 233, 0.5);
  border-radius: 4px;
}

.modal-content::-webkit-scrollbar-thumb:hover {
  background: rgba(14, 165, 233, 0.7);
}

@keyframes fadeIn {
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
}
</style>
