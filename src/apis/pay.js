import http from '@/utils/http.js'

// 获取订单页面数据
export const getOrderAPI=(id)=>{
  return http.request({
    url:`/member/order/${id}`,
    method:'GET',
    params:{
      id
    }
  })
}
