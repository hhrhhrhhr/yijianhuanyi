# ✨ Atelier AI - 特效说明文档

受 [React Bits](https://reactbits.dev/) 启发，使用原生 JavaScript 实现的炫酷特效集合。

---

## 🎨 已实现的特效

### 1. **自定义光标跟随** 👆
- **效果**: 自定义的圆环光标 + 小圆点
- **技术**: CSS `mix-blend-mode: difference`
- **交互**: 悬停在按钮/卡片上时放大

```javascript
// 实时跟踪鼠标位置
document.addEventListener('mousemove', (e) => {
    cursor.style.left = e.clientX + 'px';
    cursor.style.top = e.clientY + 'px';
});
```

---

### 2. **粒子连线系统** ⚡
- **效果**: 100个粒子随机运动，距离接近时自动连线
- **技术**: Canvas 2D API
- **特点**: 
  - 粒子碰撞边界反弹
  - 距离小于100px时绘制连线
  - 线条透明度根据距离动态变化

```javascript
// 连接临近粒子
if (distance < 100) {
    ctx.strokeStyle = `rgba(206, 255, 0, ${0.2 * (1 - distance / 100)})`;
}
```

---

### 3. **打字机效果** ⌨️
- **效果**: 文字逐字出现，循环显示三段文案
- **技术**: setTimeout 递归调用
- **特点**:
  - 打字速度: 80ms/字
  - 删除速度: 30ms/字
  - 光标闪烁动画

```javascript
texts = [
    "The generative video agent...",
    "Create campaign-ready content...",
    "Your vision, rendered instantly."
];
```

---

### 4. **3D 文字渐变** 🌈
- **效果**: 标题使用渐变色 + 发光效果
- **技术**: `background-clip: text` + `text-shadow`
- **颜色**: 白色 → 荧光绿渐变

```css
background: linear-gradient(135deg, white 0%, #CEFF00 100%);
-webkit-background-clip: text;
-webkit-text-fill-color: transparent;
text-shadow: 0 0 20px rgba(206, 255, 0, 0.5);
```

---

### 5. **发光网格背景** 📐
- **效果**: 半透明网格，呼吸式脉动
- **技术**: CSS Grid Pattern + 动画
- **特点**: 50x50px 网格，3秒呼吸周期

```css
background-image: 
    linear-gradient(rgba(206, 255, 0, 0.03) 1px, transparent 1px),
    linear-gradient(90deg, rgba(206, 255, 0, 0.03) 1px, transparent 1px);
```

---

### 6. **浮动背景图形** 🎯
- **效果**: 三个大型模糊圆形，缓慢漂浮
- **技术**: CSS `filter: blur(80px)` + 关键帧动画
- **路径**: 20秒完整循环，四个控制点

```css
@keyframes float {
    0%, 100% { transform: translate(0, 0) scale(1); }
    25% { transform: translate(50px, -50px) scale(1.1); }
    50% { transform: translate(-30px, 30px) scale(0.9); }
    75% { transform: translate(40px, 40px) scale(1.05); }
}
```

---

### 7. **3D 倾斜卡片** 🎴
- **效果**: 鼠标移动时，卡片跟随倾斜
- **技术**: `perspective` + `rotateX/Y`
- **计算**: 根据鼠标位置计算倾斜角度

```javascript
const rotateX = (y - centerY) / 10;
const rotateY = (centerX - x) / 10;
card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
```

---

### 8. **磁性按钮效果** 🧲
- **效果**: 
  - 悬停时上浮
  - 光泽扫过动画
  - 发光阴影

```css
.btn::before {
    background: linear-gradient(90deg, transparent, rgba(255,255,255,0.3), transparent);
}
.btn:hover {
    transform: translateY(-3px);
    box-shadow: 0 10px 30px rgba(206, 255, 0, 0.3);
}
```

---

### 9. **渐变边框动画** 🌊
- **效果**: Waitlist 容器边框颜色流动
- **技术**: 双层伪元素 + `background-size` 动画
- **颜色**: 荧光绿 → 青绿 → 蓝色循环

```css
background: linear-gradient(45deg, #CEFF00, #00ff88, #0088ff, #CEFF00);
background-size: 300% 300%;
animation: gradientRotate 3s ease infinite;
```

---

### 10. **Logo 故障效果** 🔥
- **效果**: 悬停时触发故障抖动
- **技术**: Glitch Animation
- **持续**: 0.3秒，5个关键帧

```css
@keyframes glitch {
    0% { transform: translate(0); }
    20% { transform: translate(-2px, 2px); }
    40% { transform: translate(-2px, -2px); }
    // ...
}
```

---

### 11. **滚动进度条** 📊
- **效果**: 页面顶部显示滚动百分比
- **技术**: 实时计算 `scrollTop` / `scrollHeight`
- **颜色**: 荧光绿 → 青绿渐变

```javascript
const scrollPercent = (scrollTop / scrollHeight) * 100;
progressBar.style.width = scrollPercent + '%';
```

---

### 12. **视差滚动** 🏔️
- **效果**: 背景图形根据滚动速度不同移动
- **技术**: 监听 scroll 事件
- **速度**: 每个图形有不同的 speed 系数

```javascript
shapes.forEach((shape, index) => {
    const speed = 0.5 + (index * 0.1);
    shape.style.transform = `translateY(${scrolled * speed}px)`;
});
```

---

### 13. **加载动画** ⏳
- **效果**: 页面加载时显示 "ATELIER" 脉动
- **技术**: Fixed overlay + 透明度动画
- **持续**: 1秒后自动隐藏

```css
@keyframes pulse {
    0%, 100% { opacity: 1; }
    50% { opacity: 0.5; }
}
```

---

### 14. **导航链接括号效果** 【】
- **效果**: 悬停时显示方括号
- **技术**: CSS `::before` 和 `::after`

```css
a::before { content: '[ '; }
a::after { content: ' ]'; }
```

---

### 15. **卡片悬浮动画** 🎈
- **效果**: 
  - Y轴上浮10px
  - 边框变色
  - 发光阴影
  - 背景渐变显示

```css
.feature-card:hover {
    transform: translateY(-10px);
    border-color: var(--volt-green);
    box-shadow: 0 20px 40px rgba(206, 255, 0, 0.2);
}
```

---

## 🎯 性能优化

### 1. **硬件加速**
使用 `transform` 和 `opacity` 而非 `top/left`

### 2. **防抖节流**
粒子系统使用 `requestAnimationFrame`

### 3. **条件渲染**
只在可见区域绘制粒子连线

### 4. **响应式**
自动适配窗口大小变化

---

## 🔧 自定义配置

### 修改粒子数量
```javascript
const particleCount = 100; // 改成你想要的数量
```

### 修改打字速度
```javascript
setTimeout(typeWriter, isDeleting ? 30 : 80); // 调整数字
```

### 修改颜色主题
```css
:root {
    --volt-green: #CEFF00; /* 改成你喜欢的颜色 */
}
```

### 修改3D倾斜强度
```javascript
const rotateX = (y - centerY) / 10; // 除数越大，倾斜越小
```

---

## 🚀 浏览器兼容性

| 特效 | Chrome | Firefox | Safari | Edge |
|------|--------|---------|--------|------|
| 自定义光标 | ✅ | ✅ | ✅ | ✅ |
| 粒子系统 | ✅ | ✅ | ✅ | ✅ |
| 3D变换 | ✅ | ✅ | ✅ | ✅ |
| 渐变文字 | ✅ | ✅ | ✅ | ✅ |
| Canvas动画 | ✅ | ✅ | ✅ | ✅ |

最低要求：ES6 支持（2015+的现代浏览器）

---

## 📚 参考资源

- **灵感来源**: [React Bits](https://reactbits.dev/) - 110+ React动画组件库
- **GitHub**: [DavidHDev/react-bits](https://github.com/DavidHDev/react-bits)
- **技术栈**: 原生JavaScript + CSS3 + Canvas 2D

---

## 💡 未来可能添加的特效

- [ ] 磁场效果（粒子被鼠标吸引）
- [ ] WebGL 3D背景
- [ ] SVG 路径动画
- [ ] 滚动触发的淡入动画
- [ ] 鼠标轨迹跟随效果
- [ ] Lottie 动画集成
- [ ] GSAP 高级动画

---

**所有特效都使用原生 JavaScript 实现，无需任何框架依赖！** 🎉

