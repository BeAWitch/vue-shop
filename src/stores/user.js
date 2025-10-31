import { defineStore } from "pinia";
import { ref } from "vue";
import { loginAPI } from "@/apis/user";

export const useUserStore = defineStore("user", () => {
  const user = ref({});
  const getUserInfo = ({ account, password }) => {
    const res = loginAPI({ account, password })
    user.value = res.data;
  }
  
  // 退出登录
  const logout = () => {
    user.value = {};
  }

  return {
    user,
    getUserInfo,
    logout
  }
}, {
  persist: true
});