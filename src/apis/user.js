import http from '@/utils/http.js'
// 和用户信息有关的接口


export const loginAPI=({account,password})=>{
  return http.request({
    url:'/login',
    method:'POST',
    data:{
      account,
      password
    }
  })
}

export const getLikeListAPI = ({ limit = 4 }) => {
  return http.request({
    url:'/goods/relevant',
    method:'GET',
    params: {
      limit
    }
  })
}

/*
params: {
	orderState:0,
  page:1,
  pageSize:2
}
*/


export const getUserOrder = (params) => {
  return http.request({
    url:'/member/order',
    method:'GET',
    params
  })
}
