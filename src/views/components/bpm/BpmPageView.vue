<template>
  <div style="margin: -5px -0px 0;">
    <a-page-header
      style="border: 1px solid rgb(235, 237, 240)"
      :ghost="false"
      :title="currentTaskInstance && currentTaskInstance.processInstanceTitle"
    >
      <div class="content" v-if="currentTaskInstance">
        <div class="main">
          <a-descriptions size="small" :column="3">
            <a-descriptions-item label="流程号">
              {{ currentTaskInstance.processInstanceId }}
            </a-descriptions-item>
            <a-descriptions-item label="当前处理环节" v-if="currentTaskInstance.currentHandlerTask">
              {{ currentTaskInstance.currentHandlerTask }}
            </a-descriptions-item>
            <a-descriptions-item label="当前处理人" v-if="currentTaskInstance.currentHandlerAssignee">
              {{ currentTaskInstance.currentHandlerAssignee }}
            </a-descriptions-item>
          </a-descriptions>
        </div>
      </div>
      <template slot="footer">
        <a-tabs v-model="viewName" size="small">
          <a-tab-pane
            v-for="tab in tabList"
            :key="tab.key"
            :tab="tab.name"
          />
        </a-tabs>
      </template>
    </a-page-header>
    <a-tabs v-model="viewName" size="small" class="artical">
      <a-tab-pane
        v-for="tab in tabList"
        :key="tab.key"
        :tab="tab.name"
      >
        <slot :name="tab.slot"></slot>
      </a-tab-pane>
    </a-tabs>
  </div>
</template>

<script>
/* eslint-disable */

export default {
  name: 'BpmPageView',
  data () {
    return {
      viewName: 'formInfo'
    }
  },
  props: {
    currentTaskInstance: {
      type: Object
    }
  },
  computed: {
    tabList () {
      return [
        { name: '表单信息', key: 'formInfo', slot: 'default' },
        { name: '流程图', key: 'chart', slot: 'chart' },
        { name: '审批记录', key: 'record', slot: 'record' }
      ]
    }
  }
}
</script>

<style lang="less" scoped>
tr:last-child td {
  padding-bottom: 0;
}

.artical {
  padding: 0 0px;
  /deep/ .ant-tabs {
    &-bar {
      margin-bottom: 5px;
    }
    &-nav-wrap {
      display: none;
    }
  }
}

/deep/ .ant-page-header-footer {
  margin-top: 0;
}

</style>
