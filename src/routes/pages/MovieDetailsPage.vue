<script setup>
import { ref, watch } from 'vue'
import { useRoute } from 'vue-router'

const route = useRoute()
const movie = ref(null)
const errorMessage = ref('')

async function fetchMovieDetails(movieId) {
  movie.value = null
  errorMessage.value = ''
  try {
    const res = await fetch(`https://omdbapi.com/?apikey=9d38c929&i=${movieId}`)
    const data = await res.json()
    // OMDB API는 실패해도 본문의 Response 값('True', 'False')으로 결과를 알려줌
    if (data.Response === 'False') {
      throw new Error(data.Error)
    }
    movie.value = data
  } catch (error) {
    console.error(error)
    errorMessage.value = '영화 정보를 가져오지 못했습니다.'
  }
}

// 주소의 movieId 값이 바뀌면 영화 상세 정보를 다시 가져오기
watch(() => route.params.movieId, fetchMovieDetails, { immediate: true })
</script>

<template>
  <div>
    <template v-if="movie">
      <h1>{{ movie.Title }}</h1>
      <!-- 포스터가 없는 영화는 Poster 값이 'N/A' -->
      <img
        v-if="movie.Poster !== 'N/A'"
        :src="movie.Poster"
        :alt="movie.Title" />
      <p>{{ movie.Plot }}</p>
    </template>
    <p v-else-if="errorMessage">{{ errorMessage }}</p>
  </div>
</template>

<style scoped>
img {
  max-width: 100%;
}
</style>
