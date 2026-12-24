<script setup lang="ts">
import { onMounted, onUnmounted, ref, watch } from 'vue'
import { RouterLink, RouterView, useRoute } from 'vue-router'
const route = useRoute()
const menuOpen = ref(false)
const active = ref('home')
let observer: IntersectionObserver | undefined
const links = [{path:'/',id:'home',label:'首页'},{path:'/members',id:'members',label:'五人档案'},{path:'/collection',id:'collection',label:'武器收藏'},{path:'/gallery',id:'gallery',label:'艺术画廊'}]
watch(() => route.path, () => { menuOpen.value = false; active.value = String(route.meta.section ?? 'home') }, { immediate: true })
onMounted(() => {
  if (!('IntersectionObserver' in window)) return
  observer = new IntersectionObserver(entries => {
    for (const entry of entries) if (entry.isIntersecting) active.value = entry.target.id || 'home'
  }, { rootMargin: '-15% 0px -65% 0px' })
  const hero = document.querySelector('.hero'); if (hero) observer.observe(hero)
  for (const link of links.slice(1)) { const el = document.getElementById(link.id); if (el) observer.observe(el) }
})
onUnmounted(() => observer?.disconnect())
</script>
<template>
  <header class="site-header">
    <RouterLink class="wordmark" to="/" aria-label="返回首页" @click="menuOpen=false"><span class="wordmark-mark">五</span><span>我好像在哪见过你<small>五排数字纪念馆</small></span></RouterLink>
    <button class="menu-toggle" type="button" :aria-label="menuOpen?'收起导航':'展开导航'" :aria-expanded="menuOpen" @click="menuOpen=!menuOpen"><span></span><span></span></button>
    <nav id="site-nav" :class="{open:menuOpen}" aria-label="主导航"><RouterLink v-for="link in links" :key="link.id" :to="link.path" :class="{active:active===link.id}" @click="menuOpen=false">{{link.label}}</RouterLink></nav>
  </header>
  <RouterView />
  <footer class="site-footer"><span>我好像在哪见过你</span><p>五人的共同记忆。</p><RouterLink to="/" @click="active='home'">回到首页</RouterLink></footer>
</template>
