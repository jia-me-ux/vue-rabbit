import { computed, ref } from 'vue'
import { dayjs } from 'element-plus'


export const useCountDown=()=>{
  let time=ref()
  const formatTime=computed(()=>dayjs.unix(time.value).format('mm分ss秒'))


  const start=(currentTime)=>{
    time.value=currentTime
    setInterval(()=>{
      time.value--
    },1000)
  }

  return{
    formatTime,
    start
  }
}
