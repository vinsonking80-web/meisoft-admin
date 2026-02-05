<template>
  <a-popover
    v-model="visible"
    trigger="click"
    placement="bottomRight"
    overlayClassName="header-notice-wrapper"
    :getPopupContainer="() => $refs.noticeRef.parentElement"
    :autoAdjustOverflow="true"
    :arrowPointAtCenter="true"
    :overlayStyle="{ width: '300px', top: '50px' }"
  >
    <template slot="content">
      <a-spin :spinning="loading">
        <a-tabs>
          <a-tab-pane tab="疫情任务" key="1">
            <div style="width: 270px;height: 208px; overflow-y: scroll;">
              <ul class="task-notice">
                <li class="task-notice-item" @click="toDetail(v)" :title="v.taskTitle" :key="v.taskId" v-for="v in virusData">{{v.taskTitle}}</li>
              </ul>
              <a-button size="small" :block="true" v-if="showMore" @click="loadMoreData">加载更多</a-button>
              <div style="text-align: center;height: 24px;line-height: 24px;" v-else>没有更多了</div>
            </div>
          </a-tab-pane>
        </a-tabs>
      </a-spin>
    </template>
    <span @click="fetchNotice" class="header-notice" ref="noticeRef">
      <a-badge>
        <a-icon style="font-size: 16px; padding: 4px" type="bell" />
      </a-badge>
    </span>
  </a-popover>
</template>

<script>

  //import { selectStartTaskList } from '@/api/basic/epidemicTask'

  export default {
  name: 'HeaderNotice',
  data () {
    return {
      loading: false,
      visible: false,
      virusData: [],
      pageSize: 5,
      step: 5,
      showMore: true
    }
  },
  methods: {
    toDetail(record) {
      let {taskId} = record;
      this.$router.push({
        path: '/missionReception/detail',
        query: {taskId}
      })
    },
    loadMoreData() {
      this.pageSize += this.step;
      this.fetchData();
    },
    fetchData() {
      this.loading = true
      /*selectStartTaskList({
        page: 1,
        rows: this.pageSize
      }).then(res => {
        if (res.data && res.data.records) {
          this.virusData = res.data.records;
          if (res.data.totalRecord === this.virusData.length) {
            this.showMore = false;
          }
        }
        this.loading = false;
      }).catch(e => {
        this.loading = false
      })*/
    },
    fetchNotice () {
      if (!this.visible) {
        this.fetchData()
      } else {
        this.loading = false
      }
      this.visible = !this.visible
    }
  }
}
</script>

<style lang="css">
  .header-notice-wrapper {
    top: 50px !important;
  }
</style>
<style lang="less" scoped>
  .header-notice{
    display: inline-block;
    transition: all 0.3s;

    span {
      vertical-align: initial;
    }
  }
  .task-notice {
    list-style: none;
    margin: 0;
    padding: 0 0 16px 0;
    .task-notice-item {
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
      height: 32px;
      line-height: 32px;
      cursor: pointer;
      border-bottom: 1px solid #f1f1f1;
      transition: all 0.3s;
      padding: 0 10px;
      &:hover {
        background: #f1f1f1;
      }
    }
  }
</style>
