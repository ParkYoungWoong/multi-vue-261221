<script setup>
import TheHeader from '@/components/TheHeader.vue'
</script>

<template>
  <TheHeader />
  <main>
    <slot />
  </main>
</template>

<style scoped>
main {
  padding: 16px;
}
</style>
