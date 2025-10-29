import httpInstance from "@/utils/http";

// 获取轮播图列表
export function getBannerAPI(params = {}) {
  const { distributionSite = '1' } = params;
  return httpInstance({
    url: '/home/banner',
    params: {
      distributionSite
    }
  });
}

// 获取新鲜好物列表
export function getNewAPI() {
  return httpInstance({
    url: '/home/new'
  });
}

// 获取人气推荐列表
export function getHotAPI() {
  return httpInstance({
    url: '/home/hot'
  });
}

// 获取商品列表
export function getGoodsAPI() {
  return httpInstance({
    url: '/home/goods'
  });
}