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

// 清除接口购物车商品
export const delCartAPI=(ids)=>{
  return http.request({
    url:'/member/cart',
    method:'DELETE',
    data:{
      ids
    }
  })
}

// 合并本地和接口购物车
export const mergeCartAPI=(data)=>{
  return http.request({
    url:'/member/cart/merge',
    method:'POST',
    data
  })
}
