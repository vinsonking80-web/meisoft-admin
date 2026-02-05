<template>
  <div>
    <a-modal
      title="企业类型编辑"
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
              label="企业类型">
              <a-input placeholder="请输入企业类型" v-decorator="['typeName',{rules: [{ required: true, message: '请输入企业类型'}]}]" />
            </a-form-item>
          </a-col>
        </a-row>
      </a-form>
    </a-modal>
  </div>
</template>

<script>
import pick from 'lodash.pick'
import { getCorpTypeById, updateCorpType } from '@/api/basic/corptype'

export default {
  name: 'CorpTypeEdit',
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
          updateCorpType(values).then(res => {
            this.$notification.success({
              message: '成功',
              description: `企业类型修改成功`
            })
            this.close()
          }).catch(err => {
            console.log('updateCorpType catch ', err)
          }).finally(() => {
            this.loading = false
          })
        }
      })
    },
    loadEditInfo (typeId) {
      const { form } = this
      getCorpTypeById(typeId).then(res => {
        const formData = pick(res.data, ['typeName'])
        form.setFieldsValue(formData)
        this.typeId = res.data.typeId
      }).catch(err => {
        console.log('getCorpTypeById catch ', err)
      })
    }
  }
}
</script>
