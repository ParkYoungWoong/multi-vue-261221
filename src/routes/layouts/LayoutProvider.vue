<script setup>
import { RouterView, useRoute } from 'vue-router'
import Default from './DefaultLayout.vue'

// 사용할 레이아웃 목록 지정
const layouts = {
  Default
}

// console.log(layouts.Default) // 점 표기법 (정적)
// console.log(layouts['Default']) // 대괄호 표기법 (동적)

// 현재 라우트 객체(정보) 가져오기
const route = useRoute()
</script>

<template>
  <!-- 동적 레이아웃 출력 및 기본 레이아웃 지정 -->
  <Component :is="layouts[route.meta.layout || 'Default']">
    <RouterView />
  </Component>
</template>
