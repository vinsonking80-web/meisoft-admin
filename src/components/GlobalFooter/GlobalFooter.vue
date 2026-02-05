<template>
  <div class="footer">
    <!--<div class="copyright">
      Copyright
      <a-icon type="copyright" /> 2021 - {{ getCurrentYear() }} <a href="https://www.grgtest.com" target="_blank">广州广电计量检测股份有限公司</a>
    </div>-->
    <div class="copyright">
      Copyright
      <a-icon type="copyright" /> 2021 - {{ getCurrentYear() }} <a href="https://admin.youlubao.cn" target="_blank">广州市美软信息技术有限公司</a>
    </div>
  </div>
</template>

<script>
export default {
  name: 'GlobalFooter',
  data () {
    return {}
  },
  methods: {
    getCurrentYear() {
      const year = new Date()
      return year.getFullYear()
    }
  },
}
</script>

<style lang="less" scoped>
.footer {
  padding: 0 16px;
  margin: 48px 0 24px;
  text-align: center;

  .links {
    margin-bottom: 8px;

    a {
      color: rgba(0, 0, 0, 0.45);

      &:hover {
        color: rgba(0, 0, 0, 0.65);
      }

      &:not(:last-child) {
        margin-right: 40px;
      }
    }
  }
  .copyright {
    color: rgba(0, 0, 0, 0.45);
    font-size: 14px;
  }
}
</style>
