<template>
  <div>
    <a-modal
      title="车牌颜色编辑"
      style="top: 100px;"
      :width="800"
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
              label="车牌颜色"
            >
              <a-input
                placeholder="请输入车牌颜色"
                v-decorator="[
              'colorName',
              {rules: [{ required: true, message: '请输入车牌颜色'}]}
            ]" />
            </a-form-item>
          </a-col>
        </a-row>
      </a-form>
    </a-modal>
  </div>
</template>

<script>
import { getCarcolorById, updateCarcolor } from '@/api/basic/carcolor'
import pick from 'lodash.pick'

export default {
  name: 'CarcolorEdit',
  data () {
    return {
      labelCol: {
        xs: { span: 24 },
        sm: { span: 5 }
      },
      wrapperCol: {
        xs: { span: 24 },
        sm: { span: 12 }
      },
      buttonCol: {
        wrapperCol: {
          xs: { span: 24 },
          sm: { span: 12, offset: 5 }
        }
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
          updateCarcolor(values).then(res => {
            this.$notification.success({
              message: '成功',
              description: `车牌颜色修改成功`
            })
            this.close()
          }).catch(err => {
            console.log('updateCarcolor catch ', err)
          }).finally(() => {
            this.loading = false
          })
        }
      })
    },
    loadEditInfo (colorId) {
      const { form } = this
      getCarcolorById(colorId).then(res => {
        const formData = pick(res.data, ['colorName'])
        form.setFieldsValue(formData)
        this.colorId = res.data.colorId
      }).catch(err => {
        console.log('getCarcolorById catch ', err)
      })
    }
  }
}
</script>
