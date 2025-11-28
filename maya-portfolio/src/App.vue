<template>
  <router-view />
</template>

<script setup>
import { onMounted } from 'vue'

onMounted(() => {
  // 禁用右键菜单（可选）
  // document.addEventListener('contextmenu', e => e.preventDefault())
  
  // 添加加载动画完成标记
  document.body.classList.add('loaded')
})
</script>

<style>
#app {
  width: 100%;
  min-height: 100vh;
}
</style>
