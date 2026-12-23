<script setup>
import { RouterLink } from 'vue-router'
</script>

<template>
  <div class="not-found">
    <p class="code">404</p>
    <h1>페이지를 찾을 수 없습니다</h1>
    <p>주소가 잘못되었거나 페이지가 삭제되었을 수 있습니다.</p>
    <RouterLink to="/">홈으로 이동</RouterLink>
  </div>
</template>

<style scoped>
.not-found {
  padding: 64px 0;
  text-align: center;
}
.code {
  margin: 0;
  color: #1976d2;
  font-size: 72px;
  font-weight: 700;
  line-height: 1;
}
a {
  color: #1976d2;
}
a:hover {
  color: #1565c0;
}
</style>
