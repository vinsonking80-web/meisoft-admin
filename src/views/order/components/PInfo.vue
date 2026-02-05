<!--
    支付信息
 -->
<template>
  <div>
    <p>
      <span>货物名称：{{ record.goodsName }}</span>
    </p>
    <p>
      <span>货物包装：{{ record.packageName }}</span>
    </p>
    <p>
      <span>货物重量：{{ record.weight }} (单位：吨)</span>
    </p>
    <p>
      <span>货物体积：{{ record.volume }} (单位：方)</span>
    </p>
    <p>
      <span>货物数量：{{ record.qty }}</span>
    </p>
    <p>
      <span>代收货款：¥{{ record.helpAmt }}</span>
    </p>
    <p>
      <span>结算方式：{{ record.payStyleName }}</span>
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