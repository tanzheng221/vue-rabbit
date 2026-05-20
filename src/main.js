import { createApp } from 'vue'
import { createPinia } from 'pinia'
import piniaPluginPersistedstate from 'pinia-plugin-persistedstate'
//引入组件插件
import { componentPlugin } from '@/components'

import App from './App.vue'
import router from './router'
//引入初始化样式文件
import '@/styles/element/common.scss'
//引入懒加载插件并且注册
import { lazyplugin } from '@/directives'
//测试接口文件
//import { getCategory } from '@/apis/testApi'
// 调用测试接口
//getCategory().then(res => { console.log(res) }
//)

const app = createApp(App)
const pinia = createPinia()
app.use(pinia)
app.use(router)
//注册懒加载插件
app.use(lazyplugin)
//注册组件插件
app.use(componentPlugin)

app.mount('#app')
//注册持久化插件
pinia.use(piniaPluginPersistedstate)
//定义全局指令

