import http from '@/utils/http.js'


export const getCategoryDataAPI= (id)=>{
  return http.request({
    url:'/category',
    method:'GET',
    params:{
      id
    }
  })
}
