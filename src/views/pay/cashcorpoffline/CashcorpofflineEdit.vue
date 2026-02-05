<template>
  <div>
    <a-card class="card" title="企业线下充值信息" :bordered="false">
      <a-form @submit="handleSubmit" :form="form" class="form">

        <a-row class="form-row" :gutter="8">
          <a-col :span="12">
            <a-form-item
              :labelCol="labelCol"
              :wrapperCol="wrapperCol"
              label="企业名称"
            >
              <a-input-search
                placeholder="请选择企业"
                readOnly
                @search="handleCorpSearch"
                v-decorator="[
                'corpName',
                {rules: [{ required: true, message: '请选择企业'}]}]"
              />
            </a-form-item>
          </a-col>
        </a-row>
        <a-row class="form-row" :gutter="8">
          <a-col :span="12">
            <a-form-item
              :labelCol="labelCol"
              :wrapperCol="wrapperCol"
              label="充值金额"
            >
              <a-input-number
                style="width: 100%"
                :min="0"
                :max="99999999"
                :precision="2"
                :step="0.01"
                placeholder="请输入充值金额"
                v-decorator="[
              'offlineAmt',
              {rules: [{ required: true, message: '请输入充值金额'}]}
            ]" />
            </a-form-item>
          </a-col>
        </a-row>

        <a-row class="form-row" :gutter="8">
          <a-col :span="12">
            <a-form-item
              :labelCol="labelCol"
              :wrapperCol="wrapperCol"
              label="描述"
            >
              <a-textarea rows="3" v-decorator="['descr', {rules: [{ required: false, message: '请输入描述' }]}]" />
            </a-form-item>
          </a-col>
          <a-col :span="12">
          </a-col>
        </a-row>
      </a-form>
    </a-card>

    <!-- fixed footer toolbar -->
    <footer-tool-bar :style="{ width: isSideMenu() && isDesktop() ? `calc(100% - ${sidebarOpened ? 256 : 80}px)` : '100%'}">
      <a-button type="primary" @click="handleSubmit" :loading="loading">提交</a-button>
      <a-button style="margin-left: 8px" @click="handleGoBack">返回</a-button>
    </footer-tool-bar>

    <corp-select-list ref="corpSelect" @change="handleCorpChange"/>
  </div>
</template>

<script>
import moment from 'moment'
import pick from 'lodash.pick'
import FooterToolBar from '@/components/FooterToolbar'
import CorpSelectList from "../../components/corp/CorpSelectList"
import { mixin, mixinDevice } from '@/utils/mixin'
import { getCorpofflineById, updateCorpoffline } from '@/api/pay/cashcorpoffline'

export default {
  name: 'CorpofflineEdit',
  mixins: [mixin, mixinDevice],
  components: {
    CorpSelectList,
    FooterToolBar
  },
  data () {
    return {
      labelCol: {
        xs: { span: 24 },
        sm: { span: 5 }
      },
      wrapperCol: {
        xs: { span: 24 },
        sm: { span: 12 }
      },
      buttonCol: {
        wrapperCol: {
          xs: { span: 24 },
          sm: { span: 12, offset: 5 }
        }
      },
      form: this.$form.createForm(this),
      loading: false,
      corpId: ''
    }
  },
  mounted () {
    this.loadEditInfo()
  },
  methods: {
    handleGoBack () {
      this.$router.back()
    },
    handleSubmit () {
      const { form: { validateFields } } = this
      validateFields((err, values) => {
        if (!err) {
          this.loading = true
          values.corpId = this.corpId
          values.corpofflineId = this.corpofflineId
          updateCorpoffline(values).then(res => {
            this.$notification.success({
              message: '成功',
              description: `充值修改成功`
            })
            this.loading = false
            this.handleGoBack()
          }).catch(err => {
            this.loading = false
            console.log('updateCorpoffline catch ', err)
          })
        }
      })
    },
    loadEditInfo () {
      const { form } = this
      getCorpofflineById(this.$route.query.corpofflineId).then(res => {
        const formData = pick(res.data, ['corpName', 'offlineAmt', 'descr'])
        form.setFieldsValue(formData)
        this.corpId = res.data.corpId
        this.corpofflineId = res.data.corpofflineId
      }).catch(err => {
        console.log('getCorpofflineById catch ', err)
      })
    },
    handleCorpSearch() {
      this.$refs.corpSelect.open()
    },
    handleCorpChange(selectedRows) {
      this.corpId = selectedRows[0].corpId
      const { form } = this
      form.setFieldsValue({corpName: selectedRows[0].corpName})
    }
  }
}
</script>
