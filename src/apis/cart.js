import http from '@/utils/http.js'

export const insertCartAPI=({skuId,count})=>{
  return http.request({
    url:'/member/cart',
    method:'POST',
    data:{
      skuId,
      count
    }
  })
}

export const findNewCartListAPI=()=>{
  return http.request({
    url:'/member/cart',
    method:'GET'
  })
}
