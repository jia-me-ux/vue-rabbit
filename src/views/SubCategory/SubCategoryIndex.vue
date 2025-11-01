<script setup>


import { onMounted, ref } from 'vue'
import { ElMessage } from 'element-plus'
import { useRoute } from 'vue-router'
import { getCategoryFilterAPI, getSubCategoryAPI } from '@/apis/category.js'
import GoodsItem from '@/views/Home/components/GoodsItem.vue'

const route=useRoute()
const filterData=ref([])
const getFilterData=async ()=>{
  const res=await getCategoryFilterAPI(route.params.id)
  console.log("filterData",res.result)
  if (res.code==='1'&&res.result){
    filterData.value=res.result
  }else{
    ElMessage.error('获取分类列表失败')
  }
}
onMounted(()=>{
  getFilterData()
})

//获取商品数据
const goodList=ref([])
const reqData=ref({
  categoryId:route.params.id,
  page:1,
  pageSize:20,
  sortField: 'publishTime'
})

const getGoodList=async ()=>{
  const res=await getSubCategoryAPI(reqData.value)
  if (res.result){
    goodList.value=res.result.items
  }else{
    ElMessage.error('获取goodList失败')
  }
}
onMounted(()=>{
  getGoodList()
})

const tabChange=()=>{
  console.log(reqData.value.sortField)
  reqData.value.page = 1
  getGoodList()
}

// 触底加载事件
const disabled=ref(false)
const load=async ()=>{
  console.log('触底加载')
  reqData.value.page++
  const res=await getSubCategoryAPI(reqData.value)
  goodList.value=[...goodList.value,...res.result.items]
  console.log("res长度",res.result.items.length)
  if (res.result.items.length===0){
    disabled.value=true
  }
}
</script>

<template>
  <div class="container ">
    <!-- 面包屑 -->
    <div class="bread-container">
      <el-breadcrumb separator=">">
        <el-breadcrumb-item :to="{ path: '/' }">首页</el-breadcrumb-item>
        <el-breadcrumb-item :to="{ path: '/' }">{{filterData.parentName}}
        </el-breadcrumb-item>
        <el-breadcrumb-item>{{filterData.name}}</el-breadcrumb-item>
      </el-breadcrumb>
    </div>
    <div class="sub-container">
      <el-tabs v-model="reqData.sortField"  @tab-change="tabChange">
        <el-tab-pane label="最新商品" name="publishTime"></el-tab-pane>
        <el-tab-pane label="最高人气" name="orderNum"></el-tab-pane>
        <el-tab-pane label="评论最多" name="evaluateNum"></el-tab-pane>
      </el-tabs>
      <!--无限滚动，触底加载      -->
      <div class="body" v-infinite-scroll="load" :infinite-scroll-disabled="disabled">
        <!-- 商品列表-->
        <GoodsItem  v-for="good in goodList" :good="good" :key="good.id" />
      </div>
    </div>
  </div>

</template>



<style lang="scss" scoped>
.bread-container {
  padding: 25px 0;
  color: #666;
}

.sub-container {
  padding: 20px 10px;
  background-color: #fff;

  .body {
    display: flex;
    flex-wrap: wrap;
    padding: 0 10px;
  }

  .goods-item {
    display: block;
    width: 220px;
    margin-right: 20px;
    padding: 20px 30px;
    text-align: center;

    img {
      width: 160px;
      height: 160px;
    }

    p {
      padding-top: 10px;
    }

    .name {
      font-size: 16px;
    }

    .desc {
      color: #999;
      height: 29px;
    }

    .price {
      color: $priceColor;
      font-size: 20px;
    }
  }

  .pagination-container {
    margin-top: 20px;
    display: flex;
    justify-content: center;
  }


}
</style>
