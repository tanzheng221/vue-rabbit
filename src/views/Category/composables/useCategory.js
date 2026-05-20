//封装分类数据相关代码
import { getCategoryAPI } from '@/apis/category'
import { ref, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import { onBeforeRouteUpdate } from 'vue-router'
export function useCategory() {
  const categoryData = ref({})
  const route = useRoute()
  const getCategory = async (id = route.params.id) => {
    const res = await getCategoryAPI(id)
    categoryData.value = res.result
  }
  // 组件挂载时获取数据
  onMounted(() => getCategory())
  //目标:路由参数变化时，可以把分类数据接口重新发送
  onBeforeRouteUpdate((to) => {
    console.log('路由参数变化了')
    //存在问题:使用最新的路由参数请求最新的分类依据
    console.log(to)
    getCategory(to.params.id)
  })
  return {
    categoryData
  }
}
