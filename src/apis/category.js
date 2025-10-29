import httpInstance from "@/utils/http";

// 获取一级分类数据
export function getCategoryAPI(id) {
  return httpInstance({
    url: '/category',
    params: {
      id
    }
  })
}

// 获取二级分类数据
export function getSubCategoryAPI(data) {
  return httpInstance({
    url: '/category/goods/temporary',
    method: 'post',
    data
  })
}

// 获取筛选数据
export function getCategoryFilterAPI(id) {
  return httpInstance({
    url: '/category/sub/filter',
    params: {
      id
    }
  })
}