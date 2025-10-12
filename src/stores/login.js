import { defineStore } from 'pinia'
import { ref } from 'vue'
import { loginAPI } from '@/apis/login.js'
import { ElMessage } from 'element-plus'
import router from '@/router/index.js'


export const useUserStore=defineStore('user',()=>{
  const userInfo=ref({})
  const getUserInfo=async({account,password})=>{
    const res=await loginAPI({account,password})
    if (res.result&&res.code==='1'){
      userInfo.value=res.result
      ElMessage.success('登录成功')
      router.replace('/')
    }else{
      ElMessage.error('登陆失败')
    }
  }

  const clearUserInfo=()=>{
    userInfo.value={}
  }

  return{
    userInfo,
    getUserInfo,
    clearUserInfo
  }
},
  {
    persist: true,
  }
)
