'use strict'
import VueAMap from 'vue-amap'
import markerIcon from '@/assets/marker_red.jpg'

/**
 * User: Jing.Zou
 * Date: 2020/2/16
 * Time: 22:29
 * Desc:
 */

export const $initAMap = () => {
  localStorage.removeItem('_AMap_raster');
  // 地图
  VueAMap.initAMapApiLoader({
    key: process.env.VUE_APP_MAP_KEY,
    plugin: ['Autocomplete', 'PlaceSearch', 'Scale', 'OverView', 'AMap.MouseTool', 'ToolBar', 'MapType', 'AMap.PolyEditor', 'AMap.CircleEditor', 'Geolocation'],
    v: '1.4.4'
  });
}

// 图标
export const icons = {
  markerIcon
}