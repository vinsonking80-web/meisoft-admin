<template>
  <div>
    <a-card :bordered="false">
      <a-row :gutter="16">
        <a-col :span="4" v-if="showCarTree">
          <div style="overflow: scroll;height: 760px;">
            <a-tree
              v-if="treeData.length"
              showLine
              checkable
              :treeData="treeData"
              :defaultCheckedKeys="defaultCheckedKeys"
              @check='carTreeCheck'
            />
          </div>
        </a-col>
        <a-col :span="showCarTree ? 20 : 24">
          <div class='home'>
            <div class='home-map' :id='mapId' />
          </div>
        </a-col>
      </a-row>
    </a-card>
  </div>
</template>

<script>

import utils from '@/utils'
import mapUtils from '@/plugins/amap/utils'
import { listTransTimeManage } from '@/api/operate/sinoiov'
import { listCarTree } from '@/api/basic/carinfo'

export default {
  name: 'CarMap',
  data() {
    return {
      mapId: `map-${utils._uuid()}`,
      map: null,
      inited: false,
      infoWindow: null,
      // 延时器
      fetchTimer: null,
      // 轮询时间：每隔多久轮询一次
      loopTimer: 60 * 1000,
      data1: 0,
      data2: 0,
      data3: 0,
      data4: 0,
      markersData: [],
      visible: false,
      treeData: [],
      checkedKeys: [],
      defaultCheckedKeys: [],
      showCarTree: true
    }
  },
  beforeDestroy() {
    // 销毁地图
    if (this.map) {
      this.map.destroy()
    }
    // 销毁清除信息框方法
    window.clearInfoWindow = null;
    // 停止轮询
    this.stopLoop();
  },
  mounted() {
    // 注册清除信息框方法
    window.clearInfoWindow = ()=> {
      this.map && this.map.clearInfoWindow();
    };
    this.initMap().then(res => {
      const carNo = this.$route.query.carNo
      if (carNo) {
        this.showCarTree = false
        this.checkedKeys[0] = carNo
        this.startLoop()
      } else {
        this.initCar().then(res => {
          this.treeData = res.data
          if (this.treeData && this.treeData.length > 0) {
            this.defaultCheckedKeys[0] = this.treeData[0].key
            this.checkedKeys[0] = this.treeData[0].key + '_' + this.treeData[0].carNoType
            this.startLoop()
          }
        })
      }
    })
  },
  methods: {
    // 获取当前地图数据
    async initCar() {
      return new Promise((resolve, reject) => {
        listCarTree().then(res => {
          resolve(res)
        }).catch(err => {
          console.log('initCar catch ', err)
          reject();
        })
      })
    },
    carTreeCheck (checkedKeys, info) {
       if (checkedKeys.length > 0) {
         const tempCheckedKeys = []
         info.checkedNodes.forEach((val, index) => {
           tempCheckedKeys.push(val.key + '_' + val.data.props.carNoType)
         })
         this.checkedKeys = tempCheckedKeys
         this.startLoop()
       }
    },
    // 开始轮询获取
    startLoop() {
      if (this.fetchTimer) {
        clearTimeout(this.fetchTimer)
      }
      this.getCurrentMapData().then(res => {
        this.markersData = res.markersData
      }).finally(() => {
        this.fetchTimer = setTimeout(this.startLoop, this.loopTimer)
      })
    },

    // 停止轮询获取
    stopLoop() {
      if (this.fetchTimer) {
        clearTimeout(this.fetchTimer)
      }
    },

    random(base) {
      return base + Math.random() * 0.01
    },

    // 获取当前地图数据
    async getCurrentMapData() {
      return new Promise((resolve, reject) => {
        listTransTimeManage({ vnos: this.checkedKeys.join(',') }).then(res => {
          resolve({
            data1: 0,
            data2: 0,
            data3: 0,
            data4: 0,
            markersData: (res.data || [])
          })
        }).catch(e => {
          console.error('getCurrentMapData', e)
          reject();
        })
      })
    },

    /**
     * 初始化地图
     * @returns {Promise<void>}
     */
    async initMap() {
      this.loading = true
      try {
        let AMap = await mapUtils.load({
          plugins: [
            'AMap.ToolBar'
          ]
        })
        let opts = { resizeEnable: true }
        this.map = new AMap.Map(document.getElementById(this.mapId), opts);
        this.infoWindow = new AMap.InfoWindow({offset: new AMap.Pixel(0, -80), isCustom: true, closeWhenClickMap: true});
        // 添加简易缩放控件
        this.map.addControl(new AMap.ToolBar({
          position: 'LB',
          offset: [10, 20]
        }))
      } catch (e) {
        console.error('地图加载失败', e)
      } finally {
        this.loading = false
      }
    },

    // 创建用户标记内容
    createUserMarkerContent (data) {
      return `
      <div class="user-marker">
        <img class="avatar" src="${this.$filters.defaultCar(data.carImage)}">
      </div>
    `
    },

    // 创建用户信息内容
    createUserInfoWindowContent (data) {
      return `
      <div class="user-info-window">
        <div class="user-info-window_content">
          <div>车牌号码：${data.vno}</div>
          <div>当前位置：${data.adr}</div>
        </div>
        <span class="user-info-window_close" onclick="clearInfoWindow()">×</span>
      </div>
    `
    },

    /**
     * 添加标记
     */
    addMarker(data) {
      let marker = new AMap.Marker({
        map: this.map,
        position: new AMap.LngLat(data.lon, data.lat), // 经纬度
        anchor: 'bottom-center', // 标记位置
        content: this.createUserMarkerContent(data),
        title: data.vno,
        topWhenClick: true,
        originData: data
      })
      marker.on('click', e => {
        let originData = e.target._originOpts.originData;
        this.infoWindow.setContent(this.createUserInfoWindowContent(originData));
        this.infoWindow.open(this.map, e.target.getPosition());
      })
    },

    /**
     * 清除所有点标记
     */
    clearAllMarker() {
      if (!this.map) {
        return
      }
      this.map.clearMap()
    }
  },
  watch: {
    markersData: {
      handler() {
        // 清空所有标记
        this.clearAllMarker()
        // 生成标记
        for (let i = 0; i < this.markersData.length; i++) {
          const markersDatum = this.markersData[i]
          this.addMarker(markersDatum)
        }

        if (!this.inited) {
          this.inited = true;
          this.map.setFitView(null, false, [50, 100, 50, 50]);
        }
      },
      deep: true
    }
  }
}
</script>
<style scoped lang='less'>

  .color-success {
    color: #097A4B;
  }

  .color-error {
    color: #FF1010;
  }

  .home {
    &-top {
      height: 56px;
      line-height: 56px;
      background: #FFFFFF;
      box-shadow: 0px 2px 10px rgba(0, 0, 0, 0.05);
      margin-bottom: 20px;
      padding: 0 32px;
      text-align: right;

      &_info {
        &-item {
          display: inline-block;
          margin-right: 72px;
          font-weight: bold;
          color: #333333;
        }
      }
    }

    &-map {
      height: calc(100vh - 192px);
      box-shadow: 0px 2px 10px rgba(0, 0, 0, 0.05);
    }
  }
</style>