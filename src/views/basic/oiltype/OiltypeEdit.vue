<template>
  <div>
    <a-modal
      title="油品编辑"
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
              label="油品名称"
            >
              <a-input
                placeholder="请输入油品名称"
                v-decorator="[
              'oiltypeName',
              {rules: [{ required: true, message: '请输入油品名称'}]}
            ]" />
            </a-form-item>
          </a-col>
        </a-row>

        <a-row class="form-row" :gutter="8">
          <a-col :span="24">
            <a-form-item
              :labelCol="labelCol"
              :wrapperCol="wrapperCol"
              label="油品描述"
            >
              <a-input
                placeholder="请输入描述"
                v-decorator="[
              'descr',
              {rules: [{ required: false, message: '请输入描述'}]}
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
import { getOiltypeById, updateOiltype } from '@/api/basic/oiltype'

export default {
  name: 'OiltypeEdit',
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
      oiltypeId: '',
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
            oiltypeId: this.oiltypeId
          }
          const dictJson = Object.assign(did, values);
          updateOiltype(dictJson).then(res => {
            this.$notification.success({
              message: '成功',
              description: `油品修改成功`
            })
            this.close()
          }).catch(err => {
            console.log('updateOiltype catch ', err)
          }).finally(() => {
            this.loading = false
          })
        }
      })
    },
    loadEditInfo (oiltypeId) {
      const { form } = this
      getOiltypeById(oiltypeId).then(res => {
        const formData = pick(res.data, ['oiltypeName','descr'])
        form.setFieldsValue(formData)
        this.oiltypeId = res.data.oiltypeId
      }).catch(err => {
        console.log('getOiltypeById catch ', err)
      })
    }
  }
}
</script>
