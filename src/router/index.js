import { createRouter, createWebHistory } from 'vue-router'
import Layout from '@/views/Layout/LayoutIndex.vue'
import Login from '@/views/Login/LoginIndex.vue'
import Home from '@/views/Home/HomeIndex.vue'
import Category from '@/views/Category/CategoryIndex.vue'
import SubCategoryIndex from '@/views/SubCategory/SubCategoryIndex.vue'
import DetailIndex from '@/views/detail/DetailIndex.vue'
import CartList from '@/views/CartList/CartList.vue'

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
          path:'category/sub/:id',
          component:SubCategoryIndex
        },
        {
          path:'cartlist',
          component:CartList
        }
      ]
    },
    {
      path: '/login',
      component:Login,
    },
    {
      path:'/detail/:id',
      component:DetailIndex
    }
  ],
  // 路由滚动行为定制
  scrollBehavior(){
    return {
      top:0
    }
  }
})

export default router
