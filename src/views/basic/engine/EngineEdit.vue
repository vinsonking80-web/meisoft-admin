<template>
  <div>
    <a-modal
      title="发动机编辑"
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
              label="发动机"
            >
              <a-input
                placeholder="请输入发动机"
                v-decorator="[
              'engineName',
              {rules: [{ required: true, message: '请输入发动机'}]}
            ]" />
            </a-form-item>
          </a-col>
        </a-row>
        <a-row class="form-row" :gutter="8">
          <a-col :span="24">
            <a-form-item
              :labelCol="labelCol"
              :wrapperCol="wrapperCol"
              label="字母序号"
            >
              <a-input
                placeholder="请输入字母序号"
                v-decorator="[
              'seq',
              {rules: [{ required: true, message: '请输入字母序号'}]}
            ]" />
            </a-form-item>
          </a-col>
        </a-row>
      </a-form>
    </a-modal>
  </div>
</template>

<script>
import { getEngineById, updateEngine } from '@/api/basic/engine'
import pick from 'lodash.pick'

export default {
  name: 'EngineEdit',
  data () {
    return {
      labelCol: {
        span: 5
      },
      wrapperCol: {
        span: 19
      },
      form: this.$form.createForm(this),
      engineId: '',
      loading: false,
      localVisible: false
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
          values.engineId = this.engineId
          updateEngine(values).then(res => {
            this.$notification.success({
              message: '成功',
              description: `发动机修改成功`
            })
            this.close()
          }).catch(err => {
            console.log('updateEngine catch ', err)
          }).finally(() => {
            this.loading = false
          })
        }
      })
    },
    loadEditInfo (engineId) {
      const { form } = this
      getEngineById(engineId).then(res => {
        const formData = pick(res.data, ['engineName','seq'])
        form.setFieldsValue(formData)
        this.engineId = res.data.engineId
      }).catch(err => {
        console.log('getEngineById catch ', err)
      })
    }
  }
}
</script>
