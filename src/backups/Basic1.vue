<script setup>
import { ref, useTemplateRef, onMounted } from 'vue'

const count = ref(1) // ref(초깃값)
const isActive = ref(false)
const inputRef = useTemplateRef('inputEl')

onMounted(() => {
  focus()
})

function increase() {
  count.value += 1
  console.log(count.value)
}
function toggle() {
  isActive.value = !isActive.value
}
function focus() {
  // document.querySelector('input').focus()
  inputRef.value.focus()
}
</script>

<template>
  <!-- <div
    :class="isActive ? 'active' : ''"
    :style="`background-color: yellow; font-size: ${16 * count}px;`"></div> -->
  <div
    :class="{
      active: isActive,
      disabled: count > 3,
      hello: false,
      world: true
    }"
    :style="{
      backgroundColor: 'yellow', // 정적 값 사용을 피하자!
      fontSize: 16 * count + 'px' // 동적 값 사용 추천!
    }"
    @click="(increase(), focus())">
    Count: {{ count }}
  </div>
  <input
    ref="inputEl"
    :disabled="isActive" />
</template>

<style scoped>
div.active {
  color: red;
}
</style>
