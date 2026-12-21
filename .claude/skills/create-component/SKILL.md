---
name: create-component
description: 새로운 Vue 컴포넌트를 생성하거나 초기화할 때 사용하는 스킬
argument-hint: 생성할 컴포넌트 파일의 경로
model: haiku
effort: low
---

아래 코드로 새로운 Vue 컴포넌트를 생성한다.
정확한 경로가 없이 파일 이름만 제공되면 `src/components/` 폴더에 생성한다.
기존에 존재하는 파일을 인수로 받으면 따로 물어보지 않고 새로 덮어쓴다.

```vue
<script setup>
// import { ref } from 'vue'
</script>

<template>
  <div></div>
</template>

<style scoped></style>
```
