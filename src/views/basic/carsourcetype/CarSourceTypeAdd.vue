<template>
  <div>
    <a-modal
      title="车源类型新建"
      style="top: 50px;"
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
              label="车源类型"
            >
              <a-input
                placeholder="请输入车源类型"
                v-decorator="[
              'typeName',
              {rules: [{ required: true, message: '请输入车源类型'}]}
            ]" />
            </a-form-item>
          </a-col>
        </a-row>
      </a-form>
    </a-modal>
  </div>
</template>

<script>
import { saveCarSourceType } from '@/api/basic/carsourcetype'

export default {
  name: 'CarSourceTypeAdd',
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
          saveCarSourceType(values).then(res => {
            this.$notification.success({
              message: '成功',
              description: `车源类型保存成功`
            })
            this.loading = false
            this.handleGoBack()
          }).catch(err => {
            this.loading = false
            console.log('saveCarSourceType catch ', err)
          })
        }
      })
    }
  }
}
</script>
