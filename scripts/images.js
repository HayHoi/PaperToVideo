// 图片资源清单 - 所有图片通过图片生成 API 实现，禁止使用 Emoji
// 在 Trae 环境中渲染时自动加载

const API_BASE = "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=";

const IMAGES = {
  // 首屏主视觉
  hero: API_BASE + encodeURIComponent("futuristic illustration transforming academic research paper into short video, neon cyan purple magenta gradient, dark background, glassmorphism, data particles flowing, cinematic high tech, abstract knowledge bridge") + "&image_size=landscape_16_9",

  // AI 解析 4 节点图标
  parsePdf: API_BASE + encodeURIComponent("minimalist flat icon document parsing magnifier, neon cyan glow, pure dark background, modern tech UI icon, centered") + "&image_size=square_hd",
  extractPoint: API_BASE + encodeURIComponent("minimalist flat icon brain extraction lightbulb idea, neon purple glow, pure dark background, modern tech UI icon, centered") + "&image_size=square_hd",
  genScript: API_BASE + encodeURIComponent("minimalist flat icon video script film clapperboard, neon magenta glow, pure dark background, modern tech UI icon, centered") + "&image_size=square_hd",
  matchVisual: API_BASE + encodeURIComponent("minimalist flat icon image frame matching visual, neon cyan purple glow, pure dark background, modern tech UI icon, centered") + "&image_size=square_hd",

  // 核心观点 5 类型图标
  pointData: API_BASE + encodeURIComponent("minimalist flat icon data chart discovery bar graph, neon cyan glow, pure dark background, modern tech UI icon, centered") + "&image_size=square_hd",
  pointMethod: API_BASE + encodeURIComponent("minimalist flat icon method innovation gear cogwheel, neon purple glow, pure dark background, modern tech UI icon, centered") + "&image_size=square_hd",
  pointConclusion: API_BASE + encodeURIComponent("minimalist flat icon conclusion impact target bullseye, neon magenta glow, pure dark background, modern tech UI icon, centered") + "&image_size=square_hd",
  pointApplication: API_BASE + encodeURIComponent("minimalist flat icon application scenario city building, neon cyan glow, pure dark background, modern tech UI icon, centered") + "&image_size=square_hd",
  pointBackground: API_BASE + encodeURIComponent("minimalist flat icon research background open book, neon purple glow, pure dark background, modern tech UI icon, centered") + "&image_size=square_hd",

  // 分镜画面缩略图 6 张（城市热岛效应科普场景）
  thumb1: API_BASE + encodeURIComponent("aerial view of city with thermal heat map overlay, red orange hot spots, blue cool zones, cinematic dark tech style, neon accents") + "&image_size=landscape_4_3",
  thumb2: API_BASE + encodeURIComponent("temperature comparison chart urban vs rural areas, glowing neon bars, dark background, data visualization, high tech") + "&image_size=landscape_4_3",
  thumb3: API_BASE + encodeURIComponent("residents daily life in hot summer city, people illustration, cinematic dark style, neon cyan magenta accents") + "&image_size=landscape_4_3",
  thumb4: API_BASE + encodeURIComponent("air conditioner outdoor units on building wall, glowing energy consumption visualization, dark tech illustration") + "&image_size=landscape_4_3",
  thumb5: API_BASE + encodeURIComponent("urban green park trees cooling effect, neon green glow, dark background, nature tech illustration") + "&image_size=landscape_4_3",
  thumb6: API_BASE + encodeURIComponent("futuristic green cool city skyline sunset, hopeful vision, neon gradient cyan purple, dark cinematic") + "&image_size=landscape_4_3",

  // 上传区装饰图标
  upload: API_BASE + encodeURIComponent("minimalist flat icon cloud upload arrow document, neon cyan glow, pure dark background, modern tech UI icon, centered") + "&image_size=square_hd",

  // Logo 类（平台标识）- 用 SVG 内联实现，不在此声明
};

// 供 HTML 直接引用的便捷方法
function imgSrc(key) {
  return IMAGES[key] || "";
}
