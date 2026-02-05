<!--
    支付信息
 -->
<template>
  <div>
    <p>
      <span>合同金额：{{ record.contractAmt }}</span>
    </p>
    <p>
      <span>附加运费：{{ record.attachAmt }}</span>
    </p>
    <p>
      <span>现付金额：{{ record.cashAmt }} </span>
    </p>
    <p>
      <span>油卡充值：{{ record.oilAmt }} </span>
    </p>
    <p>
      <span>到付金额：{{ record.arriveAmt }}</span>
    </p>
    <p>
      <span>回付金额：{{ record.comeAmt }}</span>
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