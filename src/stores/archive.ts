import { computed, ref } from 'vue'
import { defineStore } from 'pinia'
import { weapons, type MemberId, type WeaponType } from '../data/archive'

export const useArchiveStore = defineStore('archive', () => {
  const memberFilter = ref<MemberId | 'all'>('all')
  const weaponFilter = ref<WeaponType | 'all'>('all')
  const filteredWeapons = computed(() => weapons.filter(item =>
    (memberFilter.value === 'all' || memberFilter.value === item.owner) &&
    (weaponFilter.value === 'all' || weaponFilter.value === item.type)))
  return { memberFilter, weaponFilter, filteredWeapons }
})
