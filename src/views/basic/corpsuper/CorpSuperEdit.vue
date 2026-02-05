<template>
  <div>
    <a-modal
      title="上游客户编辑"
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
              label="上游客户"
            >
              <a-input-search
                placeholder="请选择上游客户"
                readOnly
                @search="handleCorpSuperSearch"
                v-decorator="[
                'corpSuperName',
                {rules: [{ required: true, message: '请选择上游客户'}]}]"
              />
            </a-form-item>
          </a-col>
        </a-row>
      </a-form>
    </a-modal>
    <corp-select-list ref="corpSelect" @change="handleCorpChange"/>
  </div>
</template>

<script>
import pick from 'lodash.pick'
import { getCorpSuperById, updateCorpSuper } from '@/api/basic/corpsuper'
import CorpSelectList from "../../components/corp/CorpSelectList"

export default {
  name: 'CorpSuperEdit',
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
      corpSuperId: '',
      isSuper: false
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
          values.superId = this.superId
          values.corpId = this.corpId
          values.corpSuperId = this.corpSuperId
          updateCorpSuper(values).then(res => {
            this.$notification.success({
              message: '成功',
              description: `上游客户修改成功`
            })
            this.close()
          }).catch(err => {
            console.log('updateCorpSuper catch ', err)
          }).finally(() => {
            this.loading = false
          })
        }
      })
    },
    loadEditInfo (superId) {
      const { form } = this
      getCorpSuperById(superId).then(res => {
        const formData = pick(res.data, ['corpName', 'corpSuperName'])
        form.setFieldsValue(formData)
        this.superId = res.data.superId
        this.corpId = res.data.corpId
        this.corpSuperId = res.data.corpSuperId
      }).catch(err => {
        console.log('getCorpSuperById catch ', err)
      })
    },
    handleCorpSearch() {
      this.$refs.corpSelect.open()
      this.isSuper = false
    },
    handleCorpSuperSearch() {
      this.$refs.corpSelect.open()
      this.isSuper = true
    },
    handleCorpChange(selectedRows) {
      const { form } = this
      if (!this.isSuper) {
        this.corpId = selectedRows[0].corpId
        form.setFieldsValue({corpName: selectedRows[0].corpName})
      } else {
        this.corpSuperId = selectedRows[0].corpId
        form.setFieldsValue({corpSuperName: selectedRows[0].corpName})
      }
    }
  }
}
</script>
