<template>
  <div>
    <a-modal
      title="车型编辑"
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
              label="车型"
            >
              <a-input
                placeholder="请输入车型"
                v-decorator="[
              'typeName',
              {rules: [{ required: true, message: '请输入车型'}]}
            ]" />
            </a-form-item>
          </a-col>
        </a-row>
      </a-form>
    </a-modal>
  </div>
</template>

<script>
import { getCarTypeById, updateCarType } from '@/api/basic/cartype'
import pick from 'lodash.pick'

export default {
  name: 'CarTypeEdit',
  data () {
    return {
      labelCol: {
        span: 5
      },
      wrapperCol: {
        span: 19
      },
      form: this.$form.createForm(this),
      typeId: '',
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
          values.typeId = this.typeId
          updateCarType(values).then(res => {
            this.$notification.success({
              message: '成功',
              description: `车型修改成功`
            })
            this.close()
          }).catch(err => {
            console.log('updateCarType catch ', err)
          }).finally(() => {
            this.loading = false
          })
        }
      })
    },
    loadEditInfo (typeId) {
      const { form } = this
      getCarTypeById(typeId).then(res => {
        const formData = pick(res.data, ['typeName'])
        form.setFieldsValue(formData)
        this.typeId = res.data.typeId
      }).catch(err => {
        console.log('getCarTypeById catch ', err)
      })
    }
  }
}
</script>
