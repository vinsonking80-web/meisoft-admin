<template>
  <div>
    <a-modal
      title="车长编辑"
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
              label="车长"
            >
              <a-input
                placeholder="请输入车长"
                v-decorator="[
              'lengthName',
              {rules: [{ required: true, message: '请输入车长'}]}
            ]" />
            </a-form-item>
          </a-col>
        </a-row>
      </a-form>
    </a-modal>
  </div>
</template>

<script>
import { getCarLengthById, updateCarLength } from '@/api/basic/carlength'
import pick from 'lodash.pick'

export default {
  name: 'CarLengthEdit',
  data () {
    return {
      labelCol: {
        span: 5
      },
      wrapperCol: {
        span: 19
      },
      form: this.$form.createForm(this),
      lengthId: '',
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
          values.lengthId = this.lengthId
          updateCarLength(values).then(res => {
            this.$notification.success({
              message: '成功',
              description: `车长修改成功`
            })
            this.close()
          }).catch(err => {
            console.log('updateCarLength catch ', err)
          }).finally(() => {
            this.loading = false
          })
        }
      })
    },
    loadEditInfo (lengthId) {
      const { form } = this
      getCarLengthById(lengthId).then(res => {
        const formData = pick(res.data, ['lengthName'])
        form.setFieldsValue(formData)
        this.lengthId = res.data.lengthId
      }).catch(err => {
        console.log('getCarLengthById catch ', err)
      })
    }
  }
}
</script>
