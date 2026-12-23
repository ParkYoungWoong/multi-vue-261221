import { createRouter, createWebHistory } from 'vue-router'
import HomePage from './pages/HomePage.vue'
// import AboutPage from './pages/AboutPage.vue'
import MoviesPage from './pages/MoviesPage.vue'
import MovieDetailsPage from './pages/MovieDetailsPage.vue'
// import SignInPage from './pages/SignInPage.vue'
// import NotFoundPage from './pages/NotFoundPage.vue'

// createWebHistory => https://heropy.dev/about => 서버 세팅 O
// createWebHashHistory => https://heropy.dev/#/about => 서버 세팅 X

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
      component: () => import('./pages/AboutPage.vue')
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
      component: () => import('./pages/SignInPage.vue'),
      meta: { guestOnly: true }
    },
    {
      // 일치하는 경로가 없는 모든 주소
      path: '/:pathMatch(.*)*',
      component: () => import('./pages/NotFoundPage.vue')
    }
  ]
})
