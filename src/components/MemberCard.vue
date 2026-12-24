<script setup lang="ts">
import type { Member } from '../data/archive'
import MemberPortrait from './MemberPortrait.vue'
defineProps<{ member: Member }>()
const emit = defineEmits<{ open: [member: Member] }>()
</script>
<template><button class="member-card" type="button" :aria-label="`查看${member.agent}成员档案`" @click="emit('open',member)"><MemberPortrait :member="member"/><div class="member-meta"><div class="agent">{{member.agent}}<span>{{member.english}}</span></div><div class="nickname">{{member.nickname}}</div></div></button></template>
