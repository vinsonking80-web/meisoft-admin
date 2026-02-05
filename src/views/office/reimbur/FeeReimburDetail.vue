<template>
  <a-card class="pro-card" title="费用报销详情">

    <bpm-workflow :businessKey="reimburId" :definitionKey="definitionKey">
      <a-card class="pro-card" title="申请人信息">
        <detail-list>
          <detail-item-list term="申请人公司">{{feeReimbur.corpName}}</detail-item-list>
          <detail-item-list term="申请人部门">{{feeReimbur.deptName}}</detail-item-list>
          <detail-item-list term="申请人">{{feeReimbur.createPersonName}}</detail-item-list>
          <detail-item-list term="申请时间">{{feeReimbur.createTime}}</detail-item-list>
        </detail-list>
      </a-card>
      <a-card class="pro-card" title="费用报销信息">
        <detail-list>
          <detail-item-list term="申请标题">{{feeReimbur.title}}</detail-item-list>
          <detail-item-list term="报销金额">{{feeReimbur.amount}}</detail-item-list>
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
import { mixin, mixinDevice, mixinDictionary } from '@/utils/mixin'
import BpmWorkflow from "@/views/components/bpm/BpmWorkflow"
import {mapGetters} from 'vuex'
import { getFeeReimburById } from '@/api/office/reimbur'

export default {
  name: 'FeeReimburDetail',
  mixins: [mixin, mixinDevice, mixinDictionary],
  components: {
    DetailList,
    DetailItemList: DetailList.Item,
    BpmWorkflow,
    FooterToolBar
  },
  data () {
    return {
      definitionKey: null,
      feeReimbur: {},
      reimburId: null
    }
  },
  computed: {
    ...mapGetters(['bpmCheckEnum'])
  },
  mounted () {
    let {reimburId,businessKey} = this.$route.query
    if (!reimburId) {
      reimburId = businessKey
    }
    if (reimburId) {
      this.reimburId = reimburId
      getFeeReimburById(reimburId).then(res => {
        if (res.data) {
          this.feeReimbur = res.data
          if (this.feeReimbur.status.status === this.bpmCheckEnum.un_submit.type) {
            this.definitionKey = 'FeeReimbur'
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

<style scoped>
</style>