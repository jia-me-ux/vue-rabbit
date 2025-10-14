import { defineStore } from 'pinia'
import { computed, ref } from 'vue'
import { useUserStore } from '@/stores/login.js'
import { delCartAPI, findNewCartListAPI, insertCartAPI } from '@/apis/cart.js'


export const useCartStore=defineStore('cart',()=>{
  const cartList=ref([])
  const userStore=useUserStore()
  const isLogin=computed(()=>{
    return !!userStore.userInfo.token
  })
  const addCart=async (goods)=>{
    const {skuId,count}=goods
    if (isLogin.value){
      await insertCartAPI({skuId,count})
      updataNewList()
    }else {
      const item=cartList.value.find(item=>item.skuId===goods.skuId)
      if (item){
        item.count++
      }else{
        cartList.value.push(goods)
      }
    }

  }
  // 删除购物车商品
  const delCart=async (skuId)=>{
    if (isLogin.value){
      await delCartAPI([skuId])
      updataNewList()
    }else{
      const index = cartList.value.findIndex(item => item.skuId === skuId);
      cartList.value.splice(index,1)
    }
  }

  //获取最新接口购物车列表
  const updataNewList=async ()=>{
    const res=await findNewCartListAPI()
    cartList.value=res.result
  }
  // 商品总数量
  const totalCount=computed(()=>{
    return cartList.value.reduce((a,c)=>a+c.count,0)
  })
  // 商品总价
  const totalPrice=computed(()=>{
    return cartList.value.reduce((a,c)=>a+c.count*c.price,0)
  })

  // 退出登陆时清空购物车
  const clearCart=()=>{
    cartList.value=[]
  }

  //商品选中
  const singleCheck=(id,selected)=>{
    const item=cartList.value.find(item=>item.skuId===id)
    item.selected=selected
  }
  // 总体确认按钮
  const allCheck=(selected)=>{
    return cartList.value.forEach(item=>item.selected=selected)
  }

  const isAll=computed(()=>{
    return cartList.value.every(item=>item.selected===true)
  })
  // 选择的商品的总数量
  const selectedCount=computed(()=>{
    return cartList.value.filter(item=>item.selected).reduce((a,c)=>a+c.count,0)
  })
  //选择的商品的总价格
  const selectedPrice=computed(()=>{
    return cartList.value.filter(item=>item.selected).reduce((a,c)=>a+c.count*c.price,0)
  })



  return{
    cartList,
    totalCount,
    totalPrice,
    isAll,
    selectedCount,
    selectedPrice,
    delCart,
    addCart,
    singleCheck,
    allCheck,
    clearCart,
    updataNewList
  }
},{
  persist:true
})
