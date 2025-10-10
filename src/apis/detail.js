import http from '@/utils/http.js'


export const getDetail = (id) => {
  return http.request({
    url: '/goods',
    params: {
      id
    }
  })
}
