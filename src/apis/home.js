import http from '@/utils/http'

export function getBannerAPI () {
  return http.request({
    url: '/home/banner',
    method:'GET'
  })
}
