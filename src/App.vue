<template>
  <div class="wrap">
    <BookHeader />

    <nav class="chapter-switch">
      <button
        v-for="(c, idx) in chapters"
        :key="c.id"
        :class="{ active: current === idx }"
        @click="current = idx"
      >{{ c.label }}</button>
    </nav>

    <div :key="current">
      <ChapterToc :items="chapter.toc" />

      <h2 class="chapter">{{ chapter.title }}</h2>

      <template v-for="(block, i) in chapter.blocks" :key="i">
        <h3 v-if="block.type === 'section'" class="section" :id="block.id">{{ block.title }}</h3>
        <p v-else-if="block.type === 'p'" v-html="renderInline(block.html)"></p>
        <MathBlock v-else-if="block.type === 'eq'" :tex="block.tex" :tag="block.tag" />
        <FigureCanvas
          v-else-if="block.type === 'figure'"
          :width="block.width"
          :height="block.height"
          :caption="block.caption"
          :draw="drawMap[block.ref]"
        />
      </template>
    </div>

    <div class="note">
      说明：本页依据公开流传的《工程控制论》汉译本整理，插图按原文所述几何关系以 Canvas 重绘；公式编号、符号与原文一致。
    </div>

    <footer>
      《工程控制论》· {{ chapter.title }} ｜ 页面为静态阅读稿，仅供学习参考。
    </footer>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import katex from 'katex'
import 'katex/dist/katex.min.css'
import BookHeader from './components/BookHeader.vue'
import ChapterToc from './components/ChapterToc.vue'
import FigureCanvas from './components/FigureCanvas.vue'
import MathBlock from './components/MathBlock.vue'
import { chapter1 } from './content/chapter1'
import { chapter2 } from './content/chapter2'
import { chapter3 } from './content/chapter3'
import { chapter4 } from './content/chapter4'
import { chapter5 } from './content/chapter5'
import { drawFig11 } from './drawings/fig11'
import { drawFig12 } from './drawings/fig12'
import { drawFig13 } from './drawings/fig13'
import { drawFig31 } from './drawings/fig31'
import { drawFig32 } from './drawings/fig32'
import { drawFig41 } from './drawings/fig41'
import { drawFig51 } from './drawings/fig51'

const chapters = [
  { id: 'ch1', label: '第一章', data: chapter1 },
  { id: 'ch2', label: '第二章', data: chapter2 },
  { id: 'ch3', label: '第三章', data: chapter3 },
  { id: 'ch4', label: '第四章', data: chapter4 },
  { id: 'ch5', label: '第五章', data: chapter5 }
]
const current = ref(0)
const chapter = computed(() => chapters[current.value].data)

const drawMap = { fig11: drawFig11, fig12: drawFig12, fig13: drawFig13, fig31: drawFig31, fig32: drawFig32, fig41: drawFig41, fig51: drawFig51 }

function renderInline(html) {
  return html.replace(/\\\((.+?)\\\)/g, (_, tex) =>
    katex.renderToString(tex, { displayMode: false, throwOnError: false, strict: false })
  )
}
</script>

<style scoped>
.chapter-switch { display: flex; gap: 8px; margin-bottom: 18px; flex-wrap: wrap; }
.chapter-switch button {
  font-family: "Noto Sans SC", sans-serif; font-size: 14px; padding: 6px 14px;
  border: 1px solid var(--line); background: var(--paper); color: var(--ink);
  border-radius: 6px; cursor: pointer;
}
.chapter-switch button.active { background: var(--soft); color: var(--accent); border-color: var(--accent); }
</style>
