<template>
  <div class="page-header-index-wide">
    <a-card :bordered="false" :bodyStyle="{ padding: '16px 0', height: '100%' }" :style="{ height: '100%' }">
      <div class="account-settings-info-main" :class="device">
        <div class="account-settings-info-left">
          <a-menu
            :mode="device == 'mobile' ? 'horizontal' : 'inline'"
            :style="{ border: '0', width: device == 'mobile' ? '560px' : 'auto'}"
            :defaultSelectedKeys="defaultSelectedKeys"
            type="inner"
            @click="onClick"
          >
            <a-menu-item key="Base">
              基本设置
            </a-menu-item>
            <a-menu-item key="Custom">
              个性化设置
            </a-menu-item>
          </a-menu>
        </div>
        <div class="account-settings-info-right">
          <div class="account-settings-info-title">
            <span>{{ menuTitle }}</span>
          </div>
          <component :is="currentComponet"></component>
        </div>
      </div>
    </a-card>
  </div>
</template>

<script>
  import { mixinDevice } from '@/utils/mixin.js'
  // 动态切换组件
  import Base from '@/views/account/settings/BaseSetting'
  import Custom from '@/views/account/settings/Custom'

  export default {
    name: 'AccountSetingWrapper',
    components: {
      Base,
      Custom
    },
    mixins: [mixinDevice],
    data () {
      return {
        currentComponet: 'Base',
        // horizontal  inline
        mode: 'inline',
        defaultSelectedKeys: ['Base'],
        menuTitle: '基本设置'
      }
    },
    created () {

    },
    methods: {
      onClick(item, key, keyPath) {
        if (item.key === 'Base') {
          this.menuTitle = '基本设置'
        } else {
          this.menuTitle = '个性化设置'
        }
        this.currentComponet = item.key
      }
    },
    watch: {
      '$route.path' () {
        this.currentComponet = 'Base'
      }
    }
  }
</script>

<style lang="less" scoped>
  .account-settings-info-main {
    width: 100%;
    display: flex;
    height: 100%;
    overflow: auto;

    &.mobile {
      display: block;

      .account-settings-info-left {
        border-right: unset;
        border-bottom: 1px solid #e8e8e8;
        width: 100%;
        height: 50px;
        overflow-x: auto;
        overflow-y: scroll;
      }
      .account-settings-info-right {
        padding: 20px 40px;
      }
    }

    .account-settings-info-left {
      border-right: 1px solid #e8e8e8;
      width: 224px;
    }

    .account-settings-info-right {
      flex: 1 1;
      padding: 8px 40px;

      .account-settings-info-title {
        color: rgba(0,0,0,.85);
        font-size: 20px;
        font-weight: 500;
        line-height: 28px;
        margin-bottom: 12px;
      }
      .account-settings-info-view {
        padding-top: 12px;
      }
    }
  }

</style>
