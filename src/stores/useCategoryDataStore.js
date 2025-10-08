import { defineStore } from 'pinia'
import { ref } from 'vue'
import { getCategoryDataAPI } from '@/apis/category.js'
import { ElMessage } from 'element-plus'

export const useCategoryDataStore=defineStore('useCategoryData',()=>{
  const categoryData=ref([])

  //获取导航栏数据
  const getCategoryData = async (id) => {
    const res = await getCategoryDataAPI(id)
    if (res.code==='1'&&res.result){
      categoryData.value=res.result
    }else{
      ElMessage.error('获取分类列表失败')
    }
  }

  return{
    //状态
    categoryData,
    //方法
    getCategoryData
  }

})
