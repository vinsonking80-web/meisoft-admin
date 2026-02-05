<template>
  <div>
    <a-modal
      title="订单类型编辑"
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
              label="订单类型"
            >
              <a-input
                placeholder="请输入订单类型"
                v-decorator="[
              'ordertypeName',
              {rules: [{ required: true, message: '请输入订单类型'}]}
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
import { getOrdertypeById, updateOrdertype } from '@/api/basic/ordertype'

export default {
  name: 'OrdertypeEdit',
  data () {
    return {
      labelCol: {
        span: 5
      },
      wrapperCol: {
        span: 19
      },
      form: this.$form.createForm(this),
      ordertypeId: '',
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
          const did = {
            ordertypeId: this.ordertypeId
          }
          const dictJson = Object.assign(did, values);
          updateOrdertype(dictJson).then(res => {
            this.$notification.success({
              message: '成功',
              description: `订单类型修改成功`
            })
            this.close()
          }).catch(err => {
            console.log('updateOrdertype catch ', err)
          }).finally(() => {
            this.loading = false
          })
        }
      })
    },
    loadEditInfo (ordertypeId) {
      const { form } = this
      getOrdertypeById(ordertypeId).then(res => {
        const formData = pick(res.data, ['ordertypeName'])
        form.setFieldsValue(formData)
        this.ordertypeId = res.data.ordertypeId
      }).catch(err => {
        console.log('getOrdertypeById catch ', err)
      })
    }
  }
}
</script>
