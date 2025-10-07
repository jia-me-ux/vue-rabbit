import { defineStore } from 'pinia'
import { ref } from 'vue'
import { getCategoryAPI } from '@/apis/layout.js'
import { ElMessage } from 'element-plus'


export const useCategoryStore=defineStore('useCategory',()=>{
  const CategoryList = ref([])

  //获取导航栏数据
  const getCategory = async () => {
    const res = await getCategoryAPI()
    console.log('category',res.result)
    if (res.code==='1'&&res.result){
      CategoryList.value=res.result
    }else{
      ElMessage.error('获取分类列表失败')
    }
  }

  return{
    //状态
    CategoryList,
    //方法
    getCategory
  }

})
