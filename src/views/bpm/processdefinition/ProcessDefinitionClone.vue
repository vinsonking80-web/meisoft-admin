<template>
  <div>
    <a-modal
      title="流程定义克隆"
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
                treeNodeLabelProp="label"
                treeNodeFilterProp="label"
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
              label="流程定义Key"
            >
              <a-input
                placeholder="请输入流程定义Key"
                v-decorator="[
                'modelKey',
                {rules: [{ required: true, message: '请输入流程定义Key', whitespace: true}]}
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
                placeholder="请输入流程名称"
                v-decorator="[
                'name',
                {rules: [{ required: true, message: '请输入流程名称', whitespace: true}]}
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
import moment from 'moment'
import { listProcessCategoryTreeSelect } from '@/api/bpm/category'
import { getProcessModelById, cloneProcessModel } from '@/api/bpm/processmodel'

export default {
  name: 'ProcessDefinitionClone',
  data () {
    return {
      labelCol: {
        span: 5
      },
      wrapperCol: {
        span: 19
      },
      form: this.$form.createForm(this),
      referenceId: '',
      modelKey: '',
      treeData: [],
      loading: false,
      localVisible: false
    };
  },
  methods: {
    moment,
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
          values.referenceId = this.referenceId;
          cloneProcessModel(values).then(res => {
            this.$notification.success({
              message: '成功',
              description: '流程克隆成功'
            });
            this.close();
          }).catch(err => {
            console.log('cloneProcessModel catch ', err);
          }).finally(() => {
            this.loading = false
          })
        }
      });
    },
    loadCategoryTree () {
      listProcessCategoryTreeSelect().then(res => {
        this.treeData = res.data;
      }).catch(err => {
        console.log('listProcessCategoryTreeSelect catch ', err);
      });
    },
    loadEditInfo (id) {
      const { form } = this
      getProcessModelById({ modelId: id }).then(res => {
        let suffix = '_clone_' + moment().format('YYMDHm');
        res.data.modelKey = res.data.modelKey + suffix;
        res.data.name = res.data.name + suffix;
        const formData = pick(res.data, ['modelKey', 'name', 'categoryId']);
        form.setFieldsValue(formData);
        this.referenceId = res.data.id;
      }).catch(err => {
        console.log('getProcessModelById catch ', err);
      });
    }
  }
};
</script>
