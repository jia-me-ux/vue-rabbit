import { defineStore } from 'pinia'
import { computed, ref } from 'vue'


export const useCartStore=defineStore('cart',()=>{
  const cartList=ref([])
  const addCart=(goods)=>{
    const item=cartList.value.find(item=>item.skuId===goods.skuId)
    if (item){
      item.count++
    }else{
      cartList.value.push(goods)
    }
  }
  // 删除购物车商品
  const delCart=(skuId)=>{
    const index = cartList.value.findIndex(item => item.skuId === skuId);
     cartList.value.splice(index,1)
  }

  const totalCount=computed(()=>{
    return cartList.value.reduce((a,c)=>a+c.count,0)
  })
  const totalPrice=computed(()=>{
    return cartList.value.reduce((a,c)=>a+c.count*c.price,0)
  })
  return{
    cartList,
    totalCount,
    totalPrice,
    delCart,
    addCart
  }
},{
  persist:true
})
