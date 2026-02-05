<template>
  <div>
    <a-modal
      title="部门档案编辑"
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
              label="企业名称"
            >
              <a-input-search
                placeholder="请选择企业"
                readOnly
                @search="handleCorpSearch"
                v-decorator="[
                'corpName',
                {rules: [{ required: true, message: '请选择企业'}]}]"
              />
            </a-form-item>
          </a-col>
        </a-row>

        <a-row class="form-row" :gutter="8">
          <a-col :span="24">
            <a-form-item
              :labelCol="labelCol"
              :wrapperCol="wrapperCol"
              label="部门名称"
            >
              <a-input
                placeholder="请输入部门名称"
                v-decorator="[
              'name',
              {rules: [{ required: true, message: '请输入部门名称'}]}
            ]" />
            </a-form-item>
          </a-col>
        </a-row>

        <a-row class="form-row" :gutter="8">
          <a-col :span="24">
            <a-form-item
              :labelCol="labelCol"
              :wrapperCol="wrapperCol"
              label="电话号码"
            >
              <a-input
                placeholder="请输入电话"
                v-decorator="[
              'mobile',
              {rules: [{ required: true, message: '请输入电话'}]}
            ]" />
            </a-form-item>
          </a-col>
        </a-row>

        <a-row class="form-row" :gutter="8">
          <a-col :span="24">
            <a-form-item
              :labelCol="labelCol"
              :wrapperCol="wrapperCol"
              label="详细地址"
            >
              <a-textarea rows="3" v-decorator="['address', {rules: [{ required: false, message: '请输入详细地址' }]}]" />
            </a-form-item>
          </a-col>
          <a-col :span="12">
          </a-col>
        </a-row>
      </a-form>
    </a-modal>
    <corp-select-list ref="corpSelect" @change="handleCorpChange"/>
  </div>
</template>

<script>
import pick from 'lodash.pick'
import CorpSelectList from "../../components/corp/CorpSelectList"
import { getDepartmentById, updateDepartment } from '@/api/basic/deptinfo'

export default {
  name: 'DeptInfoEdit',
  components: {
    CorpSelectList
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
      loading: false,
      localVisible: false,
      corpId: '',
      departmentId: ''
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
          updateDepartment(Object.assign({ corpId: this.corpId, departmentId: this.departmentId}, values)).then(res => {
            this.$notification.success({
              message: '成功',
              description: `部门档案修改成功`
            })
            this.close()
          }).catch(err => {
            console.log('updateDepartment catch ', err)
          }).finally(() => {
            this.loading = false
          })
        }
      })
    },
    loadEditInfo (departmentId) {
      const { form } = this
      getDepartmentById(departmentId).then(res => {
        const formData = pick(res.data, ['corpName', 'name', 'parentDepartmentId', 'mobile', 'address'])
        form.setFieldsValue(formData)
        this.corpId = res.data.corpId
        this.departmentId = res.data.departmentId
      }).catch(err => {
        console.log('getDepartmentById catch ', err)
      })
    },
    handleCorpSearch(value) {
      this.$refs.corpSelect.open()
    },
    handleCorpChange(selectedRows) {
      this.corpId = selectedRows[0].corpId
      const { form } = this
      form.setFieldsValue({corpName: selectedRows[0].corpName})
    }
  }
}
</script>
