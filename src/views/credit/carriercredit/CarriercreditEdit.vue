<template>
  <div>
    <a-modal
      title="专线信用标普编辑"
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
              :syncValue="syncValue"
              requiredMessages="请输入货主公司"
              required
            />
          </a-col>
        </a-row>

        <a-row class="form-row" :gutter="8">
          <a-col :span="24">
            <carrier-select-form
              label="专线公司"
              :formItemProps="{
                  labelCol,
                  wrapperCol
              }"
              :syncValue="carrValue"
              requiredMessages="请输入专线公司"
              required
            />
          </a-col>
        </a-row>

        <a-row class="form-row" :gutter="8">
          <a-col :span="24">
            <a-form-item
              :labelCol="labelCol"
              :wrapperCol="wrapperCol"
              label="描述"
            >
              <a-textarea rows="3" v-decorator="['descr', {rules: [{ required: false, message: '请输入描述' }]}]" />
            </a-form-item>
          </a-col>
        </a-row>
      </a-form>
    </a-modal>
  </div>
</template>

<script>
import pick from 'lodash.pick'
import { getCarrierCreditById, updateCarrierCredit } from '@/api/credit/carriercredit'
import CorpSelectForm from "@/views/components/corp/CorpSelectForm"
import CarrierSelectForm from "@/views/components/carrier/CarrierSelectForm"

export default {
  name: 'CarriercreditEdit',
  components: {
    CorpSelectForm,
    CarrierSelectForm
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
      creditId: '',
      syncValue: [],
      carrValue: []
    }
  },
  methods: {
    close () {
      this.localVisible = false
      this.$emit('handleOk')
    },
    open(id) {
      this.localVisible = true
      this.loadEditInfo(id)
    },
    handleOk () {
      const { form: { validateFields } } = this
      validateFields((err, values) => {
        if (!err) {
          this.loading = true
          values.creditId = this.creditId
          updateCarrierCredit(values).then(res => {
            this.$notification.success({
              message: '成功',
              description: `企业信用标普修改成功`
            })
            this.close()
          }).catch(err => {
            console.log('updateCarrierCredit catch ', err)
          }).finally(() => {
            this.loading = false
          })
        }
      })
    },
    loadEditInfo (creditId) {
      const { form } = this
      getCarrierCreditById(creditId).then(res => {
        const formData = pick(res.data, ['corpId','carrierId', 'descr'])
        form.setFieldsValue(formData)
        this.creditId = res.data.creditId

        this.syncValue = [{text: res.data.corpName, value: res.data.corpId }]
        this.carrValue = [{text: res.data.carrierName, value: res.data.carrierId }]
      }).catch(err => {
        console.log('getCarrierCreditById catch ', err)
      })
    }
  }
}
</script>
