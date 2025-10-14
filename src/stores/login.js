import { defineStore } from 'pinia'
import { ref } from 'vue'
import { loginAPI } from '@/apis/login.js'
import { ElMessage } from 'element-plus'
import router from '@/router/index.js'
import { useCartStore } from '@/stores/cartStore.js'
import { mergeCartAPI } from '@/apis/cart.js'


export const useUserStore=defineStore('user',()=>{
    const userInfo=ref({})
    const cartStore=useCartStore()
    const getUserInfo=async({account,password})=>{
      const res=await loginAPI({account,password})
      if (res.result&&res.code==='1'){
        userInfo.value=res.result
        // 合并购物车数据
        await mergeCartAPI(cartStore.cartList.map(item=>{
          return {
            skuId:item.skuId,
            selected:item.selected,
            count:item.count
          }
        }))
        await cartStore.updataNewList()
        ElMessage.success('登录成功')
        router.replace('/')
      }else{
        ElMessage.error('登陆失败')
      }
    }

    const clearUserInfo=()=>{
      // 清除本地用户数据
      userInfo.value={}
      // 清除购物车数据
      cartStore.clearCart()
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

