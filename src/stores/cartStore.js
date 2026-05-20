//封装购物车模块
import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { useUserStore } from './userStore'
import { insertCartAPI, findNewCartListAPI, delCartAPI } from '@/apis/cart'

export const useCartStore = defineStore('cart', () => {

  const userStore = useUserStore()
  const isLogin = computed(() => userStore.userInfo.token)

  //获取最新列表action
  const updateNewList = async () => {
    const res = await findNewCartListAPI()
    cartList.value = res.result
  }
  //定义carlist
  const cartList = ref([])
  //2.定义action-添加购物车addcart
  const addCart = async (goods) => {
    const { skuId, count } = goods
    if (isLogin.value) {
      //登录状态下添加购物车
      await insertCartAPI({ skuId, count })
      //添加成功后获取最新购物车列表
      updateNewList()
    } else {
      //添加购物车操作
      //已添加count+1
      //未添加直接push
      //思路看skuid是否可以在cartlist中找到
      const item = cartList.value.find((item) => goods.skuId === item.skuId)
      if (item) {
        item.count++
      } else {
        cartList.value.push(goods)
      }
    }
  }


  //单选功能
  const singleCheck = (skuId, selected) => {
    const item = cartList.value.find((item) => item.skuId === skuId)
    item.selected = selected
  }

  //全选功能
  const allCheck = (selected) => {
    cartList.value.forEach((item) => item.selected = selected)
  }

  //定义action删除函数
  const delCart = async (skuId) => {
    if (isLogin.value) {
      //调用接口实现购物车的删除功能
      await delCartAPI([skuId])
      updateNewList()
    } else {
      //1.splice找到下标
      const idx = cartList.value.findIndex((item) => skuId === item.skuId)
      cartList.value.splice(idx, 1)
      //2.filter过滤
    }

  }

  //清除购物车
  const clearCart = () => {
    cartList.value = []
  }

  //计算属性
  //1.总数
  const allCount = computed(() => cartList.value.reduce((a, c) => a + c.count, 0))
  //.总价
  const allPrice = computed(() => cartList.value.reduce((a, c) => a + c.count * c.price, 0))

  //已选择数量
  const selectedCount = computed(() => cartList.value.filter(item => item.selected).reduce((a, c) => a + c.count, 0))
  //已选择商品价格合计
  const selectedPrice = computed(() => cartList.value.filter(item => item.selected).reduce((a, c) => a + c.count * c.price, 0))
  //是否全选
  const isAll = computed(() => cartList.value.every((item) => item.selected))
  return {
    cartList,
    addCart,
    delCart,
    allCount,
    isAll,
    allPrice,
    singleCheck,
    allCheck,
    selectedCount,
    selectedPrice,
    clearCart,
    updateNewList
  }
},
  {
    persist: true
  })
