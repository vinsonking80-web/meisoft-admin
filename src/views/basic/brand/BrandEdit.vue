<template>
  <div>
    <a-modal
      title="车辆品牌编辑"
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
              label="车辆品牌"
            >
              <a-input
                placeholder="请输入车辆品牌"
                v-decorator="[
              'brandName',
              {rules: [{ required: true, message: '请输入车辆品牌'}]}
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
import pick from 'lodash.pick'
import { getBrandById, updateBrand } from '@/api/basic/brand'

export default {
  name: 'BrandEdit',
  data () {
    return {
      labelCol: {
        span: 5
      },
      wrapperCol: {
        span: 19
      },
      form: this.$form.createForm(this),
      brandId: '',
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
          values.brandId = this.brandId
          updateBrand(values).then(res => {
            this.$notification.success({
              message: '成功',
              description: `车型修改成功`
            })
            this.close()
          }).catch(err => {
            console.log('updateBrand catch ', err)
          }).finally(() => {
            this.loading = false
          })
        }
      })
    },
    loadEditInfo (brandId) {
      const { form } = this
      getBrandById(brandId).then(res => {
        const formData = pick(res.data, ['brandName','seq'])
        form.setFieldsValue(formData)
        this.brandId = res.data.brandId
      }).catch(err => {
        console.log('getBrandById catch ', err)
      })
    }
  }
}
</script>
