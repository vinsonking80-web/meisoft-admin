<template>
  <div>
    <a-modal
      title="跳转类型新增"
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
              label="跳转类型"
            >
              <a-input
                placeholder="请输入跳转类型"
                v-decorator="[
              'jumpName',
              {rules: [{ required: true, message: '请输入跳转类型'}]}
            ]" />
            </a-form-item>
          </a-col>
        </a-row>
      </a-form>
    </a-modal>
  </div>
</template>

<script>
import { saveJumptype } from '@/api/basic/jumptype'

export default {
  name: 'JumptypeAdd',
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
          saveJumptype(values).then(res => {
            this.$notification.success({
              message: '成功',
              description: `跳转类型保存成功`
            })
            this.close()
          }).catch(err => {
            console.log('saveJumptype catch ', err)
          }).finally(() => {
            this.loading = false
          })
        }
      })
    }
  }
}
</script>
