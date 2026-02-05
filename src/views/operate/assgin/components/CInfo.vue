<!--
    支付信息
 -->
<template>
  <div>
    <p>
      <span>车牌：{{ record.carNo }}</span>
    </p>
    <p>
      <span>颜色：{{ record.colorName }}</span>
    </p>
    <p>
      <span>车型：{{ record.typeName }}</span>
    </p>
    <p>
      <span>车长：{{ record.lengthName }}</span>
    </p>
    <p>
      <span>司机：{{ record.driverName }}</span>
    </p>
    <p>
      <span>电话：{{ record.mobile }}</span>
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