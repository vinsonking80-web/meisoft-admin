<!--
    支付信息
 -->
<template>
  <div>
    <p>
      <span>联系人：{{ record.rexman }}</span>
    </p>
    <p>
      <span>联系电话：{{ record.mobile }}</span>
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