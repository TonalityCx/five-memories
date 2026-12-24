<script setup lang="ts">
import { computed, nextTick, onUnmounted, ref, watch } from 'vue'
import { memberById, weapons, type ArchiveDetail } from '../data/archive'
import MemberPortrait from './MemberPortrait.vue'
import WeaponVisual from './WeaponVisual.vue'
const props = defineProps<{ detail: ArchiveDetail | null }>()
const emit = defineEmits<{ close: [] }>()
const dialog = ref<HTMLDialogElement | null>(null)
let previousFocus: HTMLElement | null = null
const owned = computed(() => props.detail?.kind === 'member' ? weapons.filter(item => item.owner === props.detail?.item.id) : [])
watch(() => props.detail, async (value) => {
  if (!value) { if (dialog.value?.open) dialog.value.close(); return }
  previousFocus = document.activeElement instanceof HTMLElement ? document.activeElement : null
  await nextTick()
  if (!dialog.value?.open) dialog.value?.showModal()
  document.body.style.overflow = 'hidden'
  dialog.value?.querySelector<HTMLButtonElement>('.dialog-close')?.focus()
})
function requestClose() { if (dialog.value?.open) dialog.value.close(); else emit('close') }
function onClose() { document.body.style.overflow = ''; if(previousFocus?.isConnected) previousFocus.focus(); previousFocus=null; emit('close') }
onUnmounted(() => { document.body.style.overflow = '' })
</script>
<template>
  <dialog ref="dialog" class="details-dialog" aria-labelledby="dialog-title" @click.self="requestClose" @close="onClose">
    <button class="dialog-close" type="button" aria-label="关闭弹窗" @click="requestClose">×</button>
    <div v-if="detail?.kind==='member'" class="member-detail"><MemberPortrait :member="detail.item"/><div class="detail-info"><div class="eyebrow">{{detail.item.english}}</div><h2 id="dialog-title">{{detail.item.agent}}</h2><p>{{detail.item.nickname}}</p><dl><dt>代表特工</dt><dd>{{detail.item.agent}}</dd><dt>Riot ID</dt><dd>{{detail.item.riot || '尚未提供'}}</dd><dt>已确认收藏</dt><dd>{{owned.length ? owned.map(w=>w.name+w.type).join('、') : '尚未提供'}}</dd></dl><a v-if="detail.item.personalCardUrl" class="detail-link" :href="detail.item.personalCardUrl" target="_blank" rel="noopener noreferrer">个人名片（暮蝶主题）</a></div></div>
    <div v-else-if="detail?.kind==='weapon'" class="weapon-detail"><p class="eyebrow">{{detail.item.type}}</p><h2 id="dialog-title">{{detail.item.name}} · {{detail.item.type}}</h2><WeaponVisual :weapon="detail.item"/><p>{{detail.item.english}}</p><p>收藏成员：{{memberById(detail.item.owner)?.agent}} · {{memberById(detail.item.owner)?.nickname}}</p><p>图片为艺术化参考插画，非官方原图；炫彩未提供。</p></div>
    <article v-else-if="detail?.kind==='art'" class="art-detail"><img :src="detail.item.image" :alt="`${detail.item.title}海报完整预览`"><div class="art-detail-body"><h2 id="dialog-title">{{detail.item.title}}</h2><p>{{detail.item.description}}</p><div class="detail-actions"><a class="download-link" :href="detail.item.image" :download="detail.item.file">下载预览图</a><a class="detail-link" :href="detail.item.source" target="_blank" rel="noopener noreferrer">在 Figma 查看 4K 画板</a></div></div></article>
  </dialog>
</template>
