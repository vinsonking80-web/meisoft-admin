<template>
    <a-modal
      title="位置选择"
      style="top: 50px;"
      :width="1024"
      v-model="visible"
      @ok="handleOk">
      <div class="amap-wrapper">
        <el-amap-search-box class="search-box" :search-option="searchOption" :on-search-result="onSearchResult" style="position: absolute"/>
        <el-amap class="amap-box" :amapManager="amapManager" :vid="'amap-vue'" :plugin="plugin" :center="localCenter" :zoom="zoom" :events="events">
          <el-amap-marker :icon="icons.markerIcon" v-for="(marker, index) in markers" :key="index" :position="marker" ></el-amap-marker>
        </el-amap>
      </div>
    </a-modal>
</template>

<script>

  import VueAMap from 'vue-amap'
  import { $initAMap, icons } from '@/utils/amap'
  $initAMap()
  let amapManager = new VueAMap.AMapManager();

export default {
  name: 'AmapSelect',
  props: {
    center: Array
  },
  data () {
    const that = this
    return {
      icons,
      visible: false,
      searchOption: {
        citylimit: false
      },
      amapManager,
      zoom: 16,
      localCenter: [113.400114, 23.129405],
      markers: [],
      events: {
        init: (o) => {
          o.getCity(result => {

          })
        },
        click: (e) => {
          that.markers = []
          that.markers.push([e.lnglat.lng, e.lnglat.lat])
        }
      },
      plugin: ['ToolBar',{
        pName: 'Geolocation',
        events: {
          init(o) {
            if (Array.isArray(that.center) && that.center.length === 2) {
              return;
            }
            // o 是高德地图定位插件实例
            o.getCurrentPosition();
            o.on('complete', result => {
              if (result && result.position) {
                that.localCenter = [result.position.lng, result.position.lat]
                that.$nextTick()
              }
            })
            o.on('error', result => {
              console.warn('自动定位失败：'+ result.message);
              o.getCityInfo((status,result) => {
                if (status === 'complete' && result.adcode) {
                  let map = amapManager.getMap();
                  map && map.setCity(result.adcode);
                }else {
                  console.warn('Ip定位失败：'+ result.message);
                }
              })
            })
          }
        }
      }]
    }
  },
  methods: {
    onSearchResult(pois, arg2, arg3) {
      console.log(pois, arg2, arg3)
      let latSum = 0
      let lngSum = 0
      if (pois.length > 0) {
        pois.forEach(poi => {
          let {lng, lat} = poi
          lngSum += lng
          latSum += lat
        })
        let localCenter = {
          lng: lngSum / pois.length,
          lat: latSum / pois.length
        }
        this.localCenter = [localCenter.lng, localCenter.lat]
      }
    },
    handleOk () {
      if (this.markers.length !== 0) {
        this.close()
        this.$emit('change', this.markers)
      }
    },
    open () {
      this.visible = true
    },
    close () {
      this.visible = false
    }
  },
  watch: {
    center(center) {
      if (Array.isArray(center) && center.length === 2) {
        this.markers = [center];
        this.localCenter = center;
        this.$nextTick();
      }
    }
  }
}
</script>

<style>
  .amap-wrapper {
    height: 550px;
  }
  .search-box {
    top: 100px;
    left: 120px;
  }
  .amap-icon img{
    width: 19px;
    height: 33px;
  }
</style>