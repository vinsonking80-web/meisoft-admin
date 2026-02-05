<template>
  <div>
    <a-modal
      title="拖挂轮轴编辑"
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
              label="拖挂轮轴"
            >
              <a-input
                placeholder="请输入拖挂轮轴"
                v-decorator="[
              'axleName',
              {rules: [{ required: true, message: '请输入拖挂轮轴'}]}
            ]" />
            </a-form-item>
          </a-col>
        </a-row>
      </a-form>
    </a-modal>
  </div>
</template>

<script>
import pick from 'lodash.pick'
import { getAxleById, updateAxle } from '@/api/basic/axle'

export default {
  name: 'AxleEdit',
  data () {
    return {
      labelCol: {
        span: 5
      },
      wrapperCol: {
        span: 19
      },
      form: this.$form.createForm(this),
      axleId: '',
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
          values.axleId = this.axleId
          updateAxle(values).then(res => {
            this.$notification.success({
              message: '成功',
              description: `拖挂轮轴修改成功`
            })
            this.close()
          }).catch(err => {
            console.log('updateAxle catch ', err)
          }).finally(() => {
            this.loading = false
          })
        }
      })
    },
    loadEditInfo (axleId) {
      const { form } = this
      getAxleById(axleId).then(res => {
        const formData = pick(res.data, ['axleName'])
        form.setFieldsValue(formData)
        this.axleId = res.data.axleId
      }).catch(err => {
        console.log('getAxleById catch ', err)
      })
    }
  }
}
</script>
