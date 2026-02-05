<!--
    支付信息
 -->
<template>
  <div>
    <p>
      <span>订单日期：{{ record.orderDate }}</span>
    </p>
    <p>
      <span>订单编号：{{ record.orderId }}</span>
    </p>
    <p>
      <span>客户单号：{{ record.waybillNo }}</span>
    </p>
    <p>
      <span>客户名称：{{ record.clientName }}</span>
    </p>
    <p>
      <span>货主名称：{{ record.corpName }}</span>
    </p>
    <p>
      <span>制单时间：{{ record.createPerson }}&nbsp;{{ record.createTime }}</span>
    </p>
    <p>
      <span>订单状态：{{ record.statusDescr }}</span>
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