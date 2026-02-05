<template>
  <div>
  <a-modal
    title="部门新增"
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
            label="上级部门"
          >
            <a-tree-select
              placeholder="请选择"
              :dropdownStyle="{ maxHeight: '200px', overflow: 'auto' }"
              allowClear
              treeDefaultExpandAll
              :treeData="treeData"
              treeNodeLabelProp="label"
              treeNodeFilterProp="label"
              showSearch
              v-decorator="['parentOrganId', {rules: [{ required: false, message: '请选择上级部门' }]}]"
            >
            </a-tree-select>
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
            <a-input style="width: 100%" placeholder="请输入" v-decorator="['organName', {rules: [{ required: true, message: '请输入组织名称' }]}]" />
          </a-form-item>
        </a-col>
      </a-row>
      <a-row class="form-row" :gutter="8">
        <a-col :span="24">
            <a-form-item
              :labelCol="labelCol"
              :wrapperCol="wrapperCol"
              label="排序号码"
            >
            <a-input style="width: 100%" placeholder="请输入" v-decorator="['sortNumber', {rules: [{ required: true, message: '请输入排序号' }]}]" />
          </a-form-item>
        </a-col>
      </a-row>
    </a-form>
  </a-modal>
  </div>
</template>

<script>

import { listOrganTreeSelect, saveOrgan } from '@/api/iam/organ'
import { mapGetters } from 'vuex'

export default {
  name: 'OrganAdd',
  data () {
    return {
      form: this.$form.createForm(this),
      treeData: [],
      loading: false,
      localVisible: false,
      labelCol: {
        span: 4
      },
      wrapperCol: {
        span: 20
      },
    }
  },
  computed: {
    ...mapGetters(['organTypeOpts'])
  },
  methods: {
    close () {
      this.localVisible = false
      this.$emit('handleOk')
    },
    open() {
      this.localVisible = true
      this.loadOrganTree()
    },
    handleOk () {
      const { form: { validateFields } } = this
      validateFields((err, values) => {
        if (!err) {
          this.loading = true;
          saveOrgan(values).then(res => {
            this.$notification.success({
              message: '成功',
              description: `组织保存成功`
            })
            this.close()
          }).catch(err => {
            console.log('saveCorp catch ', err)
          }).finally(() => {
            this.loading = false
          })
        }
      });
    },
    loadOrganTree () {
      listOrganTreeSelect().then(res => {
        this.treeData = res.data
      }).catch(err => {
        console.log('listOrganTreeSelect catch ', err)
      })
    }
  }
}
</script>
