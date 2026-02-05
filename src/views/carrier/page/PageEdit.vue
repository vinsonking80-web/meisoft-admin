<template>
  <div>
    <a-modal
      title="页面编辑"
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
              label="所属菜单"
            >
              <a-tree-select
                placeholder="请选择所属菜单"
                :dropdownStyle="{ maxHeight: '400px', overflow: 'auto' }"
                @select="onTreeSelect"
                allowClear
                treeDefaultExpandAll
                treeNodeLabelProp="title"
                :treeData="treeData"
                v-decorator="[
                  'menuId',
                  {rules: [{ required: true, message: '请选择所属菜单' }]}
                ]"
              />
            </a-form-item>
          </a-col>
          <a-col :span="12">
            <a-form-item
              :labelCol="labelCol"
              :wrapperCol="wrapperCol"
              label="页面名称"
            >
              <a-input
                placeholder="请输入页面名称"
                v-decorator="[
              'name',
              {rules: [{ required: true, message: '请输入页面名称'}]}
            ]" />
            </a-form-item>
          </a-col>
        </a-row>
        <a-row class="form-row" :gutter="8">
          <a-col :span="12">
            <a-form-item
              :labelCol="labelCol"
              :wrapperCol="wrapperCol"
              label="访问地址"
            >
              <a-input
                placeholder="请输入访问地址"
                v-decorator="[
              'accessAddress',
              {rules: [{ required: true, message: '请输入访问地址'}]}
            ]" />
            </a-form-item>
          </a-col>
          <a-col :span="12">
            <a-form-item
              :labelCol="labelCol"
              :wrapperCol="wrapperCol"
              label="组件路径"
            >
              <a-input
                v-decorator="[
              'component',
              {rules: [{ required: false, message: '请输入组件路径'}]}
            ]" />
            </a-form-item>
          </a-col>
        </a-row>
        <a-row class="form-row" :gutter="8">
          <a-col :span="12">
            <a-form-item
              :labelCol="labelCol"
              :wrapperCol="wrapperCol"
              label="内部页面"
            >
              <a-select v-decorator="['isInternal', {rules: [{ required: true, message: '请选择内部页面' }]}]" placeholder="请选择内部页面">
                <a-select-option value="1">是</a-select-option>
                <a-select-option value="0">否</a-select-option>
              </a-select>
            </a-form-item>
          </a-col>
          <a-col :span="12">
            <a-form-item
              :labelCol="labelCol"
              :wrapperCol="wrapperCol"
              label="是否缓存"
            >
              <a-select v-decorator="['isKeepAlive', {rules: [{ required: true, message: '请选择是否缓存' }]}]" placeholder="请选择是否缓存">
                <a-select-option value="0">否</a-select-option>
                <a-select-option value="1">是</a-select-option>
              </a-select>
            </a-form-item>
          </a-col>
        </a-row>
        <a-row class="form-row" :gutter="8">
          <a-col :span="12">
            <a-form-item
              :labelCol="labelCol"
              :wrapperCol="wrapperCol"
              label="菜单路由"
            >
              <a-select v-decorator="['isMenuRouter', {rules: [{ required: true, message: '请选择是否菜单路由' }], initialValue: '0'}]" placeholder="请选择是否菜单路由">
                <a-select-option value="0">否</a-select-option>
                <a-select-option value="1">是</a-select-option>
              </a-select>
            </a-form-item>
          </a-col>
          <a-col :span="12">
            <a-form-item
              :labelCol="labelCol"
              :wrapperCol="wrapperCol"
              label="排序号码"
            >
              <a-input-number :min="1" placeholder="请输入排序号" style="width: 100%" v-decorator="['sortNumber', {rules: [{ required: true, message: '请输入排序号' }]}]" />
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

    <service-select-list ref="serviceSelect" @change="handleSrviceChange" :type="'checkbox'" :parentSelectedRows='data'/>
  </div>
</template>

<script>
import pick from 'lodash.pick'
import ServiceSelectList from "../../components/service/ServiceSelectList";
import { getPageById, updatePage } from '@/api/carrier/page'
import { listMenuTreeSelect } from '@/api/carrier/menu'

export default {
  name: 'PageEdit',
  components: {
    ServiceSelectList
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
      pageId: 0,
      treeExpandedKeys: [],
      treeData: [],
      loading: false,
      localVisible: false
    }
  },
  methods: {
    onTreeSelect (value, node, extra) {
      const { form } = this
      form.setFieldsValue({accessAddress: '/' + extra.selectedNodes[0].data.props.name})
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
          values.services = this.data
          values.pageId = this.pageId
          updatePage(values).then(res => {
            this.$notification.success({
              message: '成功',
              description: `页面修改成功`
            })
            this.close()
          }).catch(err => {
            console.log('updatePage catch ', err)
          }).finally(() => {
            this.loading = false
          })
        }
      })
    },
    loadEditInfo (pageId) {
      listMenuTreeSelect().then(res => {
        this.treeData = res.data
      }).catch(err => {
        console.log('listMenuTreeSelect catch ', err)
      })

      const { form } = this
      getPageById(pageId).then(res => {
        const formData = pick(res.data, ['name', 'accessAddress', 'component', 'menuIds', 'sortNumber', 'descr', 'isInternal', 'isKeepAlive', 'isMenuRouter', 'menuId'])
        form.setFieldsValue(formData)
        this.pageId = res.data.pageId
        let services = res.data.services
        services.filter(item => item = Object.assign(item,{
          key: item.serviceId
        }))
        this.data = services
      }).catch(err => {
        console.log('getPageById catch ', err)
      })
    },
    addService () {
      this.$refs.serviceSelect.open()
    },
    handleSrviceChange(selectedRows) {
      selectedRows.map(item => {
        item.key = item.serviceId
      })
      const unionAll = this.data.concat(selectedRows)
      let obj = {};
      let newData = unionAll.reduce((cur,next) => {
        obj[next.serviceId] ? "" : obj[next.serviceId] = true && cur.push(next);
        return cur;
      },[])
      this.data = newData
    },
    removeServiceRow (key) {
      const newData = this.data.filter(item => item.key !== key)
      this.data = newData
    }
  }
}
</script>
