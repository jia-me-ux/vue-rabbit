import http from '@/utils/http'

export function getBannerAPI (contributionSite) {
  // const {contributionSite='1'}=params
  return http.request({
    url: '/home/banner',
    method:'GET',
    params:{
      contributionSite
    }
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

export const getGoodsAPI=()=>{
  return http({
    url:'/home/goods',
    method:'GET'
  })
}
