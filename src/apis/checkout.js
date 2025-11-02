import httpInstance from "@/utils/http";

// 获取详情
export function getCheckoutInfoAPI() {
  return httpInstance({
    url: '/member/order/pre',
  })
}

// 生成订单
export function createOrderAPI(data) {
  return httpInstance({
    url: '/member/order',
    method: 'post',
    data
  })
}