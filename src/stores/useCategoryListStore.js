import { defineStore } from 'pinia'
import { ref } from 'vue'
import { getCategoryListAPI } from '@/apis/layout.js'
import { ElMessage } from 'element-plus'


export const useCategoryListStore=defineStore('useCategoryList',()=>{
  const categoryList = ref([])

  //获取导航栏数据
  const getCategoryList = async () => {
    const res = await getCategoryListAPI()
    console.log('category',res.result)
    if (res.code==='1'&&res.result){
      categoryList.value=res.result
    }else{
      ElMessage.error('获取分类列表失败')
    }
  }

  return{
    //状态
    categoryList,
    //方法
    getCategoryList
  }

})
