export default {
  // 접근을 허용하면 true, 거부하면 false를 반환
  guard(to) {
    if (!to.meta.auth) return true
    return Boolean(localStorage.getItem('token'))
  },
  // 접근이 거부됐을 때 이동할 경로
  redirect(to) {
    // /movies => /signin?redirectTo=/movies
    // return '/signin'
    // return `/signin?redirectTo=${to.fullPath}`
    return {
      path: '/signin',
      query: {
        redirectTo: to.fullPath
      }
    }
  }
}
