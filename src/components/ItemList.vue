<template>
  <div class="grid">
    <ItemCard v-for="item in items" :key="item.id" :item="item" @remove="emit('remove', $event)" @toggle-status="emit('toggle-status', $event)" />
  </div>
</template>
<script setup>
import ItemCard from './ItemCard.vue'
defineProps({ items: Array })
const emit = defineEmits(['remove', 'toggle-status'])
</script>
