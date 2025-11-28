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

    <!-- 装饰性圆点 -->
    <div class="absolute top-20 left-10 hidden lg:block">
      <div class="decorative-dot animate-pulse"></div>
    </div>
    <div class="absolute bottom-20 right-10 hidden lg:block">
      <div class="decorative-dot-blue animate-pulse delay-300"></div>
    </div>
    <div class="absolute top-1/3 right-20 hidden lg:block">
      <div class="decorative-dot-yellow animate-pulse delay-700"></div>
    </div>
    <div class="absolute bottom-1/4 left-20 hidden lg:block">
      <div class="decorative-dot-pink animate-pulse delay-500"></div>
    </div>

    <!-- 主内容 -->
    <div class="content-wrapper relative z-10 text-center px-6">
      <!-- 头像 -->
      <div 
        ref="avatarRef" 
        class="avatar-container mb-8 inline-block"
      >
        <div class="avatar-wrapper relative">
          <!-- 彩色光环 -->
          <div class="absolute inset-0 bg-gradient-to-r from-pink-400 via-purple-400 to-blue-400 rounded-full blur-2xl opacity-30 animate-pulse"></div>
          <!-- 圆形装饰 -->
          <div class="absolute -top-10 -left-10 w-20 h-20 bg-blue-100 rounded-full z-10 shadow-lg animate-bounce-slow"></div>
          <div class="absolute -bottom-8 -right-8 w-16 h-16 bg-yellow-100 rounded-full z-10 shadow-lg animate-bounce-slow delay-700"></div>
          <img 
            :src="info.avatar" 
            :alt="info.name"
            class="relative z-20 w-48 h-48 rounded-full border-8 border-white shadow-2xl object-cover transition-all duration-300 hover:scale-105"
          />
          <div class="avatar-ring absolute inset-0 rounded-full border-4 border-pink-300 animate-ping opacity-30"></div>
        </div>
      </div>

      <!-- 个人信息 -->
      <div class="personal-info">
        <h1 
          ref="nameRef" 
          class="text-6xl font-bold mb-4 gradient-text"
        >
          {{ info.name }} ✨
        </h1>
        <p 
          ref="titleRef" 
          class="text-2xl text-primary-500 mb-6 font-light"
        >
          {{ info.title }}
        </p>
        <p 
          ref="bioRef" 
          class="text-lg text-light-700 max-w-2xl mx-auto mb-12"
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
          class="contact-item glass-effect p-4 rounded-2xl hover:shadow-xl transition-all duration-300 cursor-pointer group"
          @mouseenter="onContactHover"
        >
          <div class="flex items-center space-x-3">
            <span class="text-3xl group-hover:scale-125 transition-transform duration-300 text-primary-500">
              {{ contact.icon }}
            </span>
            <div class="text-left">
              <p class="text-sm text-light-500 font-semibold">{{ contact.label }}</p>
              <p class="text-light-700 group-hover:text-primary-500 transition-colors">
                {{ contact.value }}
              </p>
            </div>
          </div>
        </div>
      </div>

      <!-- 社交链接 -->
      <div 
        ref="socialRef" 
        class="social-links flex justify-center space-x-6 mb-12 flex-wrap gap-4"
      >
        <a 
          v-for="(link, index) in info.socialLinks" 
          :key="index"
          :href="link.url"
          target="_blank"
          class="social-link bg-pink-100 p-4 rounded-full hover:bg-pink-200 transition-all duration-300 hover:scale-110 shadow-md text-primary-500 hover:text-primary-600"
          @mouseenter="socialHover"
        >
          <span class="text-2xl">{{ link.icon }}</span>
        </a>
      </div>

      <!-- 按钮区域 -->
      <div class="buttons-container flex justify-center gap-4 flex-wrap mb-12">
        <button class="btn-primary" @click="scrollToPortfolio" @mouseenter="playButtonAnimation">
          查看作品集 🌸
        </button>
        <button class="btn-secondary" @click="contactMe" @mouseenter="playButtonAnimation">
          联系我 💌
        </button>
      </div>

      <!-- 向下滚动提示 -->
      <div 
        ref="scrollHintRef" 
        class="scroll-hint animate-bounce cursor-pointer"
        @click="scrollToPortfolio"
      >
        <div class="text-light-600 mb-2 font-medium">向下滚动查看</div>
        <div class="text-3xl">💖</div>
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

// 社交链接悬停效果
const socialHover = (e) => {
  gsap.fromTo(e.currentTarget, 
    { scale: 1, rotate: 0 },
    { scale: 1.1, rotate: 5, duration: 0.2 }
  );
}

// 按钮动画效果
const playButtonAnimation = (event) => {
  gsap.fromTo(event.currentTarget, 
    { scale: 1 },
    { scale: 1.05, duration: 0.2, yoyo: true, repeat: 1 }
  );
};

// 滚动到作品集
const scrollToPortfolio = () => {
  emit('scrollToPortfolio')
}

// 联系我
const contactMe = () => {
  const emailContact = props.info.contacts.find(c => c.label === 'Email')
  if (emailContact) {
    window.location.href = `mailto:${emailContact.value}`;
  }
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
    // 使用三丽鸥风格的颜色
    const colors = ['rgba(255, 51, 153, 0.3)', 'rgba(77, 153, 255, 0.3)', 'rgba(251, 191, 36, 0.3)']
    particle.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)]
    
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
  background: linear-gradient(135deg, #fff0f7 0%, #e0f0ff 25%, #f0f7ff 50%, #ffe8f0 75%, #fff0f7 100%);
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
  opacity: 0.5;
  animation: float 10s ease-in-out infinite;
  filter: blur(3px);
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

.animate-bounce-slow {
  animation: bounce-slow 4s ease-in-out infinite;
}

@keyframes bounce-slow {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-10px); }
}

.decorative-dot-pink {
  @apply w-3 h-3 rounded-full bg-pink-400;
}
</style>
