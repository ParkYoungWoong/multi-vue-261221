import { ref } from 'vue'
import { defineStore } from 'pinia'

export const useMovieStore = defineStore('movie', () => {
  const movies = ref([])
  const searchText = ref('')

  async function fetchMovies() {
    const res = await fetch(`https://omdbapi.com/?apikey=9d38c929&s=${searchText.value}`)
    // const data = await res.json()
    // const movies = data.Search // 영화 목록의 배열!
    const { Search } = await res.json()
    movies.value = Search
  }

  return { movies, searchText, fetchMovies }
})
