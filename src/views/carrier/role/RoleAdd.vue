<template>
  <div>
    <a-modal
      title="角色新增"
      style="top: 50px;"
      :width="500"
      :destroyOnClose="true"
      :confirm-loading="loading"
      v-model="localVisible"
      @ok="handleOk">
      <a-form :form="form" class="form">
        <a-form-item
          :labelCol="labelCol"
          :wrapperCol="wrapperCol"
          label="角色编码"
        >
          <a-input style="width: 100%" v-decorator="['roleCode', {rules: [{ required: true, message: '请输入角色编码' }]}]" />
        </a-form-item>
        <a-form-item
          :labelCol="labelCol"
          :wrapperCol="wrapperCol"
          label="角色名称"
        >
          <a-input style="width: 100%" v-decorator="['roleName', {rules: [{ required: true, message: '请输入角色名称' }]}]" />
        </a-form-item>
        <a-form-item
          :labelCol="labelCol"
          :wrapperCol="wrapperCol"
          label="角色描述"
        >
          <a-textarea rows="2" v-decorator="['descr', {rules: [{ required: false, message: '请输入描述' }]}]" />
        </a-form-item>
      </a-form>
    </a-modal>
  </div>
</template>

<script>
import { saveRole } from '@/api/carrier/role'

export default {
  name: 'RoleAdd',
  data () {
    return {
      labelCol: {
        span: 4
      },
      wrapperCol: {
        span: 20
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
          saveRole(values).then(res => {
            this.$notification.success({
              message: '成功',
              description: `角色保存成功`
            })
            this.close()
          }).catch(err => {
            console.log('saveRole catch ', err)
          }).finally(() => {
            this.loading = false
          })
        }
      })
    }
  }
}
</script>
