<template>
  <div>
    <a-card class="card" title="主卡充值信息" :bordered="false">
      <a-form @submit="handleSubmit" :form="form" class="form">

        <a-row class="form-row" :gutter="8">
          <a-col :span="12">
            <a-form-item
              :labelCol="labelCol"
              :wrapperCol="wrapperCol"
              label="所属主卡"
            >
              <a-input-search
                placeholder="请选择主卡"
                readOnly
                @search="handleMainSearch"
                v-decorator="[
                'maintcardNo',
                {rules: [{ required: true, message: '请选择主卡'}]}]"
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
              <a-input
                placeholder="请输入充值金额"
                v-decorator="[
              'rechargeAmt',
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

    <main-card-select-list ref="mainCardSelect" @change="handleMainChange"/>
  </div>
</template>

<script>
import moment from 'moment'
import pick from 'lodash.pick'
import { mixin, mixinDevice } from '@/utils/mixin'
import FooterToolBar from '@/components/FooterToolbar'
import { listMaintcardAll } from '@/api/oilmanager/maintcard'
import { getMaintrechargeById, updateMaintrecharge } from '@/api/oilmanager/maintrecharge'
import MainCardSelectList from "../../components/maincard/MainCardSelectList";

export default {
  name: 'MaintrechargeEdit',
  mixins: [mixin, mixinDevice],
  components: {
    MainCardSelectList,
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
      maintcardId: '',
      maintrechargeId: ''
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
          values.maintrechargeId = this.maintrechargeId
          values.maintcardId = this.maintcardId
          updateMaintrecharge(values).then(res => {
            this.$notification.success({
              message: '成功',
              description: `主卡充值修改成功`
            })
            this.loading = false
            this.handleGoBack()
          }).catch(err => {
            this.loading = false
            console.log('updateMaintrecharge catch ', err)
          })
        }
      })
    },
    loadEditInfo () {
      const { form } = this
      getMaintrechargeById(this.$route.query.maintrechargeId).then(res => {
        const formData = pick(res.data, ['maintcardNo', 'rechargeAmt', 'descr'])
        form.setFieldsValue(formData)
        this.maintrechargeId = res.data.maintrechargeId
        this.maintcardId = res.data.maintcardId
      }).catch(err => {
        console.log('getMaintrechargeById catch ', err)
      })
    },
    handleMainSearch() {
      this.$refs.mainCardSelect.open()
    },
    handleMainChange(selectedRows) {
      this.maintcardId = selectedRows[0].maintcardId
      const { form } = this
      form.setFieldsValue({maintcardNo: selectedRows[0].maintcardNo})
    }
  }
}
</script>
