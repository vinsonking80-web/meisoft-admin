<template>
  <a-card class="pro-card" title="请假详情">
    <bpm-workflow :businessKey="leaveId" :definitionKey="definitionKey">
      <a-card class="pro-card" title="请假信息">
        <detail-list>
          <detail-item-list term="申请标题">{{leave.title}}</detail-item-list>
        </detail-list>
        <detail-list>
          <detail-item-list term="请假类型">{{leave.typeName}}</detail-item-list>
        </detail-list>
        <detail-list>
          <detail-item-list term="请假时间">{{leave.startDate + '至' + leave.endDate}}</detail-item-list>
        </detail-list>
        <detail-list>
          <detail-item-list term="请假天数">{{leave.day}}</detail-item-list>
        </detail-list>
        <detail-list>
          <detail-item-list term="请假事由">{{leave.descr}}</detail-item-list>
        </detail-list>
        <detail-list>
          <detail-item-list term="说明附件">
            <upload listType="picture-card" :allowRemove="false" :allowUpload="false" :fileList="leave.attachs"/>
          </detail-item-list>
        </detail-list>
      </a-card>
      <a-card class="pro-card" title="申请人信息">
        <detail-list>
          <detail-item-list term="部门">{{leave.organName}}</detail-item-list>
          <detail-item-list term="申请人">{{leave.createPerson}}</detail-item-list>
          <detail-item-list term="申请时间">{{leave.createTime}}</detail-item-list>
        </detail-list>
      </a-card>
    </bpm-workflow>

    <footer-tool-bar :style="{ width: isSideMenu() && isDesktop() ? `calc(100% - ${sidebarOpened ? 256 : 80}px)` : '100%'}">
      <div class="pro-button-group">
        <a-button @click="handleGoBack">返回</a-button>
      </div>
    </footer-tool-bar>
  </a-card>
</template>

<script>
import { DetailList } from '@/components'
import FooterToolBar from '@/components/FooterToolbar'
import { mixin, mixinDevice, mixinDictionary, mixinDestroyRouter } from '@/utils/mixin'
import BpmWorkflow from "@/views/components/bpm/BpmWorkflow"
import {mapGetters} from 'vuex'
import { getLeaveById } from '@/api/office/leave'
import Upload from '@/views/components/upload/Upload'
import { attachsToJson } from '@/utils/util'

export default {
  name: 'LeaveDetail',
  mixins: [mixin, mixinDevice, mixinDictionary, mixinDestroyRouter],
  components: {
    DetailList,
    DetailItemList: DetailList.Item,
    BpmWorkflow,
    Upload,
    FooterToolBar
  },
  data () {
    return {
      definitionKey: null,
      leave: {},
      leaveId: null
    }
  },
  computed: {
    ...mapGetters(['bpmCheckEnum'])
  },
  mounted () {
    let {leaveId,businessKey} = this.$route.query
    if (!leaveId) {
      leaveId = businessKey
    }
    if (leaveId) {
      this.leaveId = leaveId
      getLeaveById(leaveId).then(res => {
        if (res.data) {
          if (typeof res.data.attachs == 'string') {
            res.data.attachs = attachsToJson(res.data.attachs)
          }
          this.leave = res.data
          if (this.leave.status.status === this.bpmCheckEnum.un_submit.type) {
            this.definitionKey = 'apply'
          }
        }
      })
    }
  },
  methods: {
    handleGoBack () {
      this.$router.back()
    }
  }
}
</script>