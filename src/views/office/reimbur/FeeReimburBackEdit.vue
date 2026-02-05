<template>
  <a-card>
    <a-form :form="form">
      <bpm-workflow :businessKey="reimburId">
        <a-row :gutter="48">
          <a-col :md="8" :sm="24">
            <a-form-item label="申请标题">
              <a-input
                style="width: 100%"
                v-decorator="['title', {rules: [{ required: true, message: '请输入申请标题' }]}]"
              />
            </a-form-item>
          </a-col>
          <a-col :md="8" :sm="24">
            <a-form-item label="报销金额">
              <a-input-number :min="1" style="width: 100%" v-decorator="['amount', {rules: [{ required: true, message: '请输入报销金额' }]}]" />
            </a-form-item>
          </a-col>
          <a-col :md="8" :sm="24">
            <a-form-item label="所属部门">
              <a-tree-select
                :dropdownStyle="{ maxHeight: '400px', overflow: 'auto' }"
                allowClear
                treeDefaultExpandAll
                :treeData="treeData"
                treeNodeLabelProp="label"
                treeNodeFilterProp="label"
                showSearch
                v-decorator="['deptId', {rules: [{ required: true, message: '请选择所属部门' }]}]"
              >
              </a-tree-select>
            </a-form-item>
          </a-col>
        </a-row>
        <bpm-participant ref="bpmParticipant" @accept="handleAccept" @back="handleBack"/>
      </bpm-workflow>
    </a-form>
    <footer-tool-bar :style="{ width: isSideMenu() && isDesktop() ? `calc(100% - ${sidebarOpened ? 256 : 80}px)` : '100%'}">
      <div class="pro-button-group">
        <a-button @click="handleGoBack">返回</a-button>
      </div>
    </footer-tool-bar>
  </a-card>
</template>

<script>
import FooterToolBar from '@/components/FooterToolbar'
import { mixin, mixinDevice, mixinDictionary } from '@/utils/mixin'
import BpmParticipant from '@/views/components/bpm/BpmParticipant'
import BpmWorkflow from "@/views/components/bpm/BpmWorkflow"
import { listOrganTreeSelect } from '@/api/iam/organ'
import {mapGetters} from 'vuex'
import { accept, sendBack, getFeeReimburById } from '@/api/office/reimbur'
import { pick } from '@/utils/util'

export default {
  name: 'FeeReimburBackEdit',
  mixins: [mixin, mixinDevice, mixinDictionary],
  components: {
    BpmWorkflow,
    FooterToolBar,
    BpmParticipant
  },
  data () {
    return {
      form: this.$form.createForm(this),
      treeData: [],
      reimburId: ''
    }
  },
  computed: {
    ...mapGetters(['organTypeEnum'])
  },
  mounted () {
    this.loadOrganTree()
    let {reimburId,businessKey} = this.$route.query;
    if (!reimburId) {
      reimburId = businessKey
    }
    if (reimburId) {
      getFeeReimburById(reimburId).then(res => {
        if (res.data) {
          this.reimburId = res.data.reimburId;
          this.form.setFieldsValue(pick(res.data, ['title', 'amount', 'deptId']))
        }
      })
    }
  },
  methods: {
    handleGoBack () {
      this.$router.back()
    },
    loadOrganTree () {
      listOrganTreeSelect().then(res => {
        this.treeData = res.data
        this.treeData.map(item => {
          if (item.extra1 === this.organTypeEnum.crop.type) {
            item.selectable = false
          } else {
            item.selectable = true
          }
        })
      }).catch(err => {
        console.log('listOrganTreeSelect catch ', err)
      })
    },
    handleAccept (params) {
      const {form: { validateFields }} = this
      validateFields((err, values) => {
        if (!err) {
          this.$refs.bpmParticipant.loading = true
          params.reimburId = this.reimburId
          accept(Object.assign(params, values)).then(res => {
            this.$refs.bpmParticipant.loading = false
            this.handleGoBack()
          }).catch(err => {
            this.$refs.bpmParticipant.loading = false
            console.log('accept catch ', err)
          })
        }
      })
    },
    handleBack (params) {
      this.$refs.bpmParticipant.loading = true
      params.reimburId = this.reimburId
      sendBack(params).then(res => {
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

<style scoped>
</style>