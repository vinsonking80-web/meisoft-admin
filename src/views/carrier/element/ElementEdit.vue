<template>
  <div>
    <a-modal
      title="元素编辑"
      style="top: 50px;"
      :width="800"
      :destroyOnClose="true"
      :confirm-loading="loading"
      v-model="localVisible"
      @ok="handleOk">
      <a-form :form="form" class="form">
        <a-row class="form-row" :gutter="8">
          <a-col :span="12">
            <a-form-item
              :labelCol="labelCol"
              :wrapperCol="wrapperCol"
              label="所属页面"
            >
              <a-input-search
                placeholder="请选择所属页面"
                readOnly
                @search="handlePageSearch"
                v-decorator="[
                'pageName',
                {rules: [{ required: true, message: '请选择所属页面'}]}]"
              />
            </a-form-item>
          </a-col>
          <a-col :span="12">
            <a-form-item
              :labelCol="labelCol"
              :wrapperCol="wrapperCol"
              label="元素名称"
            >
              <a-input
                placeholder="请输入元素名称"
                v-decorator="[
              'name',
              {rules: [{ required: true, message: '请输入元素名称'}]}
            ]" />
            </a-form-item>
          </a-col>
        </a-row>
        <a-row class="form-row" :gutter="8">
          <a-col :span="12">
            <a-form-item
              :labelCol="labelCol"
              :wrapperCol="wrapperCol"
              label="元素编码">
              <a-input
                placeholder="请输入元素编码"
                v-decorator="[
              'elementCode',
              {rules: [{ required: true, message: '请输入元素编码'}]}
            ]" />
            </a-form-item>
          </a-col>
          <a-col :span="12">
            <a-form-item
              :labelCol="labelCol"
              :wrapperCol="wrapperCol"
              label="排序号码"
            >
              <a-input-number :min="1" style="width: 100%" v-decorator="['sortNumber', {rules: [{ required: true, message: '请输入排序号' }]}]" />
            </a-form-item>
          </a-col>
        </a-row>

        <a-row class="form-row" :gutter="8">
          <a-col :span="12">
            <a-form-item
              :labelCol="labelCol"
              :wrapperCol="wrapperCol"
              label="描述"
            >
              <a-textarea rows="4" v-decorator="['descr', {rules: [{ required: false, message: '请输入描述' }]}]" />
            </a-form-item>
          </a-col>
        </a-row>
      </a-form>

      <a-card class="card" title="服务列表信息" :bordered="false">
        <form :autoFormCreate="(form) => this.form = form">
          <a-table
            :columns="columns"
            :dataSource="data"
            :pagination="false">
            <template v-for="(col, i) in ['name', 'serviceName', 'accessAddress']" :slot="col" slot-scope="text, record">
              <template>{{ text }}</template>
            </template>
            <template slot="operation" slot-scope="text, record">
              <span>
                <a-popconfirm title="是否要删除此行？" @confirm="removeServiceRow(record.key)">
                  <a>删除</a>
                </a-popconfirm>
              </span>
            </template>
          </a-table>
          <a-button style="width: 100%; margin-top: 16px; margin-bottom: 8px" type="dashed" icon="plus" @click="addService">新增服务</a-button>
        </form>
      </a-card>
    </a-modal>

    <page-select-list ref="pageSelect" @change="handlePageChange" :parentSelectedRows="pageSelectedRows"/>
    <service-select-list ref="serviceSelect" @change="handleSrviceChange" :parentSelectedRows="data"/>
  </div>
</template>

<script>
import pick from 'lodash.pick'
import PageSelectList from '../../components/page/PageSelectList'
import ServiceSelectList from "../../components/service/ServiceSelectList";
import { getElementById, updateElement } from '@/api/carrier/element'

export default {
  name: 'ElementEdit',
  components: {
    ServiceSelectList,
    PageSelectList
  },
  data () {
    return {
      // table
      columns: [
        {
          title: '名称',
          dataIndex: 'name',
          key: 'name',
          width: '25%',
          scopedSlots: { customRender: 'name' }
        },
        {
          title: '服务名称',
          dataIndex: 'serviceName',
          key: 'serviceName',
          width: '25%',
          scopedSlots: { customRender: 'serviceName' }
        },
        {
          title: '访问地址',
          dataIndex: 'accessAddress',
          key: 'accessAddress',
          width: '30%',
          scopedSlots: { customRender: 'accessAddress' }
        },
        {
          title: '操作',
          key: 'action',
          scopedSlots: { customRender: 'operation' }
        }
      ],
      data: [],
      labelCol: {
        span: 5
      },
      wrapperCol: {
        span: 19
      },
      form: this.$form.createForm(this),
      elementId: null,
      pageId: null,
      pageSelectedRows: [],
      loading: false,
      localVisible: false
    }
  },
  methods: {
    handlePageChange(selectedRows) {
      this.pageId = selectedRows[0].pageId
      const { form } = this
      form.setFieldsValue({pageName: selectedRows[0].name})
    },
    handlePageSearch(value) {
      this.$refs.pageSelect.open()
    },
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
          const eid = {
            elementId: this.elementId,
            pageId: this.pageId,
            services: this.data
          }
          const elementJson = Object.assign(eid, values);
          updateElement(elementJson).then(res => {
            this.$notification.success({
              message: '成功',
              description: `元素修改成功`
            })
            this.close()
          }).catch(err => {
            console.log('updateElement catch ', err)
          }).finally(() => {
            this.loading = false
          })
        }
      })
    },
    loadEditInfo (elementId) {
      const { form } = this
      getElementById(elementId).then(res => {
        const formData = pick(res.data, ['name', 'pageName', 'elementCode', 'sortNumber', 'descr'])
        form.setFieldsValue(formData)
        this.elementId = res.data.elementId
        this.pageId = res.data.pageId
        this.pageSelectedRows[0] = {pageId: this.pageId}
        let services = res.data.services
        services.filter(item => item = Object.assign(item,{
          key: item.serviceId
        }))
        this.data = services
      }).catch(err => {
        console.log('getElementById catch ', err)
      })
    },
    addService () {
      this.$refs.serviceSelect.open()
    },
    handleSrviceChange(selectedRows) {
      selectedRows.filter(item => item = Object.assign(item,{
        key: item.serviceId
      }))
      this.data = selectedRows
    },
    removeServiceRow (key) {
      const newData = this.data.filter(item => item.key !== key)
      this.data = newData
    }
  }
}
</script>
