<template>
  <div>
    <a-modal
      title="角色编辑"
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
          <a-input style="width: 100%" v-decorator="['roleCode', {rules: [{ required: true, message: '请输入角色编码' }]}]" :disabled="true"/>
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
import pick from 'lodash.pick'
import { getRoleById, updateRole } from '@/api/carrier/role'

export default {
  name: 'RoleEdit',
  data () {
    return {
      labelCol: {
        span: 4
      },
      wrapperCol: {
        span: 20
      },
      form: this.$form.createForm(this),
      roleId: 0,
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
          values.roleId = this.roleId
          updateRole(values).then(res => {
            this.$notification.success({
              message: '成功',
              description: `角色修改成功`
            })
            this.close()
          }).catch(err => {
            console.log('updateRole catch ', err)
          }).finally(() => {
            this.loading = false
          })
        }
      })
    },
    loadEditInfo (roleId) {
      const { form } = this
      getRoleById(roleId).then(res => {
        const formData = pick(res.data, ['roleCode', 'roleName', 'descr'])
        this.roleId = res.data.roleId
        form.setFieldsValue(formData)
      })
    }
  }
}
</script>
