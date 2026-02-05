<template>
  <div>
    <a-modal
      title="计量单位新建"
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
              label="单位名称"
            >
              <a-input
                placeholder="请输入单位名称"
                v-decorator="[
              'unitName',
              {rules: [{ required: true, message: '请输入单位名称'}]}
            ]" />
            </a-form-item>
          </a-col>
        </a-row>
      </a-form>
    </a-modal>
  </div>
</template>

<script>
import { saveUnit } from '@/api/basic/unit'

export default {
  name: 'UnitAdd',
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
          saveUnit(values).then(res => {
            this.$notification.success({
              message: '成功',
              description: `单位名称保存成功`
            })
            this.close()
          }).catch(err => {
            console.log('saveUnit catch ', err)
          }).finally(() => {
            this.loading = false
          })
        }
      })
    }
  }
}
</script>
