<script setup lang="ts">
import type { Weapon } from '../data/archive'
defineProps<{ weapon: Weapon }>()
</script>
<template><div class="weapon-visual" :style="{'--weapon-bg':weapon.bg,'--weapon-pos':weapon.pos}" role="img" :aria-label="`${weapon.name}${weapon.type}艺术化参考插画`"></div></template>
