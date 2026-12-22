<script setup>
import { ref, useTemplateRef, onMounted } from 'vue'

const text = ref('')
const inputRef = useTemplateRef('inputRef')

onMounted(() => {
  inputRef.value?.focus()
})
</script>

<template>
  <input
    ref="inputRef"
    v-model="text" />
  <h1>{{ text }}</h1>
</template>

<style scoped></style>
