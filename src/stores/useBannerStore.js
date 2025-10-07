import { defineStore } from 'pinia'
import { ref } from 'vue'
import { ElMessage } from 'element-plus'
import { getBannerAPI } from '@/apis/home.js'


export const useBannerStore=defineStore('useBanner',()=>{
  const BannerList = ref([])

  //获取导航栏数据
  const getBanner = async () => {
    const res = await getBannerAPI()
    console.log('banner',res.result)
    if (res.code==='1'&&res.result){
      BannerList.value=res.result
    }else{
      ElMessage.error('获取轮播图数据失败')
    }
  }

  return{
    //状态
    BannerList,
    //方法
    getBanner
  }

})
