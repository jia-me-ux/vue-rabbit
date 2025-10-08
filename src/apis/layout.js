import http from '@/utils/http'

export function getCategoryListAPI () {
  return http.request({
    url: '/home/category/head',
    method:'GET'
  })
}
