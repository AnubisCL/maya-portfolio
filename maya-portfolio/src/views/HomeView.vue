<template>
  <div class="home-view">
    <!-- Hero Section -->
    <section id="hero">
      <HeroSection 
        :info="personalInfo" 
        @scrollToPortfolio="scrollToPortfolio"
      />
    </section>

    <!-- Timeline Section -->
    <section id="portfolio">
      <TimelineSection 
        :items="portfolioItems" 
        @selectItem="openPortfolioModal"
      />
    </section>

    <!-- Portfolio Modal -->
    <PortfolioModal 
      :item="selectedItem" 
      @close="closePortfolioModal"
    />

    <!-- 返回顶部按钮 -->
    <transition name="fade">
      <button 
        v-if="showBackToTop"
        class="back-to-top fixed bottom-8 right-8 z-40 w-14 h-14 rounded-full bg-gradient-to-r from-primary-500 to-primary-600 text-white flex items-center justify-center shadow-lg hover:shadow-2xl hover:scale-110 transition-all duration-300"
        @click="scrollToTop"
      >
        <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 10l7-7m0 0l7 7m-7-7v18"/>
        </svg>
      </button>
    </transition>

    <!-- 背景粒子效果 -->
    <div class="particles-bg fixed inset-0 pointer-events-none z-0">
      <canvas ref="particlesCanvas" class="w-full h-full"></canvas>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import { gsap } from 'gsap'
import HeroSection from '@/components/HeroSection.vue'
import TimelineSection from '@/components/TimelineSection.vue'
import PortfolioModal from '@/components/PortfolioModal.vue'
import { personalInfo, portfolioItems } from '@/data/mockData'

const selectedItem = ref(null)
const showBackToTop = ref(false)
const particlesCanvas = ref(null)

// 打开作品模态框
const openPortfolioModal = (item) => {
  selectedItem.value = item
  // 禁用背景滚动
  document.body.style.overflow = 'hidden'
}

// 关闭作品模态框
const closePortfolioModal = () => {
  selectedItem.value = null
  // 恢复背景滚动
  document.body.style.overflow = 'auto'
}

// 滚动到作品集
const scrollToPortfolio = () => {
  const portfolioSection = document.getElementById('portfolio')
  if (portfolioSection) {
    portfolioSection.scrollIntoView({ behavior: 'smooth' })
  }
}

// 滚动到顶部
const scrollToTop = () => {
  window.scrollTo({ top: 0, behavior: 'smooth' })
}

// 监听滚动显示返回顶部按钮
const handleScroll = () => {
  showBackToTop.value = window.scrollY > 500
}

// 粒子动画
class Particle {
  constructor(canvas) {
    this.canvas = canvas
    this.ctx = canvas.getContext('2d')
    this.reset()
  }

  reset() {
    this.x = Math.random() * this.canvas.width
    this.y = Math.random() * this.canvas.height
    this.vx = (Math.random() - 0.5) * 0.5
    this.vy = (Math.random() - 0.5) * 0.5
    this.radius = Math.random() * 2 + 1
    this.opacity = Math.random() * 0.5 + 0.2
  }

  update() {
    this.x += this.vx
    this.y += this.vy

    if (this.x < 0 || this.x > this.canvas.width) this.vx *= -1
    if (this.y < 0 || this.y > this.canvas.height) this.vy *= -1
  }

  draw() {
    this.ctx.beginPath()
    this.ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2)
    // 交替使用粉色和紫色
    const colors = [
      `rgba(236, 72, 153, ${this.opacity})`,
      `rgba(139, 92, 246, ${this.opacity})`,
      `rgba(249, 168, 212, ${this.opacity})`
    ]
    this.ctx.fillStyle = colors[Math.floor(Math.random() * colors.length)]
    this.ctx.fill()
  }
}

let particles = []
let animationId = null

const initParticles = () => {
  const canvas = particlesCanvas.value
  if (!canvas) return

  canvas.width = window.innerWidth
  canvas.height = window.innerHeight

  particles = Array.from({ length: 50 }, () => new Particle(canvas))
  animateParticles()
}

const animateParticles = () => {
  const canvas = particlesCanvas.value
  if (!canvas) return

  const ctx = canvas.getContext('2d')
  ctx.clearRect(0, 0, canvas.width, canvas.height)

  particles.forEach(particle => {
    particle.update()
    particle.draw()
  })

  animationId = requestAnimationFrame(animateParticles)
}

const resizeCanvas = () => {
  const canvas = particlesCanvas.value
  if (!canvas) return

  canvas.width = window.innerWidth
  canvas.height = window.innerHeight
}

onMounted(() => {
  window.addEventListener('scroll', handleScroll)
  window.addEventListener('resize', resizeCanvas)
  initParticles()
})

onUnmounted(() => {
  window.removeEventListener('scroll', handleScroll)
  window.removeEventListener('resize', resizeCanvas)
  
  if (animationId) {
    cancelAnimationFrame(animationId)
  }
  
  // 恢复滚动
  document.body.style.overflow = 'auto'
})
</script>

<style scoped>
.home-view {
  position: relative;
  min-height: 100vh;
}

.particles-bg {
  opacity: 0.3;
}

.back-to-top {
  animation: bounce-in 0.5s ease-out;
}

@keyframes bounce-in {
  0% {
    transform: scale(0) rotate(0deg);
    opacity: 0;
  }
  50% {
    transform: scale(1.2) rotate(180deg);
  }
  100% {
    transform: scale(1) rotate(360deg);
    opacity: 1;
  }
}

.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.3s ease, transform 0.3s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
  transform: scale(0.8) rotate(-90deg);
}
</style>
