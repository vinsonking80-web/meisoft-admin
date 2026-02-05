/**
 * User: Jing.Zou
 * Date: 2021/2/5
 * Time: 9:46
 * Desc: AMap的工具方法
 */

import AMapLoader from '@amap/amap-jsapi-loader';

export default {

  /**
   * 利用新的高德地图加载器API异步加载地图
   * @param options
   * @returns {Promise<any>}
   */
  async load (options) {
    try {
      // AMap为暴露处理的地图类，无需设置
      let AMap = await AMapLoader.load({
        key: process.env.VUE_APP_AMAP_KEY, // 申请好的Web端开发者Key，首次调用 load 时必填
        version: '2.0', // 指定要加载的 JSAPI 的版本，缺省时默认为 1.4.15
        plugins: [], // 需要使用的的插件列表，如比例尺'AMap.Scale'等
        AMapUI: { // 是否加载 AMapUI，缺省不加载
          version: '1.1', // AMapUI 缺省 1.1
          plugins: [] // 需要加载的 AMapUI ui插件
        },
        ...options
      });
      return AMap;
    } catch (e) {
      console.error('地图加载失败', e);
      return Promise.reject(e);
    }
  }
};