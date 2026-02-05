<template>
  <div>
    <a-modal
      title="制度编辑"
      style="top: 100px;"
      :width="600"
      :destroyOnClose="true"
      :confirm-loading="loading"
      v-model="localVisible"
      @ok="handleOk">
      <a-form :form="form" class="form">

        <a-row class="form-row" :gutter="8">
          <a-col :md="8" :sm="24">
            <a-form-item
              :labelCol="labelCol"
              :wrapperCol="wrapperCol"
              label="所属部门">
              <a-tree-select
                :dropdownStyle="{ maxHeight: '400px', overflow: 'auto' }"
                allowClear
                treeDefaultExpandAll
                :treeData="treeData"
                treeNodeLabelProp="title"
                v-decorator="['organId',{rules: [{ required: true, message: '请选择所属机构' }]}]">
              </a-tree-select>
            </a-form-item>
          </a-col>
        </a-row>
        <a-row class="form-row" :gutter="8">
        <a-col :md="8" :sm="24">
          <a-form-item
            :labelCol="labelCol"
            :wrapperCol="wrapperCol"
            label="制度标题">
            <a-input
              style="width: 100%"
              placeholder="请输入"
              v-decorator="['title', {rules: [{ required: true, message: '请输入制度标题' }]}]"
            />
          </a-form-item>
        </a-col>
        </a-row>
        <a-row class="form-row" :gutter="8">
        <a-col :md="24" :sm="24">
          <a-form-item
            :labelCol="labelCol"
            :wrapperCol="wrapperCol"
            label="制度内容">
            <quill-editor v-decorator="['content']" />
          </a-form-item>
        </a-col>
      </a-row>
    </a-form>
    </a-modal>
  </div>
</template>

<script>

import QuillEditor from '@/components/Editor/QuillEditor'
import { listOrganTreeSelect } from '@/api/iam/organ'
import { updateSystem, getSystemById } from '@/api/office/system'
import { attachsToString, attachsToJson } from '@/utils/util'
import { addressToSign, signToAddress } from '@/utils/richTextUtils'
import { pick } from '@/utils/util'

export default {
  name: 'SystemEdit',
  components: {
    QuillEditor
  },
  data () {
    return {
      form: this.$form.createForm(this),
      loading: false,
      localVisible: false,
      treeData: [],
      systemId: ''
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
      this.loadBasicData()
    },
    handleOk() {
      const { form: { validateFields } } = this
      validateFields((err, values) => {
        if (!err) {
          this.loading = true;
          values.systemId = this.systemId;
          values.content = addressToSign(values.content);
          updateSystem(values).then(res => {
            this.$notification.success({
              message: '成功',
              description: `提交成功`
            })
            this.close()
          }).catch(err => {
            console.log('updateSystem catch ', err)
          }).finally(() => {
            this.loading = false
          })
        }
      })
    },
    loadEditInfo(systemId) {
      const {form} = this
      getSystemById(systemId).then(res => {
        const formData = pick(res.data, ['organId','title','content'])
        form.setFieldsValue(formData)
        this.systemId = res.data.systemId
      }).catch(err => {
        console.log('getSystemById catch ', err)
      })
    },
    loadBasicData () {
      listOrganTreeSelect().then(res => {
        this.treeData = res.data
      }).catch(err => {
        console.log('listOrganTreeSelect catch ', err)
      })
    }
  }
}
</script>