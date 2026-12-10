<template>
  <header class="book">
    <div class="kicker">Engineering Cybernetics · 技术科学经典读本</div>
    <h1>工程控制论</h1>
    
    <div class="author-info">
      <div class="author">钱学森 著</div>
      <div class="edition">1954 年英文初版 · 1958 年汉译本</div>
    </div>
    
    <div class="credits">
      <span>数字重制与图文编纂：徐连顺</span>
      <span class="tech-stack">基于 Vue 3 · KaTeX · Canvas</span>
    </div>
  </header>
</template>

<style scoped>
header.book{
  border-bottom:2px solid var(--ink); 
  padding-bottom:22px; 
  margin-bottom:34px;
}
header.book .kicker{
  font-family:"Noto Sans SC",sans-serif; 
  letter-spacing:.28em; 
  color:var(--accent); 
  font-size:13px; 
  text-transform:uppercase; 
  margin-bottom:10px;
}
header.book h1{
  font-size:32px; 
  margin:0 0 12px; 
  font-weight:700;
}
header.book .author-info{
  display: flex;
  align-items: baseline;
  gap: 16px;
  margin-bottom: 16px;
}
header.book .author{
  font-size: 18px;
  font-weight: 600;
  color: var(--ink);
}
header.book .edition{
  font-size: 14px;
  color: var(--sub);
  font-family:"Noto Sans SC",sans-serif;
}
header.book .credits{
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding-top: 12px;
  border-top: 1px dashed var(--line);
  font-size: 13.5px;
  color: var(--sub);
  font-family:"Noto Sans SC",sans-serif;
  letter-spacing: 0.5px;
}
header.book .tech-stack{
  font-size: 12px;
  color: #999;
  opacity: 0.8;
}
</style>