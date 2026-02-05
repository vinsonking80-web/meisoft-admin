<template>
  <div>
    <a-card class="card" title="车辆档案信息" :bordered="false">
      <detail-list>
        <detail-item-list term="司机姓名">{{carInfo.driverName}}</detail-item-list>
        <detail-item-list term="车牌号码">{{carInfo.carNo}}</detail-item-list>
        <detail-item-list term="车牌类型">{{carInfo.carNoType ? carInfo.carNoType.descr: ''}}</detail-item-list>
        <detail-item-list term="车型">{{carInfo.carTypeName}}</detail-item-list>
        <detail-item-list term="车长">{{carInfo.carLengthName}}</detail-item-list>
        <detail-item-list term="载重">{{carInfo.weight}}</detail-item-list>
        <detail-item-list term="车辆品牌">{{carInfo.brandName}}</detail-item-list>
        <detail-item-list term="车辆识别代码">{{carInfo.identificationNo}}</detail-item-list>
        <detail-item-list term="发动机">{{carInfo.engineName}}</detail-item-list>
        <detail-item-list term="发动机号">{{carInfo.engineNo}}</detail-item-list>
        <detail-item-list term="拖挂轮轴">{{carInfo.axleName}}</detail-item-list>
        <detail-item-list term="车辆轴数">{{carInfo.axisName}}</detail-item-list>
      </detail-list>
    </a-card>

    <a-card class="card" title="审核原因" :bordered="false">
      {{carInfo.checkReason}}
    </a-card>

    <!-- fixed footer toolbar -->
    <footer-tool-bar :style="{ width: isSideMenu() && isDesktop() ? `calc(100% - ${sidebarOpened ? 256 : 80}px)` : '100%'}">
      <a-button style="margin-left: 8px" @click="handleGoBack">返回</a-button>
    </footer-tool-bar>

  </div>
</template>

<script>
import FooterToolBar from '@/components/FooterToolbar'
import { mixin, mixinDevice } from '@/utils/mixin'
import { getCarById } from '@/api/basic/carinfo'
import { DetailList } from '@/components'

export default {
  name: 'CarInfoDetail',
  mixins: [mixin, mixinDevice],
  components: {
    DetailList,
    DetailItemList: DetailList.Item,
    FooterToolBar
  },
  data () {
    return {
      loading: false,
      carInfo: {}
    }
  },
  mounted () {
    this.loadCarInfo()
  },
  methods: {
    handleGoBack () {
      this.$router.back()
    },
    loadCarInfo () {
      getCarById(this.$route.query.carId).then(res => {
        if (res.data) {
          this.carInfo = res.data
        }
      }).catch(err => {
        console.log('getCarById catch ', err)
      })
    }
  }
}
</script>
