<script setup>
import TheLoader from '@/components/TheLoader.vue'

defineProps({
  // 버튼의 종류, 종류에 따라 색상이 결정됨
  variant: {
    type: String,
    default: 'primary',
    validator: value => ['primary', 'success', 'danger', 'secondary'].includes(value)
  },
  // 로딩 여부, 참이면 글자 대신 로딩 애니메이션을 표시하고 클릭을 막음
  loading: {
    type: Boolean,
    default: false
  },
  // 비활성화 여부
  disabled: {
    type: Boolean,
    default: false
  }
})
defineEmits(['click'])
</script>

<template>
  <button
    type="button"
    class="button"
    :class="[variant, { loading }]"
    :disabled="disabled || loading"
    @click="$emit('click', $event)">
    <span class="text">
      <slot />
    </span>
    <TheLoader
      v-if="loading"
      :size="18"
      :weight="2"
      color="currentColor"
      position="absolute" />
  </button>
</template>

<style scoped>
.button.primary {
  --button-color: #1976d2;
  --button-hover-color: #1565c0;
  --button-active-color: #0d47a1;
}
.button.success {
  --button-color: #2e7d32;
  --button-hover-color: #276c2b;
  --button-active-color: #1b5e20;
}
.button.danger {
  --button-color: #d32f2f;
  --button-hover-color: #c62828;
  --button-active-color: #a31515;
}
.button.secondary {
  --button-color: #546e7a;
  --button-hover-color: #455a64;
  --button-active-color: #37474f;
}
.button {
  position: relative;
  min-width: 64px;
  height: 36px;
  padding: 0 16px;
  border: none;
  border-radius: 4px;
  background-color: var(--button-color);
  color: #fff;
  font-family: inherit;
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  transition: background-color 0.2s;
}
.button:hover {
  background-color: var(--button-hover-color);
}
.button:active {
  background-color: var(--button-active-color);
}
.button:focus-visible {
  outline: 2px solid var(--button-color);
  outline-offset: 2px;
}
.button:disabled {
  background-color: #e0e0e0;
  color: #757575;
  cursor: not-allowed;
}
.button.loading {
  background-color: var(--button-color);
  color: #fff;
  cursor: progress;
}
/* 로딩 중에도 버튼의 너비가 유지되도록 글자를 투명하게 처리 */
.button.loading .text {
  opacity: 0;
}
</style>
