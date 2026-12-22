<script setup>
import { ref } from 'vue'
import TextField from '@/components/TextField.vue'
import TheButton from '@/components/TheButton.vue'

const id = ref('')
const pw = ref('')

function signIn() {
  console.log(id, pw)
}
</script>

<template>
  <div>
    <TextField
      v-model="id"
      label="아이디"
      placeholder="아이디를 입력하세요" />
    <TextField
      v-model="pw"
      label="비밀번호"
      type="password"
      placeholder="비밀번호를 입력하세요" />
    <TheButton @click="signIn"> 로그인 </TheButton>
  </div>
</template>

<style scoped></style>
