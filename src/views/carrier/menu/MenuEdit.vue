<template>
  <div>
    <a-modal
      title="菜单编辑"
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
              label="菜单编码"
            >
              <a-input
                placeholder="请输入菜单编码"
                v-decorator="[
              'menuCode',
              {rules: [{ required: true, message: '请输入菜单编码'}]}
            ]" />
            </a-form-item>
          </a-col>
          <a-col :span="12">
            <a-form-item
              :labelCol="labelCol"
              :wrapperCol="wrapperCol"
              label="菜单名称"
            >
              <a-input
                placeholder="请输入菜单名称"
                v-decorator="[
              'name',
              {rules: [{ required: true, message: '请输入菜单名称'}]}
            ]" />
            </a-form-item>
          </a-col>
        </a-row>
        <a-row class="form-row" :gutter="8">
          <a-col :span="12">
            <a-form-item
              :labelCol="labelCol"
              :wrapperCol="wrapperCol"
              label="父菜单"
            >
              <a-tree-select
                :dropdownStyle="{ maxHeight: '400px', overflow: 'auto' }"
                allowClear
                treeDefaultExpandAll
                :treeData="treeData"
                treeNodeLabelProp="title"
                v-decorator="[
                  'parentMenuId',
                  {rules: [{ required: true, message: '请选择父菜单' }]}
                ]"
              />
            </a-form-item>
          </a-col>
          <a-col :span="12">
            <a-form-item
              :labelCol="labelCol"
              :wrapperCol="wrapperCol"
              label="图标地址"
            >
              <a-input-search
                placeholder="请选择图标地址"
                @search="handleIconSearch"
                v-decorator="[
                'iconAddress',
                {rules: [{ required: false, message: '请选择图标地址'}]}]"
              />
            </a-form-item>
          </a-col>
        </a-row>
        <a-row class="form-row" :gutter="8">
          <a-col :span="12">
            <a-form-item
              :labelCol="labelCol"
              :wrapperCol="wrapperCol"
              label="路由页面">

              <div class="components-input-demo-presuffix">
              <a-input placeholder="请选择路由页面" v-decorator="['pageName',{rules: [{ required: false, message: '请选择路由页面'}]}]" readOnly @click="handlePageSearch">
                <a-icon slot="suffix" type="close-circle" @click="handleClearPageChange"/>
              </a-input>
              </div>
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
              label="菜单布局"
            >
              <a-select v-decorator="['layout', {rules: [{ required: true, message: '请选择菜单布局' }]}]" placeholder="请选择菜单布局">
                <a-select-option value="Page">无需布局</a-select-option>
                <a-select-option value="RouteView">路由视图</a-select-option>
                <a-select-option value="PageView">页面视图</a-select-option>
              </a-select>
            </a-form-item>
          </a-col>
          <a-col :span="12">
            <a-form-item
              :labelCol="labelCol"
              :wrapperCol="wrapperCol"
              label="重定向"
            >
              <a-input
                v-decorator="[
              'redirect',
              {rules: [{ required: false, message: '请输入重定向'}]}
            ]" />
            </a-form-item>
          </a-col>
        </a-row>
        <a-row class="form-row" :gutter="8">
          <a-col :span="12">
            <a-form-item
              :labelCol="labelCol"
              :wrapperCol="wrapperCol"
              label="是否隐藏"
            >
              <a-select v-decorator="['isHidden', {rules: [{ required: true, message: '请选择是否隐藏' }]}]" placeholder="请选择是否隐藏">
                <a-select-option value="0">否</a-select-option>
                <a-select-option value="1">是</a-select-option>
              </a-select>
            </a-form-item>
          </a-col>
          <a-col :span="12">
            <a-form-item
              :labelCol="labelCol"
              :wrapperCol="wrapperCol"
              label="描述"
            >
              <a-textarea rows="2" v-decorator="['descr', {rules: [{ required: false, message: '请输入描述' }]}]" />
            </a-form-item>
          </a-col>
        </a-row>
      </a-form>

    <a-card class="card" title="数据权限列表信息" :bordered="false">
      <form :autoFormCreate="(form) => this.form = form">
        <a-table
          :columns="columns"
          :dataSource="data"
          :pagination="false">
          <template v-for="(col, i) in ['serviceName', 'name', 'descr']" :slot="col" slot-scope="text, record">
            <template>{{ text }}</template>
          </template>
          <template slot="operation" slot-scope="text, record">
            <span>
              <a-popconfirm title="是否要删除此行？" @confirm="removeDataPermRow(record.key)">
                <a>删除</a>
              </a-popconfirm>
            </span>
          </template>
        </a-table>
        <a-button style="width: 100%; margin-top: 16px; margin-bottom: 8px" type="dashed" icon="plus" @click="addDataPerm">新增数据权限</a-button>
      </form>
    </a-card>
    </a-modal>

    <page-select-list ref="pageSelect" @change="handlePageChange" :parentSelectedRows="pageSelectedRows"/>
    <icon-select-list ref="iconSelect" @change="handleIconChange"/>
    <data-perm-select-list ref="dataPermSelect" @change="handleDataPermChange" :type="'checkbox'"/>
  </div>
</template>

<script>
import pick from 'lodash.pick'
import PageSelectList from '../../components/page/PageSelectList'
import IconSelectList from "../../components/icon/IconSelectList";
import DataPermSelectList from "../../components/dataperm/DataPermSelectList";
import { listOneOrTwoMenuTreeSelect, updateMenu, getMenuById } from '@/api/carrier/menu'

export default {
  name: 'MenuEdit',
  components: {
    DataPermSelectList,
    IconSelectList,
    PageSelectList
  },
  data () {
    return {
      // table
      columns: [
        {
          title: '服务名称',
          dataIndex: 'serviceName',
          key: 'serviceName',
          width: '25%',
          scopedSlots: { customRender: 'serviceName' }
        },
        {
          title: '权限名称',
          dataIndex: 'name',
          key: 'name',
          width: '25%',
          scopedSlots: { customRender: 'name' }
        },
        {
          title: '说明',
          dataIndex: 'descr',
          key: 'descr',
          width: '30%',
          scopedSlots: { customRender: 'descr' }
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
      menuId: 0,
      pageId: null,
      pageSelectedRows: [],
      treeExpandedKeys: [],
      treeData: [],
      loading: false,
      localVisible: false
    }
  },
  methods: {
    handleIconChange(icon) {
      const { form } = this
      form.setFieldsValue({iconAddress: icon})
    },
    handlePageChange(selectedRows) {
      this.pageId = selectedRows[0].pageId
      const { form } = this
      form.setFieldsValue({pageName: selectedRows[0].name})
    },
    handleClearPageChange() {
      this.pageId = ''
      const { form } = this
      form.setFieldsValue({pageName: ''})
    },
    handlePageSearch(value) {
      this.$refs.pageSelect.open()
    },
    handleIconSearch(value) {
      this.$refs.iconSelect.open()
    },
    close () {
      this.localVisible = false
      this.$emit('handleOk')
    },
    open(id) {
      this.localVisible = true
      this.loadEditInfo(id)
      this.loadMenuTree()
    },
    handleOk () {
      const { form: { validateFields } } = this
      validateFields((err, values) => {
        if (!err) {
          this.loading = true
          const mid = {
            menuId: this.menuId,
            pageId: this.pageId,
            funcPermId: this.menuId,
            dataPerms: this.data
          }
          const menuJson = Object.assign(mid, values);
          updateMenu(menuJson).then(res => {
            this.$notification.success({
              message: '成功',
              description: `菜单修改成功`
            })
            this.close()
          }).catch(err => {
            console.log('updateMenu catch ', err)
          }).finally(() => {
            this.loading = false
          })
        }
      })
    },
    loadEditInfo (menuId) {
      const { form } = this
      getMenuById(menuId).then(res => {
        const formData = pick(res.data, ['menuCode', 'parentMenuId', 'iconAddress', 'name', 'sortNumber', 'descr', 'pageName', 'layout', 'redirect', 'isHidden'])
        form.setFieldsValue(formData)
        this.menuId = res.data.menuId
        this.pageId = res.data.pageId
        this.pageSelectedRows[0] = {pageId: this.pageId}
        let dataPerms = res.data.dataPerms
        dataPerms.filter(item => item = Object.assign(item,{
          key: item.dataPermId
        }))
        this.data = dataPerms
      }).catch(err => {
        console.log('getMenuById catch ', err)
      })
    },
    loadMenuTree () {
      listOneOrTwoMenuTreeSelect().then(res => {
        this.treeData = [{
          value: '0',
          label: '根菜单',
          children: res.data
        }]
      }).catch(err => {
        console.log('listOneOrTwoMenuTreeSelect catch ', err)
      })
    },
    addDataPerm () {
      this.$refs.dataPermSelect.open()
    },
    handleDataPermChange(selectedRows) {
      selectedRows.map(item => {
        item.key = item.dataPermId
      })
      const unionAll = this.data.concat(selectedRows)
      let obj = {};
      let newData = unionAll.reduce((cur,next) => {
        obj[next.dataPermId] ? "" : obj[next.dataPermId] = true && cur.push(next);
        return cur;
      },[])
      this.data = newData
    },
    removeDataPermRow (key) {
      const newData = this.data.filter(item => item.key !== key)
      this.data = newData
    }
  }
}
</script>