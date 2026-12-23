<script setup>
import { RouterLink } from 'vue-router'

// 페이지 이동 메뉴 목록
const navigations = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/movies', label: 'Movies' },
  { to: '/signin', label: 'Sign In' }
]
</script>

<template>
  <header>
    <nav>
      <RouterLink
        v-for="nav in navigations"
        :key="nav.to"
        :to="nav.to">
        {{ nav.label }}
      </RouterLink>
    </nav>
  </header>
</template>

<style scoped>
header {
  padding: 16px;
  border-bottom: 1px solid #e0e0e0;
}
nav {
  display: flex;
  gap: 16px;
}
a {
  color: #546e7a;
  text-decoration: none;
}
a:hover {
  color: #1565c0;
}
/* 현재 페이지와 일치하는 링크 */
a.router-link-exact-active {
  color: #1976d2;
  font-weight: 700;
}
</style>
