<template>
  <div>
    <a-card class="card" title="企业绑定银行卡信息" :bordered="false">
      <a-form @submit="handleSubmit" :form="form" class="form">
        <a-row class="form-row" :gutter="8">
          <a-col :span="12">
            <a-form-item
              :labelCol="labelCol"
              :wrapperCol="wrapperCol"
              label="司机姓名"
            >
              <a-input-search
                placeholder="请选择司机"
                readOnly
                @search="handleDriverSearch"
                v-decorator="[
                'driverName',
                {rules: [{ required: true, message: '请选择司机'}]}]"
              />
            </a-form-item>
          </a-col>
        </a-row>
        <a-row class="form-row" :gutter="8">
          <a-col :span="12">
            <a-form-item
              :labelCol="labelCol"
              :wrapperCol="wrapperCol"
              label="车牌号码"
            >
              <a-input
                placeholder="请输入车牌号码"
                v-decorator="[
              'carNo',
              {rules: [{ required: true, message: '请输入车牌号码'}]}
            ]" />
            </a-form-item>
          </a-col>
        </a-row>
        <a-row class="form-row" :gutter="8">
          <a-col :span="12">
            <a-form-item
              :labelCol="labelCol"
              :wrapperCol="wrapperCol"
              label="银行卡号"
            >
              <a-input
                placeholder="请输入银行卡号"
                v-decorator="[
              'bankCard',
              {rules: [{ required: true, message: '请输入银行卡号'}]}
            ]" />
            </a-form-item>
          </a-col>
        </a-row>
      </a-form>
    </a-card>

    <!-- fixed footer toolbar -->
    <footer-tool-bar :style="{ width: isSideMenu() && isDesktop() ? `calc(100% - ${sidebarOpened ? 256 : 80}px)` : '100%'}">
      <a-button type="primary" @click="handleSubmit" :loading="loading">提交</a-button>
      <a-button style="margin-left: 8px" @click="handleGoBack">返回</a-button>
    </footer-tool-bar>

    <driver-select-list ref="driverSelect" @change="handleDriverChange"/>
  </div>
</template>

<script>
import pick from 'lodash.pick'
import FooterToolBar from '@/components/FooterToolbar'
import DriverSelectList from "../../components/driver/DriverSelectList"
import { mixin, mixinDevice } from '@/utils/mixin'
import { updateDriverCard,getDriverCardById } from '@/api/basic/drivercard'

export default {
  name: 'DriverCardEdit',
  mixins: [mixin, mixinDevice],
  components: {
    DriverSelectList,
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
      driverId: ''
    }
  },
  mounted () {
    this.$nextTick(() => {
      this.loadEditInfo()
    })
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
          values.driverId = this.driverId
          values.cardId = this.cardId
          updateDriverCard(values).then(res => {
            this.$notification.success({
              message: '成功',
              description: `企业绑定银行卡修改成功`
            })
            this.loading = false
            this.handleGoBack()
          }).catch(err => {
            this.loading = false
            console.log('updateDriverCard catch ', err)
          })
        }
      })
    },
    loadEditInfo () {
      const { form } = this
      getDriverCardById(this.$route.query.cardId).then(res => {
        const formData = pick(res.data, ['driverName', 'bankCard'])
        form.setFieldsValue(formData)
        this.driverId = res.data.driverId
        this.cardId = res.data.cardId
      }).catch(err => {
        console.log('getDriverCardById catch ', err)
      })
    },
    handleDriverSearch() {
      this.$refs.driverSelect.open()
    },
    handleDriverChange(selectedRows) {
      this.driverId = selectedRows[0].driverId
      const { form } = this
      form.setFieldsValue({driverName: selectedRows[0].driverName})
      form.setFieldsValue({carNo: selectedRows[0].carNo})
    }
  }
}
</script>
