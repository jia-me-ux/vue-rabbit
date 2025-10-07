import http from '@/utils/http'

export function getCategoryAPI () {
  return http.request({
    url: '/home/category/head',
    method:'GET'
  })
}
