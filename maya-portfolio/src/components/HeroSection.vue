<template>
  <div class="hero-section min-h-screen flex items-center justify-center relative overflow-hidden">
    <!-- 背景动画元素 -->
    <div class="background-elements absolute inset-0 pointer-events-none">
      <div 
        v-for="i in 20" 
        :key="i" 
        class="floating-particle absolute rounded-full bg-primary-500/20"
        :style="getParticleStyle(i)"
      ></div>
    </div>

    <!-- 主内容 -->
    <div class="content-wrapper relative z-10 text-center px-6">
      <!-- 头像 -->
      <div 
        ref="avatarRef" 
        class="avatar-container mb-8 inline-block"
      >
        <div class="avatar-wrapper relative">
          <img 
            :src="info.avatar" 
            :alt="info.name"
            class="w-48 h-48 rounded-full border-4 border-primary-500 shadow-2xl object-cover"
          />
          <div class="avatar-ring absolute inset-0 rounded-full border-4 border-primary-400 animate-ping opacity-20"></div>
        </div>
      </div>

      <!-- 个人信息 -->
      <div class="personal-info">
        <h1 
          ref="nameRef" 
          class="text-6xl font-bold mb-4 gradient-text"
        >
          {{ info.name }}
        </h1>
        <p 
          ref="titleRef" 
          class="text-2xl text-primary-400 mb-6 font-light"
        >
          {{ info.title }}
        </p>
        <p 
          ref="bioRef" 
          class="text-lg text-dark-600 max-w-2xl mx-auto mb-12"
        >
          {{ info.bio }}
        </p>
      </div>

      <!-- 联系方式 -->
      <div 
        ref="contactsRef" 
        class="contacts-grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 max-w-4xl mx-auto mb-12"
      >
        <div 
          v-for="(contact, index) in info.contacts" 
          :key="index"
          class="contact-item glass-effect p-4 rounded-lg hover:bg-white/20 transition-all duration-300 cursor-pointer group"
          @mouseenter="onContactHover"
        >
          <div class="flex items-center space-x-3">
            <span class="text-3xl group-hover:scale-125 transition-transform duration-300">
              {{ contact.icon }}
            </span>
            <div class="text-left">
              <p class="text-sm text-dark-500 font-semibold">{{ contact.label }}</p>
              <p class="text-dark-700 group-hover:text-primary-400 transition-colors">
                {{ contact.value }}
              </p>
            </div>
          </div>
        </div>
      </div>

      <!-- 社交链接 -->
      <div 
        ref="socialRef" 
        class="social-links flex justify-center space-x-6 mb-12"
      >
        <a 
          v-for="(link, index) in info.socialLinks" 
          :key="index"
          :href="link.url"
          target="_blank"
          class="social-link glass-effect p-4 rounded-full hover:bg-primary-500/30 transition-all duration-300 hover:scale-110"
        >
          <span class="text-2xl">{{ link.icon }}</span>
        </a>
      </div>

      <!-- 向下滚动提示 -->
      <div 
        ref="scrollHintRef" 
        class="scroll-hint animate-bounce cursor-pointer"
        @click="scrollToPortfolio"
      >
        <div class="text-dark-500 mb-2">查看作品集</div>
        <svg 
          class="w-6 h-6 mx-auto text-primary-500" 
          fill="none" 
          stroke="currentColor" 
          viewBox="0 0 24 24"
        >
          <path 
            stroke-linecap="round" 
            stroke-linejoin="round" 
            stroke-width="2" 
            d="M19 14l-7 7m0 0l-7-7m7 7V3"
          />
        </svg>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { gsap } from 'gsap'
import { scaleIn, slideUpIn, staggerAnimation, floatAnimation } from '@/utils/animations'

const props = defineProps({
  info: {
    type: Object,
    required: true
  }
})

const emit = defineEmits(['scrollToPortfolio'])

const avatarRef = ref(null)
const nameRef = ref(null)
const titleRef = ref(null)
const bioRef = ref(null)
const contactsRef = ref(null)
const socialRef = ref(null)
const scrollHintRef = ref(null)

// 生成粒子样式
const getParticleStyle = (index) => {
  const size = Math.random() * 60 + 20
  const top = Math.random() * 100
  const left = Math.random() * 100
  const duration = Math.random() * 10 + 10
  const delay = Math.random() * 5
  
  return {
    width: `${size}px`,
    height: `${size}px`,
    top: `${top}%`,
    left: `${left}%`,
    animationDuration: `${duration}s`,
    animationDelay: `${delay}s`
  }
}

// 联系方式悬停效果
const onContactHover = (e) => {
  gsap.to(e.currentTarget, {
    y: -5,
    duration: 0.3,
    ease: 'power2.out'
  })
  
  gsap.to(e.currentTarget, {
    y: 0,
    duration: 0.3,
    delay: 0.3,
    ease: 'power2.in'
  })
}

// 滚动到作品集
const scrollToPortfolio = () => {
  emit('scrollToPortfolio')
}

onMounted(() => {
  // 入场动画序列
  const timeline = gsap.timeline()
  
  timeline
    .add(() => scaleIn(avatarRef.value, 0.8, 0))
    .add(() => slideUpIn(nameRef.value, 0.6, 0.2), '-=0.4')
    .add(() => slideUpIn(titleRef.value, 0.6, 0.3), '-=0.4')
    .add(() => slideUpIn(bioRef.value, 0.6, 0.4), '-=0.4')
    .add(() => {
      const contactItems = contactsRef.value.querySelectorAll('.contact-item')
      staggerAnimation(contactItems, 0.5, 0.1)
    }, '-=0.3')
    .add(() => {
      const socialLinks = socialRef.value.querySelectorAll('.social-link')
      staggerAnimation(socialLinks, 0.5, 0.1)
    }, '-=0.5')
    .add(() => slideUpIn(scrollHintRef.value, 0.6, 0), '-=0.3')

  // 背景粒子浮动动画
  const particles = document.querySelectorAll('.floating-particle')
  particles.forEach((particle, index) => {
    gsap.to(particle, {
      y: `${Math.random() * 100 - 50}`,
      x: `${Math.random() * 100 - 50}`,
      duration: Math.random() * 5 + 5,
      repeat: -1,
      yoyo: true,
      ease: 'sine.inOut',
      delay: Math.random() * 2
    })
  })
})
</script>

<style scoped>
.hero-section {
  background: linear-gradient(135deg, #1a1625 0%, #2d1b3d 25%, #3f2854 50%, #2d1b3d 75%, #1a1625 100%);
  position: relative;
}

.avatar-wrapper {
  position: relative;
  display: inline-block;
}

.avatar-ring {
  animation-duration: 2s;
}

.floating-particle {
  opacity: 0.4;
  animation: float 10s ease-in-out infinite;
  background: linear-gradient(135deg, rgba(236, 72, 153, 0.3), rgba(139, 92, 246, 0.3));
  filter: blur(2px);
}

@keyframes float {
  0%, 100% {
    transform: translate(0, 0) scale(1);
  }
  25% {
    transform: translate(10px, -10px) scale(1.1);
  }
  50% {
    transform: translate(-5px, 5px) scale(0.9);
  }
  75% {
    transform: translate(-10px, -5px) scale(1.05);
  }
}
</style>
