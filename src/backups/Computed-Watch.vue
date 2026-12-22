<script setup>
import { ref, computed, watch } from 'vue'

const count = ref(1)
const double = computed(() => count.value * 2)
const user = ref({
  name: 'HEROPY',
  age: 85,
  contact: {
    address: {
      city: 'Seoul',
      zip: '12345',
      emails: ['heropy@example.com', 'heropy@gmail.com']
    }
  }
})

const unwatch = watch(user, () => {}, {
  immediate: true,
  deep: 2
})
watch(double, (newValue, oldValue) => {
  if (newValue > 10) {
    console.log(`double 값이 10보다 큽니다: ${newValue} / ${oldValue}`)
  }
})

function increase() {
  count.value += 1
}
function decrease() {
  count.value -= 1
}
</script>

<template>
  <div>count: {{ count }}</div>
  <div>double: {{ double }}</div>
  <button @click="(increase(), unwatch())">증가</button>
  <button @click="decrease">감소</button>
</template>
