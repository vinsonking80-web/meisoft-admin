<template>
  <div id="userLayout" :class="['user-layout-wrapper', device]">
    <div class="container">
      <div class="top" v-if="false">
        <div class="header" v-if="false">
          <a href="/">
            <img src="~@/assets/logo.png" class="logo" alt="logo">
            <!--<span class="title">预计快速开发平台</span>-->
          </a>
        </div>
        <div class="desc">
          <!--陈勇呕心沥血倾情奉献-->
        </div>
      </div>

      <route-view></route-view>

      <div class="footer">
        <div class="links">
         <!-- <a href="_self">帮助</a>
          <a href="_self">隐私</a>
          <a href="_self">条款</a>-->
        </div>
        <!--<div class="copyright">
          Copyright &copy; 2021 - {{ getCurrentYear() }} <a href="https://www.grgtest.com" target="_blank">广州广电计量检测股份有限公司</a>
          &nbsp;&nbsp;
          <img src="~@/assets/bagh.png">
          <a href="https://beian.miit.gov.cn" target="_blank">粤ICP备11014689号</a>
        </div>-->
        <div class="copyright">
          Copyright &copy; 2023 - {{ getCurrentYear() }} <a href="https://admin.youlubao.cn" target="_blank">广州市美软信息技术有限公司</a>
          &nbsp;&nbsp;
          <img src="~@/assets/bagh.png">
          <a href="https://beian.miit.gov.cn" target="_blank">桂ICP备20002676号-2</a>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import RouteView from './RouteView'
import { mixinDevice } from '@/utils/mixin'

export default {
  name: 'UserLayout',
  components: { RouteView },
  mixins: [mixinDevice],
  data () {
    return {}
  },
  mounted () {
    document.body.classList.add('userLayout')
  },
  methods: {
    getCurrentYear() {
      const year = new Date()
      return year.getFullYear()
    }
  },
  beforeDestroy () {
    document.body.classList.remove('userLayout')
  }
}
</script>

<style lang="less" scoped>
  #userLayout.user-layout-wrapper {
    height: 100%;

    &.mobile {
      .container {
        .main {
          max-width: 368px;
          width: 98%;
        }
      }
    }

    .container {
      width: 100%;
      min-height: 100%;
      background: #141414 url(~@/assets/login/page-bg.png) no-repeat;
      background-size: 100% 100%;
      // padding: 110px 0 144px;
      position: relative;
      display: flex;
      justify-content: center;
      align-items: center;
      a {
        text-decoration: none;
      }

      .top {
        text-align: center;

        .header {
          height: 44px;
          line-height: 44px;

          .badge {
            position: absolute;
            display: inline-block;
            line-height: 1;
            vertical-align: middle;
            margin-left: -12px;
            margin-top: -10px;
            opacity: 0.8;
          }

          .logo {
            /*height: 44px;*/
            vertical-align: top;
            /*margin-left: 60px;*/
            border-style: none;
          }

          .title {
            font-size: 32px;
            color: #FE0000;
            font-family: Avenir, 'Helvetica Neue', Arial, Helvetica, sans-serif;
            font-weight: 600;
            position: relative;
            top: 2px;
          }
        }
        .desc {
          font-size: 14px;
          color: rgba(0, 0, 0, 0.45);
          margin-top: 12px;
          margin-bottom: 40px;
        }
      }

      .main {
        width: 500px;
        min-width: 360px;
        // margin: 0 auto;
        padding: 40px 0;
        background: transparent url(~@/assets/login/form-bg.png) no-repeat;
        background-size: 100% 100%;
      }

      .footer {
        position: absolute;
        width: 100%;
        bottom: 0;
        padding: 0 16px;
        margin: 48px 0 24px;
        text-align: center;

        .links {
          margin-bottom: 8px;
          font-size: 14px;
          a {
            color: rgba(0, 0, 0, 0.45);
            transition: all 0.3s;
            &:not(:last-child) {
              margin-right: 40px;
            }
          }
        }
        .copyright {
          color: rgba(255, 255, 255, 255);
          font-size: 14px;
          a {
            color: rgba(255, 255, 255, 255);
          }
        }
      }
    }
  }
</style>
