export default {
  // 접근을 허용하면 true, 거부하면 false를 반환
  guard(to) {
    if (!to.meta.guestOnly) return true
    return !localStorage.getItem('token')
  },
  // 접근이 거부됐을 때(이미 로그인한 경우) 이동할 경로
  redirect() {
    return '/'
  }
}
