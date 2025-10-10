<script setup>
import { ElMessage } from 'element-plus'
import { computed, onMounted, ref } from 'vue'
import { useRoute } from 'vue-router'
import { fetchHotGoodsAPI } from '@/apis/detail.js'


const props=defineProps({
  type:{
    type:Number,
    default:1
  }
})

const title=computed(()=>{
  if (props.type===1){
    return '24小时热榜'
  }
  if (props.type===2){
    return  '周热榜'
  }
})

const goodList = ref([])
const route = useRoute()
const getHotList = async () => {
  const res=await fetchHotGoodsAPI({
    id:route.params.id,
    type:props.type
  })
  if (res.result){
    goodList.value=res.result
  }else{
    ElMessage.error('获取goodList失败')
  }
}
onMounted(()=>{
  getHotList()
})
</script>


<template>
  <div class="goods-hot">
    <h3>{{title}}</h3>
    <!-- 商品区块 -->
    <RouterLink to="/" class="goods-item" v-for="item in goodList" :key="item.id">
      <img :src="item.picture" alt="" />
      <p class="name ellipsis">{{item.name}}</p>
      <p class="desc ellipsis">{{item.desc}}</p>
      <p class="price">&yen;{{item.price}}</p>
    </RouterLink>
  </div>
</template>


<style scoped lang="scss">
.goods-hot {
  h3 {
    height: 70px;
    background: $helpColor;
    color: #fff;
    font-size: 18px;
    line-height: 70px;
    padding-left: 25px;
    margin-bottom: 10px;
    font-weight: normal;
  }

  .goods-item {
    display: block;
    padding: 20px 30px;
    text-align: center;
    background: #fff;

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
}
</style>
