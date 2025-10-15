import http from '@/utils/http.js'


export const getCheckInfoAPI=()=>{
  return http.request({
    url:'/member/order/pre',
    method:'GET',
  })
}

// 提交订单(准备开始支付)
export const createOrderAPI=(data)=>{
  return http.request({
    url:'/member/order',
    method:'POST',
    data
  })
}


