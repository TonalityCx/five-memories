<script setup lang="ts">
import { ref } from 'vue'
import { storeToRefs } from 'pinia'
import { RouterLink } from 'vue-router'
import hero from '../assets/hero-art.png'
import { members, gallery, type ArchiveDetail } from '../data/archive'
import { useArchiveStore } from '../stores/archive'
import MemberCard from '../components/MemberCard.vue'
import WeaponCard from '../components/WeaponCard.vue'
import GalleryCard from '../components/GalleryCard.vue'
import DetailsDialog from '../components/DetailsDialog.vue'
const archive=useArchiveStore()
const { memberFilter, weaponFilter, filteredWeapons }=storeToRefs(archive)
const detail=ref<ArchiveDetail|null>(null)
</script>
<template>
  <main id="home">
    <section class="hero" aria-labelledby="hero-title">
      <div class="hero-art"><img :src="hero" alt="日系手绘插画：五位特工在初秋的校园天台相聚"><div class="hero-copy"><div class="hero-kicker">VALORANT / CN</div><h1 id="hero-title">我好像<span>在哪见过你</span></h1><p>五个人，一段共同的游戏时光。</p><RouterLink class="hero-link" to="/members">翻开我们的档案</RouterLink></div></div>
      <div class="hero-credit"><span>纪念馆专属插画 · 秋日天台</span><span>一个属于五个人的数字纪念馆</span></div>
    </section>
    <section id="members" class="section members-section" aria-labelledby="members-title">
      <div class="section-heading"><div><p class="eyebrow">THE FIVE</p><h2 id="members-title">五人档案</h2></div><p>以各自选择的特工为代表，<br>留下我们共同游戏的记忆。</p></div>
      <div class="members-grid" id="members-grid"><MemberCard v-for="member in members" :key="member.id" :member="member" @open="detail={kind:'member',item:$event}"/></div>
    </section>
    <section id="collection" class="section collection-section" aria-labelledby="collection-title">
      <div class="section-heading"><div><p class="eyebrow">PERSONAL COLLECTION</p><h2 id="collection-title">武器收藏</h2></div><p>记录已确认的常用枪皮。</p></div>
      <div class="filters"><label>成员<select id="member-filter" v-model="memberFilter"><option value="all">全部成员</option><option v-for="member in members" :key="member.id" :value="member.id">{{member.agent}}</option></select></label><label>武器类型<select id="weapon-filter" v-model="weaponFilter"><option value="all">全部武器</option><option value="狂徒">狂徒</option><option value="幻影">幻影</option></select></label><span id="collection-count" class="result-count" aria-live="polite">{{filteredWeapons.length}} 项已确认收藏</span></div>
      <div class="weapon-grid" id="weapon-grid"><WeaponCard v-for="weapon in filteredWeapons" :key="weapon.id" :weapon="weapon" @open="detail={kind:'weapon',item:$event}"/><p v-if="filteredWeapons.length===0" class="empty">暂无符合条件的已确认收藏。</p></div>
    </section>
    <section id="gallery" class="section gallery-section" aria-labelledby="gallery-title">
      <div class="section-heading"><div><p class="eyebrow">THE ART ARCHIVE</p><h2 id="gallery-title">艺术画廊</h2></div><p>从第一张合照开始，<br>把值得收藏的作品留在这里。</p></div>
      <div class="gallery-grid" id="gallery-grid"><GalleryCard v-for="art in gallery" :key="art.id" :art="art" @open="detail={kind:'art',item:$event}"/></div>
    </section>
  </main>
  <DetailsDialog :detail="detail" @close="detail=null"/>
</template>
