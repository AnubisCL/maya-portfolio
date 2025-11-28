// 动画工具函数

import { gsap } from 'gsap'

/**
 * 淡入动画
 */
export const fadeIn = (element, duration = 0.6, delay = 0) => {
  return gsap.from(element, {
    opacity: 0,
    duration,
    delay,
    ease: 'power2.out'
  })
}

/**
 * 从下方滑入动画
 */
export const slideUpIn = (element, duration = 0.6, delay = 0) => {
  return gsap.from(element, {
    y: 50,
    opacity: 0,
    duration,
    delay,
    ease: 'power3.out'
  })
}

/**
 * 从上方滑入动画
 */
export const slideDownIn = (element, duration = 0.6, delay = 0) => {
  return gsap.from(element, {
    y: -50,
    opacity: 0,
    duration,
    delay,
    ease: 'power3.out'
  })
}

/**
 * 从左侧滑入动画
 */
export const slideLeftIn = (element, duration = 0.6, delay = 0) => {
  return gsap.from(element, {
    x: -50,
    opacity: 0,
    duration,
    delay,
    ease: 'power3.out'
  })
}

/**
 * 从右侧滑入动画
 */
export const slideRightIn = (element, duration = 0.6, delay = 0) => {
  return gsap.from(element, {
    x: 50,
    opacity: 0,
    duration,
    delay,
    ease: 'power3.out'
  })
}

/**
 * 缩放进入动画
 */
export const scaleIn = (element, duration = 0.5, delay = 0) => {
  return gsap.from(element, {
    scale: 0.8,
    opacity: 0,
    duration,
    delay,
    ease: 'back.out(1.7)'
  })
}

/**
 * 旋转进入动画
 */
export const rotateIn = (element, duration = 0.8, delay = 0) => {
  return gsap.from(element, {
    rotation: 180,
    opacity: 0,
    duration,
    delay,
    ease: 'power2.out'
  })
}

/**
 * 序列动画 - 多个元素依次出现
 */
export const staggerAnimation = (elements, duration = 0.5, stagger = 0.1) => {
  return gsap.from(elements, {
    y: 30,
    opacity: 0,
    duration,
    stagger,
    ease: 'power2.out'
  })
}

/**
 * 视差滚动效果
 */
export const parallaxScroll = (element, speed = 0.5) => {
  const handleScroll = () => {
    const scrollY = window.scrollY
    gsap.to(element, {
      y: scrollY * speed,
      ease: 'none',
      duration: 0
    })
  }
  
  window.addEventListener('scroll', handleScroll)
  return () => window.removeEventListener('scroll', handleScroll)
}

/**
 * 鼠标跟随效果
 */
export const mouseFollow = (element, factor = 0.1) => {
  const handleMouseMove = (e) => {
    const { clientX, clientY } = e
    const { innerWidth, innerHeight } = window
    
    const x = (clientX - innerWidth / 2) * factor
    const y = (clientY - innerHeight / 2) * factor
    
    gsap.to(element, {
      x,
      y,
      duration: 0.5,
      ease: 'power2.out'
    })
  }
  
  window.addEventListener('mousemove', handleMouseMove)
  return () => window.removeEventListener('mousemove', handleMouseMove)
}

/**
 * 悬浮动画
 */
export const floatAnimation = (element) => {
  return gsap.to(element, {
    y: -10,
    duration: 2,
    ease: 'power1.inOut',
    yoyo: true,
    repeat: -1
  })
}

/**
 * 打字机效果
 */
export const typeWriter = (element, text, speed = 0.05) => {
  const chars = text.split('')
  element.textContent = ''
  
  return gsap.to(element, {
    duration: chars.length * speed,
    onUpdate: function() {
      const progress = this.progress()
      const currentLength = Math.floor(progress * chars.length)
      element.textContent = chars.slice(0, currentLength).join('')
    },
    ease: 'none'
  })
}
