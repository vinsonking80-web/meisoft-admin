<!-- 
     线路信息
 -->
<template>
    <div class="Linfo">
        <a-tooltip :title="getFilter(record, 'fromProvinceName', 'fromCityName', 'fromAreaName')">
            <p style="display: inline-flex;">
                <word class="icon" text="装"></word>
                <OW :text="getFilter(record, 'fromProvinceName', 'fromCityName', 'fromAreaName')" :size="15" />
            </p>
            <p>
                <span>&nbsp;&nbsp;&nbsp;&nbsp;联系人：{{ record.fromRexman }} {{ record.fromMobile }}</span>
            </p>
            <p>
                <span>装货地址：{{ record.fromAddress }}</span>
            </p>
            <p>
                <span>装车时间：{{ record.loadDate }}</span>
            </p>
        </a-tooltip>
        <a-tooltip :title="getFilter(record, 'toProvinceName', 'toCityName', 'toAreaName')">
            <p style="margin: 20px 0;">
                <word class="icon" text="卸" bgColor="#2a82e4"></word>
                <OW :text="getFilter(record, 'toProvinceName', 'toCityName', 'toAreaName')" :size="15" />
            </p>
            <p>
                <span>&nbsp;&nbsp;&nbsp;&nbsp;联系人：{{ record.toRexman }} {{ record.toMobile }}</span>
            </p>
            <p>
                <span>卸货地址：{{ record.toAddress }}</span>
            </p>
            <p>
                <span>卸车时间：{{ record.unloadDate }}</span>
            </p>
        </a-tooltip>
    </div>
</template>
 
<script>
/**
 * 组件
 */
import word from '@/views/order/components/word'
import OW from '@/views/order/components/overWord'

export default {
  props: {
    record: {
      type: [Array, Object],
      default: () => { }
    },
    type: {
      type: String,
      default: ''
    }
  },
  components: {
    word,
    OW
  },
  data () {
    return {

    }
  },
  methods: {
    getFilter (record, ...left) {
      let tempVal = ''
      left.forEach(e => {
        tempVal = tempVal + record[e]
      })
      return tempVal
    }
  }
}
</script>
 
<style scoped lang="scss">
.Linfo {
    p {
        margin-bottom: 4px;
    }

    .icon {
        margin-right: 10px;
    }
}
</style>