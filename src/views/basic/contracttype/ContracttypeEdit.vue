<template>
  <div>
    <a-modal
      title="合同类型编辑"
      style="top: 100px;"
      :width="600"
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
              label="类型名称"
            >
              <a-input
                placeholder="请输入类型名称"
                v-decorator="[
              'contracttypeName',
              {rules: [{ required: true, message: '请输入类型名称'}]}
            ]" />
            </a-form-item>
          </a-col>
        </a-row>

        <a-row class="form-row" :gutter="8">
          <a-col :span="24">
            <a-form-item
              :labelCol="labelCol"
              :wrapperCol="wrapperCol"
              label="类型描述"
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
import { getContracttypeById, updateContracttype } from '@/api/basic/contracttype'

export default {
  name: 'ContracttypeEdit',
  components: {
  },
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
      contracttypeId: '',
      loading: false,
      localVisible: false
    }
  },
  methods: {
    close() {
      this.localVisible = false
      this.$emit('handleOk')
    },
    open(id) {
      this.localVisible = true
      this.loadEditInfo(id)
    },
    handleOk() {
      const { form: { validateFields } } = this
      validateFields((err, values) => {
        if (!err) {
          this.loading = true
          const did = {
            contracttypeId: this.contracttypeId
          }
          const dictJson = Object.assign(did, values);
          updateContracttype(dictJson).then(res => {
            this.$notification.success({
              message: '成功',
              description: `合同类型修改成功`
            })
            this.close()
          }).catch(err => {
            console.log('updateContracttype catch ', err)
          }).finally(() => {
            this.loading = false
          })
        }
      })
    },
    loadEditInfo(contracttypeId) {
      const {form} = this
      getContracttypeById(contracttypeId).then(res => {
        const formData = pick(res.data, ['contracttypeName','descr'])
        form.setFieldsValue(formData)
        this.contracttypeId = res.data.contracttypeId
      }).catch(err => {
        console.log('getContracttypeById catch ', err)
      })
    }
  }
}
</script>
