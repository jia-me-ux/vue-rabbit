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

export const getCategoryFilterAPI=(id)=>{
  return http.request({
    url:'/category/sub/filter',
    method:'GET',
    params:{
      id
    }
  })
}

/**
 * @description: 获取导航数据
 * @data {
 categoryId: 1005000 ,
 page: 1,
 pageSize: 20,
 sortField: 'publishTime' | 'orderNum' | 'evaluateNum'
 }
 * @return {*}
 */
export const getSubCategoryAPI = (data) => {
  return http.request({
    url: '/category/goods/temporary',
    method: 'POST',
    data
  })
}
