import { computed, onUnmounted, ref } from 'vue'
import { dayjs } from 'element-plus'

// 倒计时函数
export const useCountDown=()=>{
  let timer=null
  const time=ref()
  const formatTime=computed(()=>dayjs.unix(time.value).format('mm分ss秒'))


  const start=(currentTime)=>{
    time.value=currentTime
    timer=setInterval(()=>{
      time.value--
    },1000)
  }

  onUnmounted(() => {
    if(timer){
      clearInterval(timer)
    }
  })

  return{
    formatTime,
    start
  }
}
