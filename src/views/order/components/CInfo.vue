<!--
    支付信息
 -->
<template>
  <div>
    <p>
      <span>提货地址：{{ record.fromAddress }}</span>
    </p>
    <p>
    <span>提货联系人：{{ record.fromRexman }}</span>
  </p>
    <p>
      <span>提货联系人电话：{{ record.fromMobile }}</span>
    </p>
    <p>
      <span>要求装车时间：{{ record.askloadDate }}</span>
    </p>
    <p>
      <span>卸货地址：{{ record.toAddress }}</span>
    </p>
    <p>
      <span>卸货联系人：{{ record.toRexman }}</span>
    </p>
    <p>
      <span>卸货联系人电话：{{ record.toMobile }}</span>
    </p>
    <p>
      <span>要求卸车时间：{{ record.askunloadDate }}</span>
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
  }
}
</script>

<style scoped lang="scss">
span {
  margin-right: 10px;
}
</style>