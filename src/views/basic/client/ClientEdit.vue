<template>
  <div>
    <a-modal
      title="客户编辑"
      style="top: 50px;"
      :width="500"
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
              requiredMessages="请选择货主公司"
              required
            />
          </a-col>
        </a-row>
        <a-row class="form-row" :gutter="8">
          <a-col :span="24">
            <a-form-item
              :labelCol="labelCol"
              :wrapperCol="wrapperCol"
              label="客户名称"
            >
              <a-input
                placeholder="请输入客户名称"
                v-decorator="[
              'clientName',
              {rules: [{ required: true, message: '请输入客户名称'}]}
            ]" />
            </a-form-item>
          </a-col>
        </a-row>
        <a-row class="form-row" :gutter="8">
          <a-col :span="24">
            <a-form-item
              :labelCol="labelCol"
              :wrapperCol="wrapperCol"
              label="备注"
            >
              <a-textarea rows="3" v-decorator="['descr', {rules: [{ required: false, message: '请输入备注' }]}]" />
            </a-form-item>
          </a-col>
        </a-row>
      </a-form>
    </a-modal>
  </div>
</template>

<script>
import pick from 'lodash.pick'
import { getClientById, updateClient } from '@/api/basic/client'
import CorpSelectForm from "@/views/components/corp/CorpSelectForm"

export default {
  name: 'ClientEdit',
  components: {
    CorpSelectForm
  },
  data () {
    return {
      labelCol: {
        span: 5
      },
      wrapperCol: {
        span: 19
      },
      form: this.$form.createForm(this),
      loading: false,
      localVisible: false,
      clientId: '',
      syncValue: []
    }
  },
  methods: {
    close() {
      this.localVisible = false
      this.$emit('handleOk')
    },
    open(id) {
      this.localVisible = true
      this.loadEditInfo(id)
    },
    handleOk() {
      const {form: {validateFields}} = this
      validateFields((err, values) => {
        if (!err) {
          this.loading = true
          values.clientId = this.clientId
          updateClient(values).then(res => {
            this.$notification.success({
              message: '成功',
              description: `客户修改成功`
            })
            this.close()
          }).catch(err => {
            console.log('updateClient catch ', err)
          }).finally(() => {
            this.loading = false
          })
        }
      })
    },
    loadEditInfo(clientId) {
      const {form} = this
      getClientById(clientId).then(res => {
        const formData = pick(res.data, ['corpId', 'clientName','descr'])
        form.setFieldsValue(formData)
        this.clientId = res.data.clientId
        this.syncValue = [{text: res.data.corpName, value: res.data.corpId }]
      }).catch(err => {
        console.log('getClientById catch ', err)
      })
    }
  }
}
</script>
