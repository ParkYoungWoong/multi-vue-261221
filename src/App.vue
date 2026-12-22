<script setup>
import { ref } from 'vue'
import TextField from '@/components/TextField.vue'
import TheButton from '@/components/TheButton.vue'

const id = ref('')
const pw = ref('')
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
    <TheButton
      type="submit"
      :loading="true"
      @click="signIn">
      로그인
    </TheButton>
    <TheButton>회원가입</TheButton>
    <TheButton>확인</TheButton>
    <TheButton>취소</TheButton>
    <TheButton>삭제</TheButton>
    <!-- <button @click="signIn">로그인</button> -->
  </div>
</template>

<style scoped></style>
