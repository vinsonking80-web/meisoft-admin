<template>
  <a-card>
    <a-form :form="form">
      <a-card class="card" title="表单信息" :bordered="false">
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
      </a-card>
      <bpm-participant :definitionKey="definitionKey" ref="bpmParticipant"/>
    </a-form>
    <footer-tool-bar :style="{ width: isSideMenu() && isDesktop() ? `calc(100% - ${sidebarOpened ? 256 : 80}px)` : '100%'}">
      <div class="pro-button-group">
        <a-button type="danger" @click="handleSave" :loading="loading">保存</a-button>
        <a-button type="primary" @click="handleSubmit" :loading="loading">提交</a-button>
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
import { saveFeeReimbur, submitFeeReimbur, getFeeReimburById } from '@/api/office/reimbur'
import { pick } from '@/utils/util'

export default {
  name: 'FeeReimburEdit',
  mixins: [mixin, mixinDevice, mixinDictionary],
  components: {
    BpmWorkflow,
    FooterToolBar,
    BpmParticipant
  },
  data () {
    return {
      form: this.$form.createForm(this),
      definitionKey: 'FeeReimbur',
      treeData: [],
      loading: false,
      reimburId: ''
    }
  },
  computed: {
    ...mapGetters(['organTypeEnum'])
  },
  mounted () {
    this.loadOrganTree()
    let {reimburId} = this.$route.query;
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
    handleSubmit () {
      const {form: { validateFields }} = this
      validateFields((err, values) => {
        if (!err) {
          this.loading = true;
          let bpmParams = this.$refs.bpmParticipant.getParams()
          if (null === bpmParams) {
            this.loading = false
            return
          }
          values.reimburId = this.reimburId
          const params = Object.assign(values, bpmParams)
          submitFeeReimbur(params).then(res => {
            this.$notification.success({
              message: '成功',
              description: `提交成功`
            })
            this.loading = false
            this.handleGoBack()
          }).catch(err => {
            this.loading = false
            console.log('submitFeeReimbur catch ', err)
          })
        }
      })
    },
    handleSave () {
      const {form: { validateFields }} = this
      validateFields((err, values) => {
        if (!err) {
          this.loading = true;
          values.reimburId = this.reimburId
          saveFeeReimbur(values).then(res => {
            this.$notification.success({
              message: '成功',
              description: `保存成功`
            })
            this.loading = false
          }).catch(err => {
            this.loading = false
            console.log('saveFeeReimbur catch ', err)
          })
        }
      })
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
    }
  }
}
</script>

<style scoped>
</style>