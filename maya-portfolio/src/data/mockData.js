// Mock 数据 - 个人信息和作品集数据

export const personalInfo = {
  name: '陈卓',
  title: 'Maya 动画师',
  avatar: '/avatar.png',
  bio: '专注于角色动画和运动捕捉，热爱创造生动的动画作品',
  contacts: [
    { type: 'email', label: '邮箱', value: '976044969@qq.com', icon: '📧' },
    { type: 'phone', label: '电话', value: '+86 17634621116', icon: '📱' },
    { type: 'wechat', label: '微信', value: '17634621116', icon: '💬' },
  ],
  socialLinks: [
    { platform: 'Bilibili', url: 'https://space.bilibili.com/177987561', icon: '📺' },
    { platform: 'ArtStation', url: 'https://artstation.com/yourname', icon: '🎨' }
  ]
}

export const portfolioItems = [
  {
    id: 1,
    title: '角色行走动画',
    date: '2024-11',
    category: '角色动画',
    tags: ['Walk Cycle', '角色动作', 'Maya'],
    description: '一个完整的角色行走循环动画，展示了自然的步态和重心转移。',
    videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4',
    thumbnail: '/avatar.png',
    details: '使用 Maya 制作的角色行走动画，注重细节和自然流畅的动作。'
  },
  {
    id: 2,
    title: '打斗场景动画',
    date: '2024-10',
    category: '动作设计',
    tags: ['Action', '打斗', '特效'],
    description: '动态的打斗场景，包含拳击、躲避和反击动作。',
    videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4',
    thumbnail: '/avatar.png',
    details: '精心设计的打斗动作序列，展现力量感和节奏感。'
  },
  {
    id: 3,
    title: '表情动画演示',
    date: '2024-09',
    category: '面部动画',
    tags: ['Facial', '表情', 'Rigging'],
    description: '角色面部表情的细腻演绎，从微笑到惊讶的过渡。',
    videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4',
    thumbnail: '/avatar.png',
    details: '通过面部绑定系统实现的逼真表情动画。'
  },
  {
    id: 4,
    title: '跑酷动作序列',
    date: '2024-08',
    category: '运动动画',
    tags: ['Parkour', '跑酷', '特技'],
    description: '流畅的跑酷动作，包含跳跃、翻滚和攀爬。',
    videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4',
    thumbnail: '/avatar.png',
    details: '展示角色在复杂环境中的灵活移动能力。'
  },
  {
    id: 5,
    title: '舞蹈动画',
    date: '2024-07',
    category: '娱乐动画',
    tags: ['Dance', '舞蹈', '节奏'],
    description: '配合音乐节奏的舞蹈动画，展现律动感。',
    videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4',
    thumbnail: '/avatar.png',
    details: '结合动作捕捉和手工调整的舞蹈表演。'
  },
  {
    id: 6,
    title: '生物动画 - 四足行走',
    date: '2024-06',
    category: '生物动画',
    tags: ['Creature', '四足', '动物'],
    description: '四足生物的行走动画，展示不同的步态。',
    videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyrides.mp4',
    thumbnail: '/avatar.png',
    details: '研究真实动物运动规律后制作的生物动画。'
  },
  {
    id: 7,
    title: '魔法施放动画',
    date: '2024-05',
    category: '特效动画',
    tags: ['Magic', '特效', 'VFX'],
    description: '角色施放魔法的动作，配合粒子特效。',
    videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerMeltdowns.mp4',
    thumbnail: '/avatar.png',
    details: '动作与特效完美结合的魔法施放场景。'
  },
  {
    id: 8,
    title: '受击反应动画',
    date: '2024-04',
    category: '动作设计',
    tags: ['Hit Reaction', '受击', '物理'],
    description: '角色受到不同方向攻击时的真实反应。',
    videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/Sintel.mp4',
    thumbnail: '/avatar.png',
    details: '基于物理规律的受击反应动画系统。'
  }
]

// 按年份分组的作品
export const getPortfolioByYear = () => {
  const grouped = {}
  portfolioItems.forEach(item => {
    const year = item.date.split('-')[0]
    if (!grouped[year]) {
      grouped[year] = []
    }
    grouped[year].push(item)
  })
  return grouped
}

// 获取所有分类
export const getCategories = () => {
  return [...new Set(portfolioItems.map(item => item.category))]
}

// 获取所有标签
export const getTags = () => {
  const tags = new Set()
  portfolioItems.forEach(item => {
    item.tags.forEach(tag => tags.add(tag))
  })
  return [...tags]
}
