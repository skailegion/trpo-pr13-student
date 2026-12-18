<template>
  <div class="filters">
    <button v-for="f in filters" :key="f.id" type="button" :class="['filter-btn', { active: currentFilter === f.id }]" @click="emit('change-filter', f.id)">
      {{ f.title }}
    </button>
  </div>
</template>
<script setup>
defineProps({ filters: Array, currentFilter: String })
const emit = defineEmits(['change-filter'])
</script>
