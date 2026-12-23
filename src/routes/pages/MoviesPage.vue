<script setup>
import { RouterLink } from 'vue-router'
import { useMovieStore } from '@/stores/movie'

const movieStore = useMovieStore()
</script>

<template>
  <div>
    <input
      v-model="movieStore.searchText"
      @keydown.enter="movieStore.fetchMovies" />
    <!-- <input
      :value="searchText"
      @input="searchText = $event.target.value"
      @keydown.enter="fetchMovies" /> -->
    <button @click="movieStore.fetchMovies">검색</button>
  </div>
  <ul>
    <template
      v-for="movie in movieStore.movies"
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
