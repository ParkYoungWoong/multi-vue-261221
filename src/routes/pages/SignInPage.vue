<script setup>
import { ref } from 'vue'
import TextField from '@/components/TextField.vue'
import TheButton from '@/components/TheButton.vue'
import { useRouter, useRoute } from 'vue-router'

const id = ref('')
const pw = ref('')
const router = useRouter()
const route = useRoute()

function signIn() {
  if (id.value && pw.value) {
    // ID + PW 서버 전송 => 검증 => 인증 여부 응답 => 로그인 완료!
    const accessToken = 'abcd1234'
    localStorage.setItem('token', accessToken)
    // /signin?redirectTo=/movies
    router.push(route.query.redirectTo || '/')
  }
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
