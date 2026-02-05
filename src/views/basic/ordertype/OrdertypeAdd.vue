<template>
  <div>
    <a-modal
      title="订单类型新建"
      style="top: 100px;"
      :width="500"
      :destroyOnClose="true"
      :confirm-loading="loading"
      v-model="localVisible"
      @ok="handleOk">
      <a-form :form="form" class="form">
        <a-row class="form-row" :gutter="8">
          <a-col :span="24">
            <a-form-item
              :labelCol="labelCol"
              :wrapperCol="wrapperCol"
              label="订单类型"
            >
              <a-input
                placeholder="请输入订单类型"
                v-decorator="[
              'ordertypeName',
              {rules: [{ required: true, message: '请输入订单类型'}]}
            ]" />
            </a-form-item>
          </a-col>
        </a-row>
      </a-form>
    </a-modal>
  </div>
</template>

<script>
import { saveOrdertype } from '@/api/basic/ordertype'

export default {
  name: 'OrdertypeAdd',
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
      localVisible: false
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
          saveOrdertype(values).then(res => {
            this.$notification.success({
              message: '成功',
              description: `订单类型保存成功`
            })
            this.close()
          }).catch(err => {
            console.log('saveOrdertype catch ', err)
          }).finally(() => {
            this.loading = false
          })
        }
      })
    }
  }
}
</script>
