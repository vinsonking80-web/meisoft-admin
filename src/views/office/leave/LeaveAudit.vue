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
      <a-card class="pro-card" title="审批处理">
        <bpm-participant ref="bpmParticipant" @accept="handleAccept" @reject="handleReject" @back="handleBack" @agree="handleAgree" @disagree="handleDisagree"/>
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
import { getLeaveById, accept, agree, disagree, sendBack, reject } from '@/api/office/leave'
import BpmParticipant from '@/views/components/bpm/BpmParticipant'
import { attachsToJson } from '@/utils/util'
import Upload from '@/views/components/upload/Upload'

export default {
  name: 'FeeReimburAudit',
  mixins: [mixin, mixinDevice, mixinDictionary, mixinDestroyRouter],
  components: {
    DetailList,
    DetailItemList: DetailList.Item,
    BpmWorkflow,
    BpmParticipant,
    FooterToolBar,
    Upload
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
    let {businessKey} = this.$route.query
    if (businessKey) {
      this.leaveId = businessKey
      getLeaveById(businessKey).then(res => {
        if (res.data) {
          if (typeof res.data.attachs == 'string') {
            res.data.attachs = attachsToJson(res.data.attachs)
          }
          this.leave = res.data
        }
      })
    }
  },
  methods: {
    handleGoBack () {
      this.$router.back()
    },
    handleAccept (params) {
      this.$refs.bpmParticipant.loading = true
      accept({ bpmRequest: params, leaveId: this.leaveId }).then(res => {
        this.$refs.bpmParticipant.loading = false
        this.handleGoBack()
      }).catch(err => {
        this.$refs.bpmParticipant.loading = false
        console.log('accept catch ', err)
      })
    },
    handleBack (params) {
      this.$refs.bpmParticipant.loading = true
      sendBack({ bpmRequest: params, leaveId: this.leaveId }).then(res => {
        this.$refs.bpmParticipant.loading = false
        this.handleGoBack()
      }).catch(err => {
        this.$refs.bpmParticipant.loading = false
        console.log('sendBack catch ', err)
      })
    },
    handleReject (params) {
      this.$refs.bpmParticipant.loading = true
      reject({ bpmRequest: params, leaveId: this.leaveId }).then(res => {
        this.$refs.bpmParticipant.loading = false
        this.handleGoBack()
      }).catch(err => {
        this.$refs.bpmParticipant.loading = false
        console.log('reject catch ', err)
      })
    },
    handleAgree (params) {
      this.$refs.bpmParticipant.loading = true
      agree({ bpmRequest: params, leaveId: this.leaveId }).then(res => {
        this.$refs.bpmParticipant.loading = false
        this.handleGoBack()
      }).catch(err => {
        this.$refs.bpmParticipant.loading = false
        console.log('sendBack catch ', err)
      })
    },
    handleDisagree (params) {
      this.$refs.bpmParticipant.loading = true
      disagree({ bpmRequest: params, leaveId: this.leaveId }).then(res => {
        this.$refs.bpmParticipant.loading = false
        this.handleGoBack()
      }).catch(err => {
        this.$refs.bpmParticipant.loading = false
        console.log('sendBack catch ', err)
      })
    }
  }
}
</script>