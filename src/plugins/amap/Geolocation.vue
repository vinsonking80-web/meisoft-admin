<template>
	<div :class="['local', { 'show-address': showAddress }]" :style='{background}'>
		<div class="local-address" v-if='showAddress'>
			<div class="text-overflow" :title="formattedAddress">
				<span class="font-blod">位置</span>：{{formattedAddress}}
			</div>
		</div>
		<div
			:id="mapId"
			class="local-map">
		</div>
	</div>
</template>

<script>

import utils from '@/utils';
import mapUtils from './utils';

export default {
  name: 'Geolocation',
  model: {
    prop: 'center',
    event: 'change'
  },
  data () {
    return {
      loading: true,
      mapId: `map-${utils._uuid()}`,
      amap: null,
      map: null,
      marker: null,
      formattedAddress: ''
    };
  },
  props: {
    center: {
      type: Array,
      default: () => []
    },
    readOnly: {
      type: Boolean,
      default: false
    },
    address: String,
    background: {
      type: String,
      default: '#ffffff'
    },
    // 标记的样式
    markerStyle: {
      type: Object,
      default: () => ({
        content: '<img src="//a.amap.com/jsapi_demos/static/demo-center/icons/poi-marker-red.png" style="width:25px;height:35px"/>'
      })
    },
    // 显示地址
    showAddress: {
      type: Boolean,
      default: true
    }
  },
  computed: {
    hasDefaultCenter () {
      return this.center[0] && this.center[1];
    }
  },
  beforeDestroy () {
    if (this.map) {
      this.map.destroy();
    }
  },
  mounted () {
    this.initMap();
  },
  methods: {

    /**
     * 查询地理位置
     */
    regeoCode (lnglat) {
      let geocoder = new AMap.Geocoder();
      geocoder.getAddress(lnglat, (status, result) => {
        if (status === 'complete' && result.regeocode) {
          this.formattedAddress = result.regeocode.formattedAddress;
        } else {
          this.changeCenter([]);
          this.formattedAddress = '';
          this.$message.error('查询地理地址失败')
          console.error('查询地理地址失败', result);
        }
      });
    },

    /**
     * 添加标记
     * @param lnglat
     */
    addMarker (lnglat) {
      let marker = new AMap.Marker({
        position: lnglat,
        anchor: 'bottom-center',
        ...this.markerStyle
      });
      marker.setMap(this.map);
      this.marker = marker;
      // 获取地理位置
      this.regeoCode(lnglat);
      // 调整位置标记点
      this.map.setZoomAndCenter(16, lnglat);

    },

    /**
     * 移除标记
     */
    removeMarker () {
      if (this.marker) {
        this.marker.setMap(null);
        this.marker = null;
      }
      // 清空地理位置
      this.formattedAddress = '';
    },

    /**
     * 初始化地图
     * @returns {Promise<void>}
     */
    async initMap () {
      this.loading = true;
      try {
        let AMap = await mapUtils.load({
          plugins: [
            'AMap.Geolocation',
            'AMap.ToolBar',
            'AMap.Geocoder'
          ]
        });
        let opts = { resizeEnable: true };

        if (this.readOnly && this.hasDefaultCenter) {
          opts.center = this.center;
        }
        this.map = new AMap.Map(document.getElementById(this.mapId), opts);
        // 添加简易缩放控件
        this.map.addControl(new AMap.ToolBar({
          position: 'LB',
          offset: [10, 20]
        }));
        // 如果不是只读的，则自动定位
        if (!this.readOnly) {
          this.positioning();
        } else if (this.hasDefaultCenter) {
          // 不是只读并且有默认点，则设置位置
          this.addMarker(this.center);
        }
      } catch (e) {
        console.error('地图加载失败', e);
      } finally {
        this.loading = false;
      }
    },
    positioning () {
      let geolocation = new AMap.Geolocation({
        showButton: true, // 是否显示定位按钮
        buttonPosition: 'LB', // 定位按钮的位置
        /* LT LB RT RB */
        buttonOffset: [10, 20], // 定位按钮距离对应角落的距离
        showMarker: false, // 是否显示定位点
        needAddress: true
      });
      this.map.addControl(geolocation);
      geolocation.getCurrentPosition();
      geolocation.on('complete', result => {
        // 先移除标记
        this.removeMarker();
        let { lng: longitude, lat: latitude } = result.position;
        let lnglat = [longitude, latitude];
        // 添加定位标记
        this.addMarker(lnglat);
        this.changeCenter(lnglat);
      });
      geolocation.on('error', result => {
        // 移除标记
        this.removeMarker();
        // 清空位置信息
        this.changeCenter([]);
        this.$message.error.fail(result.message || '获取位置失败');
      });
    },

    /**
     * 改变中心
     * @param lnglat
     */
    changeCenter (lnglat) {
      if (utils.hasProp(this, 'center')) {
        this.$emit('change', lnglat);
      }
    }
  },
  watch: {
    formattedAddress () {
      this.$emit('update:address', this.formattedAddress);
    }
  }
};

</script>

<style scoped lang="scss">

.text-overflow {
  text-overflow: ellipsis;
  overflow: hidden;
  white-space: nowrap;
}

.local {
  &-address {
    height: 40px;
    padding: 10px 15px;
    line-height: 20px;
    overflow: hidden;
    font-size: 12px;
  }
  &-map {
    height: 100%;
  }
  &.show-address {
    .local-map {
      height: calc(100% - 40px);
    }
  }
}
.loading {
  position: absolute;
  left: 50%;
  top: 50%;
  transform: translate(-50%, -50%);
  z-index: 10;
}
</style>
