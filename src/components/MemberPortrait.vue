<script setup lang="ts">
import type { Member } from '../data/archive'
defineProps<{ member: Member }>()
</script>
<template><span class="portrait" :style="{'--pos':member.pos,backgroundColor:member.color}" role="img" :aria-label="`${member.agent}专属手绘肖像`"></span></template>
