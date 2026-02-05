<!--
    支付信息
 -->
<template>
  <div>
    <p>
      <span>重货价格：¥{{ record.heavyPrice }}元</span>
      <span>泡货价格：¥{{ record.bulkyPrice }}元</span>
    </p>
    <p>
      <span>提货费：¥{{ record.pickAmt }}元</span>
      <span style="color:#ff5733;display: inline-block;">免费门槛：¥{{ record.pickWeight }}元/吨起</span>
      <span style="color:#ff5733;display: inline-block;">¥{{ record.pickVolume }}元/方起</span>
    </p>
    <p>
      <span>派送费：¥{{ record.deliveryAmt }}元</span>
      <span style="color:#ff5733;display: inline-block;">免费门槛：¥{{ record.deliveryWeight }}元/吨起</span>
      <span style="color:#ff5733;display: inline-block;">¥{{ record.deliveryVolume }}元/方起</span>
    </p>
  </div>
</template>

<script>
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
  data () {
    return {

    }
  },
  methods: {
    //支付方式 1：预付+到付+回单 2：预付+到付 3：预付+回单 4：到付+回单 5：全额到付 6：全额回单 7：其他
    filterPayMethodName (name) {
      const obj = {
        '1': "预付+到付+回单",
        '2': '预付+到付',
        '3': '预付+回单',
        '4': '到付+回单',
        '5': '全额到付',
        '6': '全额回单',
        '7': '其他'
      }
      return obj[String(name)]
    }
  }
}
</script>

<style scoped lang="scss">
span {
  margin-right: 10px;
}
</style>