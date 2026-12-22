<script setup>
import TheLoader from '@/components/TheLoader.vue'

defineProps({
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
    :class="{ loading }"
    :disabled="disabled || loading"
    :aria-busy="loading"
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
.button {
  position: relative;
  min-width: 64px;
  height: 36px;
  padding: 0 16px;
  border: none;
  border-radius: 4px;
  background-color: #1976d2;
  color: #fff;
  font-family: inherit;
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  transition: background-color 0.2s;
}
.button:hover {
  background-color: #1565c0;
}
.button:active {
  background-color: #0d47a1;
}
.button:focus-visible {
  outline: 2px solid #1976d2;
  outline-offset: 2px;
}
.button:disabled {
  background-color: #e0e0e0;
  color: #757575;
  cursor: not-allowed;
}
.button.loading {
  background-color: #1976d2;
  color: #fff;
  cursor: progress;
}
/* 로딩 중에도 버튼의 너비가 유지되도록 글자를 투명하게 처리 */
.button.loading .text {
  opacity: 0;
}
</style>
