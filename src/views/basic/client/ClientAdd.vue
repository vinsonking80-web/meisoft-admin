<template>
  <div>
    <a-modal
      title="客户新建"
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
import { saveClient } from '@/api/basic/client'
import CorpSelectForm from "@/views/components/corp/CorpSelectForm"

export default {
  name: 'ClientAdd',
  components: {
    CorpSelectForm
  },
  data() {
    return {
      labelCol: {
        span: 5
      },
      wrapperCol: {
        span: 19
      },
      form: this.$form.createForm(this),
      loading: false,
      localVisible: false
    }
  },
  methods: {
    close() {
      this.localVisible = false
      this.$emit('handleOk')
    },
    open() {
      this.localVisible = true
    },
    handleOk() {
      const {form: {validateFields}} = this
      validateFields((err, values) => {
        if (!err) {
          this.loading = true
          saveClient(values).then(res => {
            this.$notification.success({
              message: '成功',
              description: `网点保存成功`
            })
            this.close()
          }).catch(err => {
            console.log('saveClient catch ', err)
          }).finally(() => {
            this.loading = false
          })
        }
      })
    }
  }
}
</script>
