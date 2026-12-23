import router from '@/routes'
import requiresAuth from './requiresAuth'
import guestOnly from './guestOnly'

// 모든 페이지로 이동하기 직전에 실행
router.beforeEach(to => {
  if (!requiresAuth.guard(to)) return requiresAuth.redirect(to)
  if (!guestOnly.guard(to)) return guestOnly.redirect(to)
  return true
})
