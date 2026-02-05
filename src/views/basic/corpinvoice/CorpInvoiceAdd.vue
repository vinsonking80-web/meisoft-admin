<template>
  <div>
    <a-modal
      title="开票信息新建"
      style="top: 100px;"
      :width="800"
      :destroyOnClose="true"
      :confirm-loading="loading"
      v-model="localVisible"
      @ok="handleOk">
      <a-form :form="form" class="form">

        <a-row class="form-row" :gutter="8">
          <a-col :span="24">
              <corp-select-form
                label="货主公司"
                :formItemProps="{
                  labelCol,
                  wrapperCol
              }"
                requiredMessages="请输入货主公司"
                required
              />
          </a-col>
        </a-row>
        <a-row class="form-row" :gutter="8">
          <a-col :span="24">
          <a-form-item
            :labelCol="labelCol"
            :wrapperCol="wrapperCol"
            label="发票抬头"
          >
            <a-input
              placeholder="请输入发票抬头"
              v-decorator="[
              'unitName',
              {rules: [{ required: true, message: '请输入发票抬头'}]}
            ]" />
          </a-form-item>
          </a-col>
        </a-row>
        <a-row class="form-row" :gutter="8">
          <a-col :span="24">
            <a-form-item
              :labelCol="labelCol"
              :wrapperCol="wrapperCol"
              label="纳税人识别号"
            >
              <a-input
                placeholder="请输入纳税人识别号"
                v-decorator="[
              'taxNo',
              {rules: [{ required: true, message: '请输入纳税人识别号'}]}
            ]" />
            </a-form-item>
          </a-col>
        </a-row>
        <a-row class="form-row" :gutter="8">
          <a-col :span="24">
            <a-form-item
              :labelCol="labelCol"
              :wrapperCol="wrapperCol"
              label="开户银行"
            >
              <a-input
                placeholder="请输入开户银行"
                v-decorator="[
              'bank',
              {rules: [{ required: true, message: '请输入开户银行'}]}
            ]" />
            </a-form-item>
          </a-col>
        </a-row>
        <a-row class="form-row" :gutter="8">
          <a-col :span="24">
            <a-form-item
              :labelCol="labelCol"
              :wrapperCol="wrapperCol"
              label="开户账号"
            >
              <a-input
                placeholder="请输入开户账号"
                v-decorator="[
              'card',
              {rules: [{ required: true, message: '请输入开户账号'}]}
            ]" />
            </a-form-item>
          </a-col>
        </a-row>
        <a-row class="form-row" :gutter="8">
          <a-col :span="24">
            <a-form-item
              :labelCol="labelCol"
              :wrapperCol="wrapperCol"
              label="注册场所地址"
            >
              <a-input
                placeholder="请输入注册场所地址"
                v-decorator="[
              'address',
              {rules: [{ required: false, message: '请输入注册场所地址'}]}
            ]" />
            </a-form-item>
          </a-col>
        </a-row>
        <a-row class="form-row" :gutter="8">
          <a-col :span="24">
            <a-form-item
              :labelCol="labelCol"
              :wrapperCol="wrapperCol"
              label="注册固定电话"
            >
              <a-input
                placeholder="请输入注册固定电话"
                v-decorator="[
              'phone',
              {rules: [{ required: false, message: '请输入注册固定电话'}]}
            ]" />
            </a-form-item>
          </a-col>
        </a-row>
        <a-row class="form-row" :gutter="8">
          <a-col :span="24">
            <a-form-item
              :labelCol="labelCol"
              :wrapperCol="wrapperCol"
              label="实际收票人"
            >
              <a-input
                placeholder="请输入实际收票人"
                v-decorator="[
              'rexman',
              {rules: [{ required: true, message: '请输入实际收票人'}]}
            ]" />
            </a-form-item>
          </a-col>
        </a-row>
        <a-row class="form-row" :gutter="8">
          <a-col :span="24">
            <a-form-item
              :labelCol="labelCol"
              :wrapperCol="wrapperCol"
              label="收件人联系电话"
            >
              <a-input
                placeholder="请输入收件人联系电话"
                v-decorator="[
              'mobile',
              {rules: [{ required: true, message: '请输入收件人联系电话'}]}
            ]" />
            </a-form-item>
          </a-col>
        </a-row>
      </a-form>
    </a-modal>
  </div>
</template>

<script>
import { saveCorpInvoice } from '@/api/basic/corpinvoice'
import CorpSelectForm from "@/views/components/corp/CorpSelectForm"

export default {
  name: 'CorpInvoiceAdd',
  components: {
    CorpSelectForm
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
      localVisible: false,
      corpId: ''
    }
  },
  methods: {
    close () {
      this.localVisible = false
      this.$emit('handleOk')
    },
    open() {
      this.localVisible = true
    },
    handleOk () {
      const { form: { validateFields } } = this
      validateFields((err, values) => {
        if (!err) {
          this.loading = true
          saveCorpInvoice(values).then(res => {
            this.$notification.success({
              message: '成功',
              description: `开票保存成功`
            })
            this.close()
          }).catch(err => {
            console.log('saveCorpInvoice catch ', err)
          }).finally(() => {
            this.loading = false
          })
        }
      })
    }
  }
}
</script>
