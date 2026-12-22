<script setup>
// import { ref } from 'vue'
import TheLoader from '@/components/TheLoader.vue'
</script>

<template>
  <div>
    <!-- <input type="checkbox" /> -->
    <TheLoader
      :size="30"
      :weight="4"
      color="red"
      position="absolute" />
    <TheLoader />
  </div>
</template>

<style scoped></style>
