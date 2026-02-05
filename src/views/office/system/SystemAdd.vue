<template>
  <div>
    <a-modal
      title="制度新建"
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
import { saveSystem } from '@/api/office/system'
import { attachsToString } from '@/utils/util'
import { addressToSign } from '@/utils/richTextUtils'

export default {
  name: 'SystemAdd',
  components: {
    QuillEditor
  },
  data () {
    return {
      form: this.$form.createForm(this),
      treeData: [],
      loading: false,
      localVisible: false
    }
  },
  methods: {
    close() {
      this.localVisible = false
      this.$emit('handleOk')
    },
    open() {
      this.localVisible = true
      this.loadBasicData()
    },
    handleOk() {
      const {
        form: { validateFields }
      } = this
      validateFields((err, values) => {
        if (!err) {
          this.loading = true;
          values.content = addressToSign(values.content);
          saveSystem(values).then(res => {
            this.$notification.success({
              message: '成功',
              description: `提交成功`
            })
            this.close()
          }).catch(err => {
            console.log('saveSystem catch ', err)
          }).finally(() => {
            this.loading = false
          })
        }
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