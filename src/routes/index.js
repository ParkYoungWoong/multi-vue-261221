import { createRouter, createWebHistory } from 'vue-router'
import HomePage from './pages/HomePage.vue'
import AboutPage from './pages/AboutPage.vue'
import MoviesPage from './pages/MoviesPage.vue'
import MovieDetailsPage from './pages/MovieDetailsPage.vue'
import SignInPage from './pages/SignInPage.vue'

export default createRouter({
  history: createWebHistory(),
  scrollBehavior() {
    return { top: 0, left: 0 }
  },
  routes: [
    {
      path: '/',
      component: HomePage
    },
    {
      path: '/about',
      component: AboutPage
    },
    {
      path: '/movies',
      component: MoviesPage,
      meta: { auth: true }
    },
    {
      // http://localhost:5173/movies/tt1234567
      path: '/movies/:movieId',
      component: MovieDetailsPage,
      meta: { auth: true }
    },
    {
      path: '/signin',
      component: SignInPage
    }
  ]
})
