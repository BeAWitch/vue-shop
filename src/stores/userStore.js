import { defineStore } from "pinia";
import { ref } from "vue";
import { loginAPI } from "@/apis/user";
import { useCartStore } from "./cartStore";
import { mergeCartAPI } from "@/apis/cart";

export const useUserStore = defineStore("user", () => {
  const cartStore = useCartStore();
  const user = ref({});
  const getUserInfo = ({ account, password }) => {
    const res = loginAPI({ account, password })
    user.value = res.data;
    mergeCartAPI(cartStore.cartList.map(item => {
      return {
        skuId: item.skuId,
        selected: item.selected,
        count: item.count
      }
    }))
    cartStore.updateCartList();
  }
  
  // 退出登录
  const logout = () => {
    user.value = {};
    cartStore.clearCart();
  }

  return {
    user,
    getUserInfo,
    logout
  }
}, {
  persist: true
});