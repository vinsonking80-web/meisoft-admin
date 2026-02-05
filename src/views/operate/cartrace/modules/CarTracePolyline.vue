<template>
  <div class='local'>
    <div :id='mapId' class='local-map'></div>
    <div class='map-control' v-if='polylineArr.length'>
      <!--进度条-->
      <span class='play-slider'><a-slider :value='sliderVal' :tooltipVisible='false'
                                          :disabled='playStayus === 1'></a-slider></span>
      <div class='play-btn-wrap'>
        <!--开始-->
        <a-button
          title='开始'
          v-if='playStayus === 0'
          icon='play-circle'
          class='play-btn'
          @click="navgControl('start')"
          type='dashed'
        />
        <!--暂停-->
        <a-button
          title='暂停'
          v-else-if='playStayus === 1'
          icon='pause'
          class='play-btn'
          @click="navgControl('pause')"
          type='dashed'
        />
        <!--继续-->
        <a-button
          title='继续'
          v-else-if='playStayus === 2'
          icon='play-circle'
          class='play-btn'
          @click="navgControl('resume')"
          type='dashed'
        />
        <!--停止-->
        <a-button
          title='停止'
          :disabled='playStayus === 0'
          icon='reload'
          class='play-btn'
          @click="navgControl('stop')"
          type='dashed'
        />
      </div>
      <div class='play-speed'>
        <a-select title='倍速' v-model='times' :options='timesOpts' style='width: 60px;' @change='changeSpeed' />
      </div>
    </div>
  </div>
</template>

<script>

import utils from '@/utils'
import mapUtils from '@/plugins/amap/utils'
import MapMarker from '@/assets/images/map-car-marker.png'

export default {
  name: 'CarTracePolyline',
  data() {
    return {
      mapId: `map-${utils._uuid()}`,
      map: null,
      mass: null,
      infoWindow: null,
      fitViewAvoid: [50, 150, 50, 50],
      actualList: [],
      emptyLineStyle: {
        lineWidth: 0,
        fillStyle: null,
        strokeStyle: null,
        borderStyle: null
      },

      // 控制相关
      sliderVal: 0, // 进度条
      times: 1, // 倍速
      timesOpts: [
        { label: 'x1', value: 1 },
        { label: 'x5', value: 5 },
        { label: 'x10', value: 10 },
        { label: 'x20', value: 20 },
        { label: 'x50', value: 50 }
      ],
      navgtrSpeed: 200, // 速度
      navgtr: null, // 巡航器
      pathSimplifierIns: null,
      isCursorAtPathEnd: false,
      playStayus: 0 // 0：结束 1：播放中（暂停） 2：暂停中（继续播放）
    }
  },
  props: {
    polylineArr: {
      type: Array,
      default: () => ([])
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
     * 初始化地图
     * @returns {Promise<void>}
     */
    async initMap() {
      try {
        let AMap = await mapUtils.load({
          plugins: [
            'AMap.MoveAnimation',
            'AMap.MassMarks'
          ],
          AMapUI: { // 是否加载 AMapUI，缺省不加载
            version: '1.1', // AMapUI 缺省 1.1
            plugins: [
              'misc/PathSimplifier'
            ] // 需要加载的 AMapUI ui插件
          }
        })
        // 注册地图
        this.map = new AMap.Map(document.getElementById(this.mapId), { resizeEnable: true })
        // 注册信息窗口
        this.infoWindow = new AMap.InfoWindow({
          offset: [0, -30],
          isCustom: true,
          closeWhenClickMap: true,
          zIndex: 2000,
          autoMove: false
        })
        // 创建地图元素
        this.createMapElement();
      } catch (e) {
        console.error('地图加载失败', e)
      }
    },

    // 创建信息窗口
    createInfoWindowContent(data) {
      return `
        <div class='user-polyline-window'>
          <div class='user-polyline-window_content'>
            <div>车牌号码：${data.vclN}</div>
            <div>定位时间：${data.gtm}</div>
          </div>
        </div>
      `
    },

    // 创建地图元素
    createMapElement() {
      if (!this.map) {
        return
      }

      // 清空所有标记
      this.map.clearMap();
      // 初始化播放器状态
      this.initPlayBox();


      if (this.pathSimplifierIns) {
        //通过该方法清空上次传入的轨迹
        this.pathSimplifierIns.setData([])
        this.pathSimplifierIns.destroy()
      }

      let polylineArr = this.polylineArr
      if (polylineArr.length) {

        this.actualList = this.polylineArr.map(i => i.lnglat)

        // 1, 创建一个巡航轨迹路线
        this.pathSimplifierIns = new AMapUI.PathSimplifier({
          zIndex: 100,
          map: this.map, //所属的地图实例
          //巡航路线轨迹列表
          getPath: (pathData, pathIndex) => {
            return pathData.path
          },
          getHoverTitle: function(pathData, pathIndex, pointIndex) {
            return null;
          },
          //绘制路线节点
          renderOptions: {
            renderAllPointsIfNumberBelow: 100, //绘制路线节点，如不需要可设置为-1
            //轨迹线的样式
            pathLineStyle: {
              strokeStyle: '#FF0000',
              lineWidth: 6,
              dirArrowStyle: true
            },
            dirArrowStyle: {
              stepSpace: polylineArr.length / 100
            },
            pathLineSelectedStyle: this.emptyLineStyle,
            pathLineHoverStyle: this.emptyLineStyle,
            keyPointStyle: {
              radius:  4,
              fillStyle: '#139D57',
              strokeStyle: '#FFFFFF',
              lineWidth: 2
            },
            keyPointHoverStyle: this.emptyLineStyle,
            keyPointOnSelectedPathLineStyle: this.emptyLineStyle
          },
          autoSetFitView: false,
          clickToSelectPath: false // 禁止点击路径
        })

        // 设置数据
        this.pathSimplifierIns.setData([{
          name: '轨迹',
          path: this.actualList
        }])

        // 轨迹点点击
        this.pathSimplifierIns.on('pointClick', (e, info) => {
          // 不播放才允许弹出来
          if (this.playStayus !== 1) {
            this.openInfoWindow(info.pointIndex);
          }
        })

        // 创建一个巡航器
        this.navgtr = this.pathSimplifierIns.createPathNavigator(0, {
          loop: false, //循环播放
          speed: this.navgtrSpeed, //巡航速度，单位千米/小时
          pathNavigatorStyle: {
            width: 50,
            height: 70,
            autoRotate: true, // 关闭角度旋转
            //使用图片
            content: AMapUI.PathSimplifier.Render.Canvas.getImageContent(MapMarker, () => {
              this.pathSimplifierIns.renderLater();
            }),
            strokeStyle: null,
            fillStyle: null,
            //经过路径的样式
            pathLinePassedStyle: {
              strokeStyle: '#1ce27d',
              lineWidth: 6,
              dirArrowStyle: true
            },
            dirArrowStyle: {
              stepSpace: polylineArr.length / 100
            }
          }
        })

        // 监听开始
        this.navgtr.on('start resume', () => {

        })

        // 监听停止
        this.navgtr.on('stop pause', () => {

        })

        // 监听移动
        this.navgtr.on('move', (data, position) => {

          let idx = position.dataItem.pointIndex //走到了第几个点
          let tail = position.tail //至下一个节点的比例位置
          let totalIdx = idx + tail
          let len = position.dataItem.pathData.path.length-1

          // 调整地图位置
          let curPosition = this.navgtr.getPosition();
          this.openInfoWindow(idx, curPosition);

          // 进度条实时展示tail
          this.sliderVal = (totalIdx / len) * 100;

          // 如果到头了，回到初始状态
          if (this.navgtr.isCursorAtPathEnd()) {
            this.initPlayBox()
          }
        })

        // 3，调整位置
        this.autoFitView()
      }
    },

    // 改变倍速
    changeSpeed() {
      this.navgtr && this.navgtr.setSpeed(this.navgtrSpeed * this.times)
    },

    // 自动调整位置
    autoFitView() {
      if (this.pathSimplifierIns && this.pathSimplifierIns._data.bounds) {
        // autoSetFitView无法设置边距，这里pathSimplifier基于自己实现
        let nodeBounds = this.pathSimplifierIns._data.bounds
        let mapBounds = new AMap.Bounds(
          this.pathSimplifierIns._pixelToLngLat(nodeBounds.x, nodeBounds.y + nodeBounds.height),
          this.pathSimplifierIns._pixelToLngLat(nodeBounds.x + nodeBounds.width, nodeBounds.y)
        )
        this.map.setBounds(mapBounds, null, this.fitViewAvoid)
      }
    },

    // 控制播放按钮
    navgControl(type) {
      // 没有点不允许控制
      if (!this.navgtr || !type || this.actualList.length <= 1) {
        return
      }
      if (type === 'start' || type === 'resume') {
        this.playStayus = 1;
        if (type === 'start') {
          this.changeSpeed();
          this.autoFitView();
        }
      } else if (type === 'pause') {
        this.playStayus = 2
      } else if (type === 'stop') {
        this.initPlayBox()
      }
      this.navgtr[type]()
    },

    // 初始化播放器状态
    initPlayBox() {
      this.playStayus = 0
      this.isCursorAtPathEnd = true
      this.sliderVal = 0
      this.times = 1
    },

    // 显示信息窗口
    openInfoWindow (idx, lnglat) {
      if (this.polylineArr[idx]) {
        this.infoWindow.setContent(this.createInfoWindowContent(this.polylineArr[idx]))
        this.infoWindow.open(this.map, lnglat || this.polylineArr[idx].lnglat)
      }
    }
  },
  watch: {
    polylineArr: {
      handler() {
        this.createMapElement()
      },
      deep: true
    }
  }
}

</script>

<style scoped lang='less'>

@import "../../../../assets/css/_mixins";

.local {
  &-map {
    height: 100%;
  }
}

.map-control {
  padding: 8px 16px;
  width: 300px;
  border-radius: 4px;
  background: #FFFFFF;
  position: absolute;
  left: 50%;
  bottom: 50px;
  transform: translate(-50%);
  box-shadow: 0px 2px 10px rgba(0, 0, 0, 0.05);
  .hor-start-center;

  .play-btn-wrap {
    margin-left: 10px;
    margin-top: 4px;
    flex: 0 0 auto;
    .hor-center-center;
  }

  .play-btn {
    font-size: 20px;
    color: #097a4b;
    .hor-center-center;

    & + .play-btn {
      margin-left: 6px;
    }
  }

  .play-speed {
    margin-left: 10px;
    margin-top: 4px;
    flex: 0 0 auto;
  }

  .play-slider {
    flex: 1 auto;
  }
}

</style>
