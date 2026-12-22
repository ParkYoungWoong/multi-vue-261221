<script setup>
defineProps({
  // 크기(px)
  size: {
    type: Number,
    default: 80
  },
  // 색상
  color: {
    type: String,
    default: '#e96900'
  },
  // 선 두께(px)
  weight: {
    type: Number,
    default: 8
  },
  // 한 바퀴 도는 데 걸리는 시간(초), 작을수록 빠름
  speed: {
    type: Number,
    default: 1
  },
  // 위치 기준, absolute는 기준 부모 요소의 중앙, fixed는 화면의 중앙에 배치
  position: {
    type: String,
    default: 'static',
    validator: value => ['static', 'relative', 'absolute', 'fixed'].includes(value)
  }
})
</script>

<template>
  <div
    class="loader"
    :class="position"
    :style="{
      '--loader-size': `${size}px`,
      '--loader-color': color,
      '--loader-weight': `${weight}px`,
      '--loader-duration': `${speed}s`,
      position
    }"></div>
</template>

<style scoped>
.loader {
  width: var(--loader-size);
  height: var(--loader-size);
  color: var(--loader-color);
  border: var(--loader-weight) solid;
  border-top-color: transparent;
  border-radius: 50%;
  box-sizing: border-box;
  animation: loader var(--loader-duration) infinite linear;
}
.loader.absolute,
.loader.fixed {
  inset: 0;
  margin: auto;
}
@keyframes loader {
  0% {
    transform: rotate(0deg);
  }
  100% {
    transform: rotate(360deg);
  }
}
</style>
