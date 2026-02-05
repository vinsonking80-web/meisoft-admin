<template>
  <div>
    <a-modal
      title="记事本编辑"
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
              label="类型"
            >
              <a-select v-decorator="['notepadtypeId', {rules: [{ required: true, message: '请选择类型' }]}]" placeholder="请选择类型">
                <a-select-option v-for="notes in notepadtypes" :key="notes.notepadtypeId">{{notes.notepadtypeName}}</a-select-option>
              </a-select>
            </a-form-item>
          </a-col>
        </a-row>
        <a-row class="form-row" :gutter="8">
        <a-col :md="8" :sm="24">
          <a-form-item
            :labelCol="labelCol"
            :wrapperCol="wrapperCol"
            label="标题">
            <a-input
              style="width: 100%"
              placeholder="请输入"
              v-decorator="['title', {rules: [{ required: true, message: '请输入标题' }]}]"
            />
          </a-form-item>
        </a-col>
        </a-row>
        <a-row class="form-row" :gutter="8">
        <a-col :md="24" :sm="24">
          <a-form-item
            :labelCol="labelCol"
            :wrapperCol="wrapperCol"
            label="内容">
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
import { updateNotebook, getNotebookById } from '@/api/office/notebook'
import { attachsToString, attachsToJson } from '@/utils/util'
import { addressToSign, signToAddress } from '@/utils/richTextUtils'
import { listNotepadtypeAll } from '@/api/basic/notepadtype'
import { pick } from '@/utils/util'

export default {
  name: 'NotebookEdit',
  components: {
    QuillEditor
  },
  data () {
    return {
      form: this.$form.createForm(this),
      loading: false,
      localVisible: false,
      treeData: [],
      notepadtypes:[],
      noteId: ''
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
          values.noteId = this.noteId;
          values.content = addressToSign(values.content);
          updateNotebook(values).then(res => {
            this.$notification.success({
              message: '成功',
              description: `提交成功`
            })
            this.close()
          }).catch(err => {
            console.log('updateNotebook catch ', err)
          }).finally(() => {
            this.loading = false
          })
        }
      })
    },
    loadEditInfo(noteId) {
      const {form} = this
      getNotebookById(noteId).then(res => {
        const formData = pick(res.data, ['organId','notepadtypeId','title','content'])
        form.setFieldsValue(formData)
        this.noteId = res.data.noteId
      }).catch(err => {
        console.log('getNotebookById catch ', err)
      })
    },
    loadBasicData () {
      listNotepadtypeAll().then(res => {
        this.notepadtypes = res.data
      }).catch(err => {
        console.log('listNotepadtypeAll catch ', err)
      })

      listOrganTreeSelect().then(res => {
        this.treeData = res.data
      }).catch(err => {
        console.log('listOrganTreeSelect catch ', err)
      })
    }
  }
}
</script>