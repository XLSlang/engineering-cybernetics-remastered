<template>
  <nav class="toc">
    <h2>本章目录</h2>
    <ol>
      <li v-for="item in items" :key="item.id">
        <a :href="`#${item.id}`">{{ item.title }}</a>
      </li>
    </ol>
  </nav>
</template>

<script setup>
defineProps({
  items: { type: Array, default: () => [] }
})
</script>

<style scoped>
nav.toc{background:var(--paper); border:1px solid var(--line); border-radius:12px; padding:18px 24px; margin-bottom:40px;}
nav.toc h2{font-family:"Noto Sans SC",sans-serif; font-size:14px; letter-spacing:.15em; color:var(--sub); margin:0 0 10px;}
nav.toc ol{margin:0; padding-left:22px;}
nav.toc a{color:var(--ink); text-decoration:none;}
nav.toc a:hover{color:var(--accent); text-decoration:underline;}
</style>
