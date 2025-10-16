import { createRouter, createWebHistory } from 'vue-router'
import Layout from '@/views/Layout/LayoutIndex.vue'
import Login from '@/views/Login/LoginIndex.vue'
import Home from '@/views/Home/HomeIndex.vue'
import Category from '@/views/Category/CategoryIndex.vue'
import SubCategoryIndex from '@/views/SubCategory/SubCategoryIndex.vue'
import DetailIndex from '@/views/detail/DetailIndex.vue'
import CartList from '@/views/CartList/CartList.vue'
import CheckOut from '@/views/CheckOut/CheckOut.vue'
import PayIndex from '@/views/Pay/PayIndex.vue'
import PayBack from '@/views/Pay/PayBack.vue'
import MemberIndex from '@/views/Member/MemberIndex.vue'
import UserInfo from '@/views/Member/components/UserInfo.vue'
import UserOrder from '@/views/Member/components/UserOrder.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      component:Layout,
      children:[
        {
        path:'',
        component:Home
        },
        {
        path:'category/:id',
        component:Category
        },
        {
          path:'detail/:id',
          component:DetailIndex
        },
        {
          path:'category/sub/:id',
          component:SubCategoryIndex
        },
        {
          path:'cartlist',
          component:CartList
        },
        {
          path:'checkout',
          component:CheckOut
        },
        {
          path:'pay',
          component:PayIndex
        },
        {
          path:'paycallback',
          component:PayBack
        },
        {
          path:'member',
          component:MemberIndex,
          children:[
            {
              path:'user',
              component:UserInfo
            },
            {
              path:'order',
              component:UserOrder
            }
          ]
        }
      ]
    },
    {
      path: '/login',
      component:Login,
    },
  ],
  // 路由滚动行为定制
  scrollBehavior(){
    return {
      top:0
    }
  }
})

export default router
