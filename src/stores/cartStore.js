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
  // 商品总数量
  const totalCount=computed(()=>{
    return cartList.value.reduce((a,c)=>a+c.count,0)
  })
  // 商品总价
  const totalPrice=computed(()=>{
    return cartList.value.reduce((a,c)=>a+c.count*c.price,0)
  })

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
    allCheck
  }
},{
  persist:true
})
