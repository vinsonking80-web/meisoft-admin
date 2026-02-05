<template>
  <div>
    <a-modal
      title="装货方式编辑"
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
              label="装货方式"
            >
              <a-input
                placeholder="请输入装货方式"
                v-decorator="[
              'loadstyleName',
              {rules: [{ required: true, message: '请输入装货方式'}]}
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
import { getLoadStyleById, updateLoadStyle } from '@/api/basic/loadstyle'

export default {
  name: 'LoadStyleEdit',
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
      loadstyleId: '',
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
            loadstyleId: this.loadstyleId
          }
          const dictJson = Object.assign(did, values);
          updateLoadStyle(dictJson).then(res => {
            this.$notification.success({
              message: '成功',
              description: `装货方式修改成功`
            })
            this.close()
          }).catch(err => {
            console.log('updateLoadStyle catch ', err)
          }).finally(() => {
            this.loading = false
          })
        }
      })
    },
    loadEditInfo (loadstyleId) {
      const { form } = this
      getLoadStyleById(loadstyleId).then(res => {
        const formData = pick(res.data, ['loadstyleName'])
        form.setFieldsValue(formData)
        this.loadstyleId = res.data.loadstyleId
      }).catch(err => {
        console.log('getLoadStyleById catch ', err)
      })
    }
  }
}
</script>
