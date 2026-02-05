<template>
  <div>
    <a-modal
      title="流程定义新增"
      style="top: 50px;"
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
              label="流程分类">
              <a-tree-select
                :dropdownStyle="{ maxHeight: '400px', overflow: 'auto' }"
                allowClear
                treeDefaultExpandAll
                :treeData="treeData"
                treeNodeLabelProp="title"
                v-decorator="[
                'categoryId',
                {rules: [{ required: true, message: '请选择流程分类' }]}
              ]"
              />
            </a-form-item>
          </a-col>
        </a-row>
        <a-row class="form-row" :gutter="8">
          <a-col :span="24">
            <a-form-item
              :labelCol="labelCol"
              :wrapperCol="wrapperCol"
              label="流程定义key"
            >
              <a-input
                placeholder="请输入流程定义key"
                v-decorator="[
              'modelKey',
              {rules: [{ required: true, message: '请输入流程定义key', whitespace: true}]}
            ]" />
            </a-form-item>
          </a-col>
        </a-row>
        <a-row class="form-row" :gutter="8">
          <a-col :span="24">
            <a-form-item
              :labelCol="labelCol"
              :wrapperCol="wrapperCol"
              label="流程名称"
            >
              <a-input
                placeholder="请输入类型名称"
                v-decorator="[
              'name',
              {rules: [{ required: true, message: '请输入类型名称', whitespace: true}]}
            ]" />
            </a-form-item>
          </a-col>
        </a-row>
      </a-form>
    </a-modal>
  </div>
</template>

<script>
import { listProcessCategoryTreeSelect } from '@/api/bpm/category'
import { saveProcessModel } from '@/api/bpm/processmodel'

export default {
  name: 'ProcessDefinitionAdd',
  data () {
    return {
      labelCol: {
        span: 5
      },
      wrapperCol: {
        span: 19
      },
      form: this.$form.createForm(this),
      treeData: [],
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
      this.loadCategoryTree()
    },
    handleOk () {
      const { form: { validateFields } } = this
      validateFields((err, values) => {
        if (!err) {
          this.loading = true
          saveProcessModel(values).then(res => {
            this.$notification.success({
              message: '成功',
              description: `流程定义保存成功`
            })
            this.close()
          }).catch(err => {
            console.log('saveProcessModel catch ', err)
          }).finally(() => {
            this.loading = false
          })
        }
      })
    },
    loadCategoryTree () {
      listProcessCategoryTreeSelect().then(res => {
        this.treeData = res.data
      }).catch(err => {
        console.log('listProcessCategoryTreeSelect catch ', err)
      })
    }
  }
}
</script>
