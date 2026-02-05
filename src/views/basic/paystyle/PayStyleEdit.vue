<template>
  <div>
    <a-modal
      title="结算方式编辑"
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
              label="结算方式"
            >
              <a-input
                placeholder="请输入结算方式"
                v-decorator="[
              'paystyleName',
              {rules: [{ required: true, message: '请输入结算方式'}]}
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
import { getPayStyleById, updatePayStyle } from '@/api/basic/paystyle'

export default {
  name: 'PayStyleEdit',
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
      paystyleId: '',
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
            paystyleId: this.paystyleId
          }
          const dictJson = Object.assign(did, values);
          updatePayStyle(dictJson).then(res => {
            this.$notification.success({
              message: '成功',
              description: `结算方式修改成功`
            })
            this.close()
          }).catch(err => {
            console.log('updatePayStyle catch ', err)
          }).finally(() => {
            this.loading = false
          })
        }
      })
    },
    loadEditInfo (paystyleId) {
      const { form } = this
      getPayStyleById(paystyleId).then(res => {
        const formData = pick(res.data, ['paystyleName'])
        form.setFieldsValue(formData)
        this.paystyleId = res.data.paystyleId
      }).catch(err => {
        console.log('getPayStyleById catch ', err)
      })
    }
  }
}
</script>
