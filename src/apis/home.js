import http from '@/utils/http'

export function getBannerAPI () {
  return http.request({
    url: '/home/banner',
    method:'GET'
  })
}

export const findNewAPI = () => {
  return http({
    url:'/home/new',
    method:'GET'
  })
}

export const getHotAPI=()=>{
  return http({
    url:'/home/hot',
    method:'GET'
  })
}
