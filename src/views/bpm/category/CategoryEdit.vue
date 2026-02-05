<template>
  <div>
    <a-modal
      title="流程分类新增"
      style="top: 50px;"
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
              label="分类名称"
            >
              <a-input
                placeholder="请输入分类名称"
                v-decorator="[
              'name',
              {rules: [{ required: true, message: '请输入分类名称'}]}
            ]" />
            </a-form-item>
          </a-col>
        </a-row>
        <a-row class="form-row" :gutter="8">
          <a-col :span="24">
            <a-form-item
              :labelCol="labelCol"
              :wrapperCol="wrapperCol"
              label="父级分类"
            >
              <a-tree-select
                :dropdownStyle="{ maxHeight: '400px', overflow: 'auto' }"
                allowClear
                treeDefaultExpandAll
                :treeData="treeData"
                treeNodeLabelProp="label"
                treeNodeFilterProp="label"
                v-decorator="[
                'parentCategoryId',
                {rules: [{ required: true, message: '请选择父级分类' }]}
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
              label="排序号码">
              <a-input-number :min="1" style="width: 100%" v-decorator="['sortNumber', {rules: [{ required: true, message: '请输入排序号' }]}]" />
            </a-form-item>
          </a-col>
        </a-row>
      </a-form>
    </a-modal>
  </div>
</template>

<script>
import pick from 'lodash.pick'
import { getProcessCategoryById, updateProcessCategory, listProcessCategoryTreeSelect } from '@/api/bpm/category'

export default {
  name: 'CategoryEdit',
  data () {
    return {
      labelCol: {
        span: 5
      },
      wrapperCol: {
        span: 19
      },
      form: this.$form.createForm(this),
      categoryId: '',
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
    open(id) {
      this.localVisible = true
      this.loadCategoryTree()
      this.loadEditInfo(id)
    },
    handleOk () {
      const { form: { validateFields } } = this
      validateFields((err, values) => {
        if (!err) {
          this.loading = true
          updateProcessCategory(Object.assign({categoryId: this.categoryId}, values)).then(res => {
            this.$notification.success({
              message: '成功',
              description: '流程类型修改成功'
            })
            this.close()
          }).catch(err => {
            console.log('updateProcessCategory catch ', err)
          }).finally(() => {
            this.loading = false
          })
        }
      })
    },
    loadCategoryTree () {
      listProcessCategoryTreeSelect().then(res => {
        this.treeData = [{
          value: '0',
          label: '根分类',
          parentId: '00',
          children: res.data
        }];
      }).catch(err => {
        console.log('listProcessCategoryTreeSelect catch ', err)
      })
    },
    loadEditInfo (categoryId) {
      const { form } = this
      getProcessCategoryById(categoryId).then(res => {
        this.categoryId = res.data.categoryId
        const formData = pick(res.data, ['name', 'parentCategoryId', 'sortNumber'])
        form.setFieldsValue(formData)
      }).catch(err => {
        console.log('getProcessCategoryById catch ', err)
      })
    }
  }
}
</script>
