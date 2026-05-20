//管理用户数据相关
import { defineStore } from 'pinia'
import { ref } from 'vue'
import { loginAPI } from '@/apis/user'
import { useCartStore } from './cartStore'
import { mergeCartAPI } from '@/apis/cart'
export const useUserStore = defineStore('user', () => {
  //定义管理数据的state
  const cartStore = useCartStore()
  const userInfo = ref({})
  //定义获取接口数据的action函数
  const getUserInfo = async (account, password) => {
    const res = await loginAPI({ account, password })
    userInfo.value = res.result
    //合并购物车
    await mergeCartAPI(cartStore.cartList.map(item => {
      return {
        skuId: item.skuId,
        selected: item.selected,
        count: item.count
      }
    }))
    //合并购物车成功后获取最新购物车列表
    cartStore.updateNewList()
  }
  //退出时清除用户信息
  const clearUserInfo = () => {
    userInfo.value = {}
    //清除购物车的action
    cartStore.clearCart()
  }
  //
  //以对象形式返回state和action函数
  return {
    userInfo,
    getUserInfo,
    clearUserInfo
  }
},
  {
    persist: true
  })
