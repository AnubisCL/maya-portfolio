<template>
  <div class="timeline-container min-h-screen py-20 px-6 relative" ref="containerRef">
    <!-- 装饰性背景元素 -->
    <div class="decorative-circles absolute inset-0 pointer-events-none">
      <div class="absolute top-20 right-20 w-40 h-40 bg-pink-100 rounded-full opacity-50"></div>
      <div class="absolute bottom-20 left-20 w-60 h-60 bg-blue-100 rounded-full opacity-40"></div>
      <div class="absolute top-1/3 left-1/4 w-24 h-24 bg-yellow-100 rounded-full opacity-60"></div>
      <div class="absolute bottom-1/3 right-1/4 w-32 h-32 bg-purple-100 rounded-full opacity-40"></div>
    </div>
    
    <!-- 漂浮的装饰元素 -->
    <div class="floating-decorations absolute inset-0 pointer-events-none">
      <div class="float-element absolute top-1/4 left-1/5 text-4xl">💖</div>
      <div class="float-element absolute top-1/2 right-1/6 text-3xl">🌸</div>
      <div class="float-element absolute bottom-1/3 left-1/3 text-2xl">🌟</div>
      <div class="float-element absolute bottom-1/4 right-1/5 text-3xl">✨</div>
    </div>

    <!-- 标题 -->
    <div class="text-center mb-16" ref="headerRef">
      <h2 class="text-5xl font-bold gradient-text mb-4">作品时间线 ✨</h2>
      <p class="text-light-700 text-lg">滚动鼠标查看我的可爱创作历程 💫</p>
    </div>

    <!-- 时间线主体 -->
    <div class="timeline-wrapper max-w-7xl mx-auto relative">
      <!-- 中心线 - 三丽鸥风格渐变 -->
      <div class="timeline-line absolute left-1/2 transform -translate-x-1/2 w-1 bg-gradient-to-b from-pink-300 via-pink-400 to-blue-300 h-full"></div>

      <!-- 时间线项目 -->
      <div 
        v-for="(item, index) in items" 
        :key="item.id"
        :ref="el => itemRefs[index] = el"
        class="timeline-item mb-24 relative"
        :class="index % 2 === 0 ? 'timeline-item-left' : 'timeline-item-right'"
        @click="selectItem(item)"
      >
        <!-- 时间点 - 改进为彩色圆形 -->
        <div 
          class="timeline-dot absolute left-1/2 transform -translate-x-1/2 w-8 h-8 bg-gradient-to-r from-pink-400 to-blue-400 rounded-full border-4 border-white z-10 cursor-pointer hover:scale-150 transition-all duration-300"
          :class="{ 'selected-dot': selectedItem?.id === item.id }"
        >
          <div class="absolute inset-0 rounded-full bg-white/50 animate-ping opacity-60"></div>
          <div class="absolute inset-0 flex items-center justify-center text-white text-xs">{{ index + 1 }}</div>
        </div>

        <!-- 内容卡片 -->
        <div 
          :class="index % 2 === 0 ? 'pr-[55%]' : 'pl-[55%]'"
          class="timeline-content"
        >
          <div 
            class="content-card glass-effect p-6 rounded-3xl cursor-pointer hover:bg-white/30 transition-all duration-500 group relative overflow-hidden"
            :class="{ 'selected': selectedItem?.id === item.id }"
          >
            <!-- 装饰性元素 -->
            <div class="absolute -top-6 -right-6 w-20 h-20 bg-pink-100 rounded-full opacity-60"></div>
            <div class="absolute -bottom-4 -left-4 w-16 h-16 bg-blue-100 rounded-full opacity-60"></div>
            
            <div class="relative z-10">
              <!-- 日期 -->
              <div class="date text-primary-500 font-bold text-lg mb-3">
                {{ formatDate(item.date) }} 📅
              </div>

              <!-- 标题 -->
              <h3 class="text-2xl font-bold text-light-800 mb-3 group-hover:text-primary-500 transition-colors">
                {{ item.title }}
                <span class="inline-block ml-2 text-xl transform transition-transform group-hover:scale-125">
                  {{ getRandomEmoji() }}
                </span>
              </h3>

              <!-- 分类 - 彩色背景 -->
              <div class="category inline-block px-4 py-1.5 bg-gradient-to-r from-pink-100 to-pink-200 text-primary-600 rounded-full text-sm font-semibold mb-3">
                {{ item.category }}
              </div>

              <!-- 描述 -->
              <p class="text-light-700 mb-4 leading-relaxed">
                {{ item.description }}
              </p>

              <!-- 标签 - 更可爱的样式 -->
              <div class="tags flex flex-wrap gap-2 mb-4">
                <span 
                  v-for="tag in item.tags" 
                  :key="tag"
                  class="tag px-3 py-1 bg-pink-100 text-primary-500 rounded-full text-xs font-medium hover:bg-pink-200 hover:-translate-y-1 transition-all"
                >
                  #{{ tag }}
                </span>
              </div>

              <!-- 查看详情按钮 - 更生动的效果 -->
              <div class="mt-4 flex items-center text-primary-500 font-semibold group-hover:translate-x-2 transition-transform">
                <span>查看详情 💖</span>
                <svg class="w-5 h-5 ml-2 transform transition-transform group-hover:rotate-90" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"/>
                </svg>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- 滚动进度指示器 - 改进样式 -->
    <div class="scroll-progress fixed right-8 top-1/2 transform -translate-y-1/2 z-20">
      <div class="progress-bar w-2 h-64 bg-light-200 rounded-full overflow-hidden">
        <div 
          class="progress-fill w-full bg-gradient-to-b from-pink-400 to-blue-400 transition-all duration-300"
          :style="{ height: scrollProgress + '%' }"
        ></div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted, nextTick } from 'vue';
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { slideUpIn, staggerAnimation } from '@/utils/animations'

gsap.registerPlugin(ScrollTrigger)

const props = defineProps({
  items: {
    type: Array,
    required: true
  }
})

const emit = defineEmits(['selectItem'])

const containerRef = ref(null)
const headerRef = ref(null)
const itemRefs = ref([])
const selectedItem = ref(null)
const scrollProgress = ref(0)
// 当前活跃的卡片索引
const currentItemIndex = ref(0)

// 可爱表情数组
const emojis = ['🌸', '💖', '✨', '🌟', '💫', '💗', '💓', '💕']

// 获取随机表情
const getRandomEmoji = () => {
  return emojis[Math.floor(Math.random() * emojis.length)]
}

// 格式化日期
const formatDate = (date) => {
  const [year, month] = date.split('-')
  const months = ['一月', '二月', '三月', '四月', '五月', '六月', '七月', '八月', '九月', '十月', '十一月', '十二月']
  return `${year}年 ${months[parseInt(month) - 1]}`
}

// 选择项目 - 添加动画效果
const selectItem = (item) => {
  selectedItem.value = item
  emit('selectItem', item)
  
  // 更新当前活跃索引
  const index = props.items.findIndex(i => i.id === item.id)
  if (index !== -1) {
    currentItemIndex.value = index
  }
  
  // 添加选择时的动画效果
  const cards = document.querySelectorAll('.content-card')
  gsap.to(cards, { scale: 0.98, duration: 0.2, yoyo: true, repeat: 1, ease: 'power2.inOut' })
}

// 滚动到指定索引的卡片 - 不自动触发模态框
const scrollToItem = (index) => {
  if (index < 0 || index >= props.items.length || !itemRefs.value[index]) return
  
  // 先更新状态，再滚动，确保高亮立即生效
  selectedItem.value = props.items[index]
  currentItemIndex.value = index
  // 移除自动触发selectItem事件，只在用户点击时触发
  
  const item = itemRefs.value[index]
  // 滚动到卡片位置（稍微居中）
  item.scrollIntoView({
    behavior: 'smooth',
    block: 'center',
    inline: 'center'
  })
  
  // 添加滚动到新卡片的动画效果
  const newCard = item.querySelector('.content-card')
  gsap.fromTo(newCard, 
    { scale: 0.95, opacity: 0.8 },
    { scale: 1, opacity: 1, duration: 0.5, ease: 'back.out(1.2)' }
  )
}

// 计算滚动进度
const updateScrollProgress = () => {
  const container = containerRef.value
  if (!container) return
  
  const rect = container.getBoundingClientRect()
  const windowHeight = window.innerHeight
  const containerHeight = container.offsetHeight
  
  // 计算容器在视口中的位置
  const scrolled = Math.max(0, windowHeight - rect.top)
  const total = containerHeight + windowHeight
  const progress = Math.min(100, (scrolled / total) * 100)
  
  scrollProgress.value = progress
}

// 鼠标滚轮事件处理
const handleWheel = (e) => {
  e.preventDefault()
  
  // 根据滚轮方向切换到下一个或上一个卡片
  const direction = e.deltaY > 0 ? 1 : -1
  const newIndex = currentItemIndex.value + direction
  
  // 确保索引在有效范围内
  if (newIndex >= 0 && newIndex < props.items.length) {
    scrollToItem(newIndex)
  }
}

// 装饰性动画
const setupDecorativeAnimations = () => {
  // 浮动元素动画
  const floatElements = document.querySelectorAll('.float-element')
  floatElements.forEach((element, index) => {
    gsap.to(element, {
      y: [0, -15, 0, 15, 0],
      rotate: [0, 5, 0, -5, 0],
      duration: 8 + index * 2,
      repeat: -1,
      ease: 'sine.inOut'
    })
  })
  
  // 装饰性圆形动画
  const decorativeCircles = document.querySelectorAll('.decorative-circles .absolute')
  decorativeCircles.forEach((circle, index) => {
    gsap.to(circle, {
      scale: [1, 1.1, 1],
      rotate: [0, 10, 0],
      duration: 10 + index * 2,
      repeat: -1,
      ease: 'sine.inOut'
    })
  })
}

onMounted(() => {
  // 默认高亮第0个卡片但不自动触发模态框
  if (props.items.length > 0) {
    selectedItem.value = props.items[0]
    currentItemIndex.value = 0
    // 移除自动触发selectItem事件，确保只在用户交互时显示视频博客框
    
    // 使用nextTick确保DOM已经完全渲染，itemRefs已经初始化
    nextTick(() => {
      // 直接调用scrollToItem函数，它会处理滚动和高亮
      scrollToItem(0)
    })
  }
  
  // 标题入场动画 - 更生动的效果
  gsap.fromTo(headerRef.value, 
    { opacity: 0, y: 30 },
    { 
      opacity: 1, 
      y: 0, 
      duration: 0.8,
      ease: 'back.out(1.5)'
    }
  )
  
  // 标题表情动画
  gsap.fromTo(headerRef.value.querySelector('h2 span'),
    { opacity: 0, scale: 0, rotation: -30 },
    { 
      opacity: 1, 
      scale: 1, 
      rotation: 0,
      duration: 0.5,
      delay: 0.3,
      ease: 'back.out(2)'
    }
  )

  // 时间线项目滚动动画 - 更丰富的效果
  setTimeout(() => {
    itemRefs.value.forEach((item, index) => {
      if (!item) return

      // 滚动触发动画
      ScrollTrigger.create({
        trigger: item,
        start: 'top 75%',
        end: 'bottom 25%',
        onEnter: () => {
          // 主元素动画
          gsap.from(item, {
            x: index % 2 === 0 ? -120 : 120,
            opacity: 0,
            duration: 0.9,
            ease: 'power3.out'
          })
          
          // 时间点动画
          const dot = item.querySelector('.timeline-dot')
          gsap.from(dot, {
            scale: 0,
            opacity: 0,
            duration: 0.6,
            ease: 'back.out(2)',
            delay: 0.2
          })
          
          // 卡片动画
          const card = item.querySelector('.content-card')
          gsap.from(card, {
            opacity: 0,
            y: 30,
            duration: 0.8,
            ease: 'power3.out',
            delay: 0.3
          })
          
          // 卡片内装饰元素动画
          gsap.from(card.querySelectorAll('.absolute'), {
            opacity: 0,
            scale: 0.5,
            duration: 0.6,
            delay: 0.5,
            stagger: 0.1,
            ease: 'back.out(1.5)'
          })
        },
        onEnterBack: () => {
          // 同上的回退动画
          gsap.from(item, {
            x: index % 2 === 0 ? -120 : 120,
            opacity: 0,
            duration: 0.9,
            ease: 'power3.out'
          })
        }
      })

      // 移除可能导致颜色显示异常的视差效果
      
      // 鼠标悬停动画效果
      const card = item.querySelector('.content-card')
      card.addEventListener('mouseenter', () => {
        if (selectedItem.value?.id !== props.items[index].id) {
          gsap.to(card, { scale: 1.03, rotationZ: index % 2 === 0 ? -1 : 1, duration: 0.3, ease: 'power2.out' })
        }
      })
      
      card.addEventListener('mouseleave', () => {
        if (selectedItem.value?.id !== props.items[index].id) {
          gsap.to(card, { scale: 1, rotationZ: 0, duration: 0.3, ease: 'power2.in' })
        }
      })
      
      // 点击卡片时滚动到该卡片位置并触发selectItem事件
      card.addEventListener('click', (e) => {
        e.stopPropagation()
        selectItem(props.items[index])
        scrollToItem(index)
      })
    })
  }, 500)

  // 设置装饰性动画
  setupDecorativeAnimations()

  // 监听滚动事件
  window.addEventListener('scroll', updateScrollProgress)
  window.addEventListener('wheel', handleWheel, { passive: false })
  
  // 初始化进度
  updateScrollProgress()
})

onUnmounted(() => {
  // 清理事件监听
  window.removeEventListener('scroll', updateScrollProgress)
  window.removeEventListener('wheel', handleWheel)
  
  // 清理 ScrollTrigger
  ScrollTrigger.getAll().forEach(trigger => trigger.kill())
})
</script>

<style scoped>
.timeline-container {
  background: linear-gradient(180deg, #fffaff 0%, #fef6ff 25%, #f9fbff 50%, #fef6ff 75%, #fffaff 100%);
  position: relative;
  overflow: hidden;
}

.timeline-line {
  box-shadow: 0 0 30px rgba(255, 145, 180, 0.4), 0 0 60px rgba(145, 180, 255, 0.2);
}

.timeline-dot {
  box-shadow: 0 0 20px rgba(255, 145, 180, 0.6), 0 0 40px rgba(145, 180, 255, 0.3);
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}

.timeline-dot:hover {
  box-shadow: 0 0 25px rgba(255, 145, 180, 0.8), 0 0 50px rgba(145, 180, 255, 0.5);
}

.content-card {
  transform-origin: center;
  box-shadow: 0 10px 40px rgba(255, 145, 180, 0.15);
  background: rgba(255, 255, 255, 0.95);
  transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
  border: 2px solid transparent;
}

.content-card:hover {
  box-shadow: 0 20px 60px rgba(255, 145, 180, 0.3), 0 0 80px rgba(145, 180, 255, 0.2);
  transform: translateY(-8px);
  background: rgba(255, 255, 255, 0.98);
  border-color: rgba(255, 145, 180, 0.3);
}

.content-card.selected {
  background: rgba(255, 145, 180, 0.1);
  border: 2px solid rgba(255, 145, 180, 0.5);
  box-shadow: 0 20px 80px rgba(255, 145, 180, 0.4);
}

/* 左侧卡片选中样式 - 确保位置正确 */
.timeline-item-left .content-card.selected {
  transform: scale(1.05) translateY(-5px) translateX(5px);
}

/* 右侧卡片选中样式 - 确保位置正确 */
.timeline-item-right .content-card.selected {
  transform: scale(1.05) translateY(-5px) translateX(-5px);
}

/* 选中的时间点样式 */
.timeline-dot.selected-dot {
  background: linear-gradient(135deg, #FF4585 0%, #FF6E9E 100%);
  transform: scale(1.2) translateX(-50%);
  box-shadow: 0 0 30px rgba(255, 145, 180, 0.8), 0 0 60px rgba(255, 145, 180, 0.4);
  animation: pulse-strong 1.5s infinite;
}

@keyframes pulse-strong {
  0% {
    box-shadow: 0 0 30px rgba(255, 145, 180, 0.8), 0 0 60px rgba(255, 145, 180, 0.4);
  }
  50% {
    box-shadow: 0 0 40px rgba(255, 145, 180, 1), 0 0 80px rgba(255, 145, 180, 0.6);
  }
  100% {
    box-shadow: 0 0 30px rgba(255, 145, 180, 0.8), 0 0 60px rgba(255, 145, 180, 0.4);
  }
}

.timeline-item-left .content-card {
  text-align: right;
}

.timeline-item-right .content-card {
  text-align: left;
}

.scroll-progress {
  opacity: 0.8;
  transition: opacity 0.3s;
}

.scroll-progress:hover {
  opacity: 1;
}

.progress-bar {
  box-shadow: 0 0 10px rgba(255, 145, 180, 0.4);
}

.decorative-circles {
  position: absolute;
  inset: 0;
  z-index: 0;
}

.floating-decorations {
  position: absolute;
  inset: 0;
  z-index: 0;
}

.float-element {
  opacity: 0.7;
}

/* 响应式调整 */
@media (max-width: 768px) {
  .timeline-item-left,
  .timeline-item-right {
    padding-left: 2rem !important;
    padding-right: 0 !important;
  }

  .timeline-item-left .content-card,
  .timeline-item-right .content-card {
    text-align: left;
  }

  .timeline-line {
    left: 1rem !important;
  }

  .timeline-dot {
    left: 1rem !important;
    transform: translateX(0) !important;
  }
  
  .timeline-dot:hover {
    transform: scale(1.5) translateX(0) !important;
  }
  
  h2.text-5xl {
    font-size: 3rem;
  }
  
  .floating-decorations {
    display: none;
  }
}
</style>
