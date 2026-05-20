import { useIntersectionObserver } from '@vueuse/core'
//定义懒加载插件
export const lazyplugin = {
  install(app) {
    //懒加载指令逻辑

    app.directive('img-lazy', {
      mounted(el, binding) {
        //el 指令绑定的元素
        //binding 指令相关的信息对象binding.value 指令等于号后面的绑定的表达式的值 图片url
        // console.log(el, binding.value)
        const { stop } = useIntersectionObserver(
          el,
          ([{ isIntersecting }]) => {
            //console.log(isIntersecting)
            if (isIntersecting) {
              // 图片进入视口区域 加载图片
              el.src = binding.value
              // 第一次加载完成后 停止监听
              stop()
            }
          }
        )
      }
    })
  }
}
