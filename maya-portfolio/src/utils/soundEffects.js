// 音效管理器
export const soundEffects = {
  // 音效状态
  isMuted: false,
  enabled: true,
  
  // 音效库
  sounds: {
    // 这里可以定义各种音效
  },
  
  // 播放音效方法
  play: function(soundName) {
    if (this.isMuted || !this.enabled) return;
    
    // 简单实现，实际项目中可能需要更复杂的音频播放逻辑
    console.log(`播放音效: ${soundName}`);
  },
  
  // 静音/取消静音
  toggleMute: function() {
    this.isMuted = !this.isMuted;
    return this.isMuted;
  },
  
  // 设置静音状态
  setMuted: function(muted) {
    this.isMuted = muted;
  }
};

// 挂载到window对象上
if (typeof window !== 'undefined') {
  window.$soundEffects = soundEffects;
}

// 音效指令
export const vSound = {
  mounted(el, binding) {
    const soundName = binding.value;
    el.addEventListener('click', () => {
      if (window.$soundEffects && window.$soundEffects.play) {
        window.$soundEffects.play(soundName);
      }
    });
  }
};