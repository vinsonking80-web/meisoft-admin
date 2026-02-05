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
                <span>计划进场时间：{{ record.askenterDate }}</span>
            </p>
            <p>
                <span>实际进场时间：{{ record.sceneTime }}</span>
            </p>
            <p>
                <span>实际发车时间：{{ record.facheTime }}</span>
            </p>
        </a-tooltip>
        <a-tooltip :title="getFilter(record, 'toProvinceName', 'toCityName', 'toAreaName')">
            <p style="margin: 20px 0;">
                <word class="icon" text="卸" bgColor="#2a82e4"></word>
                <OW :text="getFilter(record, 'toProvinceName', 'toCityName', 'toAreaName')" :size="15" />
            </p>
            <p>
                <span>计划到货时间：{{ record.askarriveDate }}</span>
            </p>
            <p>
                <span>实际到货时间：{{ record.arriveTime }}</span>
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