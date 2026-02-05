<template>
  <div>
    <a-modal
      title="货物名称新建"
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
              label="货物名称"
            >
              <a-input
                placeholder="请输入货物名称"
                v-decorator="[
              'goodsName',
              {rules: [{ required: true, message: '请输入货物名称'}]}
            ]" />
            </a-form-item>
          </a-col>
        </a-row>
        <a-row class="form-row" :gutter="8">
          <a-col :span="24">
            <a-form-item
              :labelCol="labelCol"
              :wrapperCol="wrapperCol"
              label="排序序号"
            >
              <a-input
                placeholder="请输入排序序号"
                v-decorator="[
              'seqnum',
              {rules: [{ required: true, message: '请输入排序序号'}]}
            ]" />
            </a-form-item>
          </a-col>
        </a-row>
      </a-form>
    </a-modal>
  </div>
</template>

<script>
import { saveGoods } from '@/api/basic/goods'

export default {
  name: 'GoodsAdd',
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
          saveGoods(values).then(res => {
            this.$notification.success({
              message: '成功',
              description: `货物名称保存成功`
            })
            this.close()
          }).catch(err => {
            console.log('saveGoods catch ', err)
          }).finally(() => {
            this.loading = false
          })
        }
      })
    }
  }
}
</script>
