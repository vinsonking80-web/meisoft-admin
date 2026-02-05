<template>
  <div>
    <a-modal
      title="车辆轴数编辑"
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
              label="车辆轴数"
            >
              <a-input
                placeholder="请输入车辆轴数"
                v-decorator="[
              'axisName',
              {rules: [{ required: true, message: '请输入车辆轴数'}]}
            ]" />
            </a-form-item>
          </a-col>
        </a-row>
      </a-form>
    </a-modal>
  </div>
</template>

<script>
import { getAxisById, updateAxis } from '@/api/basic/axis'
import pick from 'lodash.pick'

export default {
  name: 'AxisEdit',
  data () {
    return {
      labelCol: {
        span: 5
      },
      wrapperCol: {
        span: 19
      },
      form: this.$form.createForm(this),
      axisId: '',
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
          values.axisId = this.axisId
          updateAxis(values).then(res => {
            this.$notification.success({
              message: '成功',
              description: `车型修改成功`
            })
            this.close()
          }).catch(err => {
            console.log('updateAxis catch ', err)
          }).finally(() => {
            this.loading = false
          })
        }
      })
    },
    loadEditInfo (axisId) {
      const { form } = this
      getAxisById(axisId).then(res => {
        const formData = pick(res.data, ['axisName'])
        form.setFieldsValue(formData)
        this.axisId = res.data.axisId
      }).catch(err => {
        console.log('getAxisById catch ', err)
      })
    }
  }
}
</script>
