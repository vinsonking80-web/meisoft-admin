<template>
  <div class='local'>
    <div :id='mapId' class='local-map'></div>
  </div>
</template>

<script>

import utils from '@/utils'
import mapUtils from './utils'

export default {
  name: 'TrackPolyline',
  data() {
    return {
      mapId: `map-${utils._uuid()}`,
      map: null,
      mass: null,
      polyline: null,
      passedPolyline: null,
      infoWindow: null
    }
  },
  props: {
    polylineArr: {
      type: Array,
      default: () => ([])
    },
    // 未通过的路径样式
    polylineStyle: {
      type: Object,
      default: () => ({
        showDir: true,
        strokeColor: '#097a4b',  //线颜色
        strokeOpacity: 1,     //线透明度
        strokeWeight: 8,      //线宽
        lineCap: 'round',
        lineJoin: 'round'
      })
    },
    // 信息窗口配置
    infoWindowStyle: {
      type: Object,
      default: ()=> ({
        offset: [0, -36],
        isCustom: true,
        closeWhenClickMap: true
      })
    },
    // 已通过的路径样式
    passedPolylineStyle: {
      type: Object,
      default: () => ({
        showDir: true,
        strokeColor: '#FF0000',  //线颜色
        strokeOpacity: 1,     //线透明度
        strokeWeight: 8,      //线宽
        lineCap: 'round',
        lineJoin: 'round'
      })
    },
    // 标记的样式
    markerStyle: {
      type: Object,
      default: () => ({})
    },
    // 海量点标记的样式
    massMarksStyle: {
      type: Object,
      default: () => ({})
    },
    // 是否是海量点
    isMassMarks: {
      type: Boolean,
      default: false
    },
    // 开启移动：适合轨迹点较少的情况
    enableMoving: {
      type: Boolean,
      default: false
    },
    // 创建标记之前
    beforeCreateMarker: Function,
    // 创建信息窗口内容
    createInfoWindowContent: Function,
    // 四周边距，上、下、左、右（根据实际标记大小调整）
    fitViewAvoid: {
      type: Array,
      default: ()=> ([50, 50, 50, 50])
    }
  },
  beforeDestroy() {
    if (this.map) {
      this.map.destroy()
    }
  },
  mounted() {
    this.initMap()
  },
  methods: {

    /**
     * 添加标记
     * @param lnglat
     */
    addMarker(lnglat) {
      let markerAttrs = {
        position: lnglat,
        anchor: 'bottom-center',
        ...this.markerStyle
      }
      // 自定义content的情况需要
      let marker = new AMap.Marker(
        typeof this.beforeCreateMarker == 'function' ?
          this.beforeCreateMarker(markerAttrs) :
          markerAttrs
      )
      this.map.add(marker);
      if (this.enableMoving) {
        this.marker = marker
      }else {
        this.marker.push(marker)
      }
    },

    /**
     * 初始化地图
     * @returns {Promise<void>}
     */
    async initMap() {
      try {
        let AMap = await mapUtils.load({
          plugins: [
            'AMap.MoveAnimation',
            'AMap.MassMarks'
          ]
        })
        let opts = { resizeEnable: true }
        this.map = new AMap.Map(document.getElementById(this.mapId), opts);
        this.infoWindow = new AMap.InfoWindow(this.infoWindowStyle);
        this.startMove()
      } catch (e) {
        console.error('地图加载失败', e)
      }
    },

    startMove() {
      if (!this.map) {
        return
      }
      // 清空所有标记
      this.map.clearMap();

      // 如果开启移动，则标记的为一个
      this.marker = this.enableMoving ? null : [];

      let polylineArr = this.polylineArr;

      if (polylineArr.length) {
        // 1，添加标记
        // 如果开启移动，则只标记第一个点
        if (this.enableMoving) {
          this.addMarker(polylineArr[0])
        }else {
          // 如果不开启移动，则标记所有点
          if (this.isMassMarks) {
            polylineArr = this.polylineArr.map(i => i.lnglat);
            this.mass = new AMap.MassMarks(this.polylineArr, {
              cursor: 'pointer',
              zIndex: 1000,
              style: this.massMarksStyle
            });
            this.mass.setMap(this.map);
            // 注册点击事件
            this.mass.on('click', e => {
              if (typeof this.createInfoWindowContent == 'function') {
                this.infoWindow.setContent(this.createInfoWindowContent(e.data));
                this.infoWindow.open(this.map, e.data.lnglat);
              }
            })
          }else {
            for (let i = 0; i < polylineArr.length; i++) {
              this.addMarker(polylineArr[i])
            }
          }
        }

        // 2，绘制轨迹
        // 如果开启移动，则未移动的为全部点，无已移动
        if (this.enableMoving) {
          this.polyline = new AMap.Polyline({
            map: this.map,
            path: polylineArr,
            zIndex: 10,
            ...this.polylineStyle
          })
          this.passedPolyline = new AMap.Polyline({
            map: this.map,
            ...this.passedPolylineStyle
          })
        }else {
          // 如果不开启移动，则已移动的为全部点
          this.polyline = new AMap.Polyline({
            map: this.map,
            path: polylineArr,
            zIndex: 10,
            ...this.passedPolylineStyle
          })
        }

        // 3，自适应点位置
        this.map.setFitView(null, false, this.fitViewAvoid);

        // 4，只有开启移动才进行轨迹运动
        if (this.enableMoving) {
          // 监听移动
          this.marker.on('moving', e => {
            this.passedPolyline.setPath(e.passedPath)
          })
          this.marker.moveAlong(polylineArr, {
            // 每一段的时长
            duration: 200,
            // JSAPI2.0 是否延道路自动设置角度在 moveAlong 里设置
            autoRotation: false
          })
        }
      }
    }
  },
  watch: {
    polylineArr: {
      handler() {
        this.startMove()
      },
      deep: true
    }
  }
}

</script>

<style scoped lang='less'>
.local {
  &-map {
    height: 100%;
  }
}
</style>
