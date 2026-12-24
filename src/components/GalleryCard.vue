<script setup lang="ts">
import type { Artwork } from '../data/archive'
defineProps<{ art: Artwork }>()
const emit = defineEmits<{ open: [art: Artwork] }>()
</script>
<template><button type="button" class="gallery-card" @click="emit('open',art)"><div class="gallery-cover"><img :src="art.image" :alt="art.subtitle"></div><div class="gallery-meta"><div><h3>{{art.title}}</h3><p>{{art.subtitle}}</p></div><small>{{art.format}}</small></div></button></template>
