<template>
  <div class="timeline-container min-h-screen py-20 px-6 relative" ref="containerRef">
    <!-- 标题 -->
    <div class="text-center mb-16" ref="headerRef">
      <h2 class="text-5xl font-bold gradient-text mb-4">作品时间线</h2>
      <p class="text-dark-600 text-lg">滚动鼠标查看我的动画作品历程</p>
    </div>

    <!-- 时间线主体 -->
    <div class="timeline-wrapper max-w-7xl mx-auto relative">
      <!-- 中心线 -->
      <div class="timeline-line absolute left-1/2 transform -translate-x-1/2 w-1 bg-gradient-to-b from-primary-500 via-primary-600 to-primary-500 h-full"></div>

      <!-- 时间线项目 -->
      <div 
        v-for="(item, index) in items" 
        :key="item.id"
        :ref="el => itemRefs[index] = el"
        class="timeline-item mb-24 relative"
        :class="index % 2 === 0 ? 'timeline-item-left' : 'timeline-item-right'"
        @click="selectItem(item)"
      >
        <!-- 时间点 -->
        <div class="timeline-dot absolute left-1/2 transform -translate-x-1/2 w-6 h-6 bg-primary-500 rounded-full border-4 border-dark-50 z-10 cursor-pointer hover:scale-150 transition-all duration-300">
          <div class="absolute inset-0 rounded-full bg-primary-400 animate-ping opacity-40"></div>
        </div>

        <!-- 内容卡片 -->
        <div 
          :class="index % 2 === 0 ? 'pr-[55%]' : 'pl-[55%]'"
          class="timeline-content"
        >
          <div 
            class="content-card glass-effect p-6 rounded-2xl cursor-pointer hover:bg-white/20 transition-all duration-300 group"
            :class="{ 'selected': selectedItem?.id === item.id }"
          >
            <!-- 日期 -->
            <div class="date text-primary-400 font-bold text-lg mb-3">
              {{ formatDate(item.date) }}
            </div>

            <!-- 标题 -->
            <h3 class="text-2xl font-bold text-dark-800 mb-3 group-hover:text-primary-500 transition-colors">
              {{ item.title }}
            </h3>

            <!-- 分类 -->
            <div class="category inline-block px-3 py-1 bg-primary-500/20 text-primary-600 rounded-full text-sm font-semibold mb-3">
              {{ item.category }}
            </div>

            <!-- 描述 -->
            <p class="text-dark-600 mb-4 leading-relaxed">
              {{ item.description }}
            </p>

            <!-- 标签 -->
            <div class="tags flex flex-wrap gap-2">
              <span 
                v-for="tag in item.tags" 
                :key="tag"
                class="tag px-3 py-1 bg-dark-200 text-dark-700 rounded-full text-xs font-medium hover:bg-primary-500 hover:text-white transition-colors"
              >
                #{{ tag }}
              </span>
            </div>

            <!-- 查看详情按钮 -->
            <div class="mt-4 flex items-center text-primary-500 font-semibold group-hover:translate-x-2 transition-transform">
              <span>查看详情</span>
              <svg class="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"/>
              </svg>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- 滚动进度指示器 -->
    <div class="scroll-progress fixed right-8 top-1/2 transform -translate-y-1/2 z-20">
      <div class="progress-bar w-1 h-64 bg-dark-200 rounded-full overflow-hidden">
        <div 
          class="progress-fill w-full bg-gradient-to-b from-primary-400 to-primary-600 transition-all duration-300"
          :style="{ height: scrollProgress + '%' }"
        ></div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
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

// 格式化日期
const formatDate = (date) => {
  const [year, month] = date.split('-')
  const months = ['一月', '二月', '三月', '四月', '五月', '六月', '七月', '八月', '九月', '十月', '十一月', '十二月']
  return `${year}年 ${months[parseInt(month) - 1]}`
}

// 选择项目
const selectItem = (item) => {
  selectedItem.value = item
  emit('selectItem', item)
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
  
  // 平滑滚动
  const delta = e.deltaY
  const scrollAmount = delta * 0.8
  
  window.scrollBy({
    top: scrollAmount,
    behavior: 'smooth'
  })
}

onMounted(() => {
  // 标题入场动画
  slideUpIn(headerRef.value, 0.8, 0.2)

  // 时间线项目滚动动画
  itemRefs.value.forEach((item, index) => {
    if (!item) return

    // 滚动触发动画
    ScrollTrigger.create({
      trigger: item,
      start: 'top 80%',
      end: 'bottom 20%',
      onEnter: () => {
        gsap.from(item, {
          x: index % 2 === 0 ? -100 : 100,
          opacity: 0,
          duration: 0.8,
          ease: 'power3.out'
        })
      },
      onEnterBack: () => {
        gsap.from(item, {
          x: index % 2 === 0 ? -100 : 100,
          opacity: 0,
          duration: 0.8,
          ease: 'power3.out'
        })
      }
    })

    // 视差效果
    gsap.to(item, {
      scrollTrigger: {
        trigger: item,
        start: 'top bottom',
        end: 'bottom top',
        scrub: 1
      },
      y: -30
    })
  })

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
  background: linear-gradient(180deg, #1a1625 0%, #2d1b3d 25%, #3f2854 50%, #2d1b3d 75%, #1a1625 100%);
  position: relative;
}

.timeline-line {
  box-shadow: 0 0 30px rgba(236, 72, 153, 0.4), 0 0 60px rgba(139, 92, 246, 0.2);
}

.timeline-dot {
  box-shadow: 0 0 20px rgba(236, 72, 153, 0.6), 0 0 40px rgba(139, 92, 246, 0.3);
}

.content-card {
  transform-origin: center;
  box-shadow: 0 10px 40px rgba(236, 72, 153, 0.15);
  background: rgba(255, 255, 255, 0.03);
}

.content-card:hover {
  box-shadow: 0 20px 60px rgba(236, 72, 153, 0.3), 0 0 80px rgba(139, 92, 246, 0.2);
  transform: translateY(-5px);
  background: rgba(255, 255, 255, 0.08);
}

.content-card.selected {
  background: rgba(236, 72, 153, 0.1);
  border: 2px solid rgba(236, 72, 153, 0.5);
}

.timeline-item-left .content-card {
  text-align: right;
}

.timeline-item-right .content-card {
  text-align: left;
}

.scroll-progress {
  opacity: 0.8;
}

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
  }
}
</style>
