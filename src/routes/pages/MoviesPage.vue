<script setup>
import { ref } from 'vue'
import { RouterLink } from 'vue-router'

const movies = ref([])
const searchText = ref('')

async function fetchMovies() {
  const res = await fetch(`https://omdbapi.com/?apikey=9d38c929&s=${searchText.value}`)
  // const data = await res.json()
  // const movies = data.Search // 영화 목록의 배열!
  const { Search } = await res.json()
  movies.value = Search
}
</script>

<template>
  <div>
    <input
      v-model="searchText"
      @keydown.enter="fetchMovies" />
    <!-- <input
      :value="searchText"
      @input="searchText = $event.target.value"
      @keydown.enter="fetchMovies" /> -->
    <button @click="fetchMovies">검색</button>
  </div>
  <ul>
    <template
      v-for="movie in movies"
      :key="movie.imdbID">
      <li v-if="Number(movie.Year) >= 2010">
        <RouterLink :to="`/movies/${movie.imdbID}`">
          {{ movie.Title }}({{ movie.Year }})
        </RouterLink>
      </li>
    </template>
  </ul>
</template>

<style scoped></style>
