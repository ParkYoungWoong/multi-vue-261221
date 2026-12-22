<script setup>
// 속성이 최상위 label 요소에 자동으로 상속되지 않도록 설정
defineOptions({
  inheritAttrs: false
})
defineProps({
  // 입력 필드의 이름
  label: {
    type: String,
    default: ''
  },
  modelValue: {
    type: [String, Number],
    default: ''
  }
})
defineEmits(['update:modelValue'])
// const model = defineModel({
//   type: [String, Number],
//   default: ''
// })
</script>

<template>
  <label>
    <span v-if="$props.label">{{ $props.label }}</span>
    <input
      v-bind="$attrs"
      :value="$props.modelValue"
      @input="$emit('update:modelValue', $event.target.value)" />
    <!-- <input
      v-bind="$attrs"
      v-model="model" /> -->
  </label>
</template>

<style scoped></style>
