import http from '@/utils/http.js'


export const getCheckInfoAPI=()=>{
  return http.request({
    url:'/member/order/pre',
    method:'GET',
  })
}
