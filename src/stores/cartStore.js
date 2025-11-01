import { computed, ref } from 'vue'
import { defineStore } from 'pinia'
import { useUserStore } from './userStore'
import { addCartAPI, findNewCartListAPI, delCartAPI } from '@/apis/cart'

export const useCartStore = defineStore('cart', () => {
  const cartList = ref([])
  const userStore = useUserStore()
  const isLogin = computed(() => userStore.user.token)

  const addCart = async (product) => {
    if (isLogin.value) {
      // 登录状态下，将商品添加到购物车
      await addCartAPI({ skuId: product.skuId, count: product.count })
      updateCartList()
    } else {
      if (cartList.value.some(item => item.skuId === product.skuId)) {
        item.count += 1
      }
      else {
        cartList.value.push(product)
      }
    }
  }

  const delCart = async (skuId) => {
    if (isLogin.value) {
      // 登录状态下，将商品从购物车删除
      await delCartAPI([skuId])
      updateCartList()
    } else {
      const index = cartList.value.findIndex(item => item.skuId === skuId)
      cartList.value.splice(index, 1)
    }
  }

  const updateCartList = async () => {
    const res = await findNewCartListAPI()
    cartList.value = res.result
  }

  const clearCart = () => {
    cartList.value = []
  }

  const singleCheck = (skuId, selected) => {
    const item = cartList.value.find(item => item.skuId === skuId)
    if (item) {
      item.selected = selected
    }
  }

  const allCheck = (selected) => {
    cartList.value.forEach(item => {
      item.selected = selected
    })
  }

  const allCount = computed(() => {
    return cartList.value.reduce((total, item) => {
      return total + item.count
    }, 0)
  })

  const allPrice = computed(() => {
    return cartList.value.reduce((total, item) => {
      return total + item.price * item.count
    }, 0)
  })

  const isAll = computed(() => {
    return cartList.value.every(item => item.selected)
  })

  const selectedCount = computed(() => {
    return cartList.value.filter(item => item.selected).reduce((total, item) => {
      return total + item.count
    }, 0)
  })

  const selectedPrice = computed(() => {
    return cartList.value.filter(item => item.selected).reduce((total, item) => {
      return total + item.price * item.count
    }, 0)
  })

  return {
    cartList,
    allCount,
    allPrice,
    isAll,
    selectedCount,
    selectedPrice,
    addCart,
    delCart,
    singleCheck,
    allCheck,
    updateCartList,
    clearCart
  }
}, {
  persist: true
})