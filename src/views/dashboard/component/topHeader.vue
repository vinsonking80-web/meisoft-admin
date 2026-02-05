<template>
    <div class="t_title">
        <div class="title">美软网络货运平台大数据中心</div>
    </div>
</template>
<script>

export default {
  data() {
    return {
      loading: false
    }
  },
  methods: {

  }
}
</script>
<style lang="less">
.t_title {
    background: url("~@/assets//images/title.png")no-repeat;
    background-size: 100% 100%;
    height: 80px;
    text-align: center;
    font-size: 2.5em;
    line-height: 80px;
    color: #fff;
    padding: 0 30px;
    min-width: 1366px;
    .title {
        background: url("~@/assets//images/title-back.png")no-repeat;
        font-weight: 700;
        -webkit-background-clip: text;
        color: transparent;
        letter-spacing: 3px;
    }
}
</style>