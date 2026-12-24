<script setup lang="ts">
import { memberById, type Weapon } from '../data/archive'
import WeaponVisual from './WeaponVisual.vue'
defineProps<{ weapon: Weapon }>()
const emit = defineEmits<{ open: [weapon: Weapon] }>()
</script>
<template><button type="button" class="weapon-card" :aria-label="`查看${weapon.name}${weapon.type}`" @click="emit('open',weapon)"><WeaponVisual :weapon="weapon"/><div class="weapon-body"><span class="weapon-type">{{weapon.type}} · {{memberById(weapon.owner)?.agent}}</span><h3>{{weapon.name}}</h3><p>{{weapon.english}}</p></div></button></template>
