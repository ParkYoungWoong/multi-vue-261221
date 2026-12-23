import router from '@/routes'
import requiresAuth from './requiresAuth'

// 모든 페이지로 이동하기 직전에 실행
router.beforeEach(to => {
  if (!requiresAuth.guard(to)) return requiresAuth.redirect(to)
  return true
})
