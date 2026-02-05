<template>
  <div>
    <a-modal
      title="数据权限新增"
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
              label="所属服务"
            >
              <a-input-search
                placeholder="请选择所属服务"
                readOnly
                @search="handleServiceSearch"
                v-decorator="[
                'serviceName',
                {rules: [{ required: true, message: '请选择所属服务'}]}]"
              />
            </a-form-item>
          </a-col>
          <a-col :span="12">
            <a-form-item
              :labelCol="labelCol"
              :wrapperCol="wrapperCol"
              label="权限名称"
            >
              <a-input
                placeholder="请输入权限名称"
                v-decorator="[
              'name',
              {rules: [{ required: true, message: '请输入权限名称'}]}
            ]" />
            </a-form-item>
          </a-col>
        </a-row>
        <a-row class="form-row" :gutter="8">
          <a-col :span="12">
            <a-form-item
            :labelCol="labelCol"
            :wrapperCol="wrapperCol"
            label="排序号码">
            <a-input-number :min="1" style="width: 100%" v-decorator="['sortNumber', {rules: [{ required: true, message: '请输入排序号' }]}]" />
          </a-form-item>
          </a-col>
        </a-row>
        <a-row class="form-row" :gutter="8">
          <a-col :span="12">
            <a-form-item
              :labelCol="labelCol"
              :wrapperCol="wrapperCol"
              label="说明"
            >
              <a-textarea rows="4" v-decorator="['descr', {rules: [{ required: false, message: '请输入描述' }]}]" />
            </a-form-item>
          </a-col>
        </a-row>

        <a-card class="card" title="数据权限值列表信息" :bordered="false">
            <a-table
              :columns="columns"
              :dataSource="data"
              :pagination="false"
            >
              <template v-for="(col, i) in ['name', 'conditionExpression']" :slot="col" slot-scope="text, record">
                <a-form-item
                  v-if="col === 'name'">
                  <a-input
                    :key="col"
                    style="margin: -5px 0"
                    @change="e => handleChange(e.target.value, record.key, col)"
                    v-decorator="[record.key + col,{rules: [{ required: true, message: '请输入数据权限值名称'}]}]"
                  />
                </a-form-item>
                <a-form-item
                  v-else>
                  <a-input
                    :key="col"
                    style="margin: -5px 0"
                    @change="e => handleChange(e.target.value, record.key, col)"
                    v-decorator="[record.key + col,{rules: [{ required: true, message: '请输入条件表达式'}]}]"
                  />
                </a-form-item>
              </template>
              <template slot="operation" slot-scope="text, record">
                <span>
                    <a-popconfirm title="是否要删除此行？" @confirm="remove(record.key)">
                      <a>删除</a>
                    </a-popconfirm>
                  </span>
              </template>
            </a-table>
            <a-button style="width: 100%; margin-top: 16px; margin-bottom: 8px" type="dashed" icon="plus" @click="addDataPermValue">新增数据权限值</a-button>
        </a-card>
      </a-form>
    </a-modal>

    <service-select-list ref="serviceSelect" @change="handleSrviceChange"/>

  </div>
</template>

<script>
import ServiceSelectList from "../../components/service/ServiceSelectList";
import { saveDataPerm } from '@/api/carrier/dataperm'


export default {
  name: 'DataPermAdd',
  components: {
    ServiceSelectList
  },
  data () {
    return {
      // table
      columns: [
        {
          title: '数据权限值名称',
          dataIndex: 'name',
          key: 'name',
          width: '30%',
          scopedSlots: { customRender: 'name' }
        },
        {
          title: '条件表达式',
          dataIndex: 'conditionExpression',
          key: 'conditionExpression',
          width: '50%',
          scopedSlots: { customRender: 'conditionExpression' }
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
      serviceId: null,
      loading: false,
      localVisible: false
    }
  },
  methods: {
    handleSrviceChange(selectedRows) {
      this.serviceId = selectedRows[0].serviceId
      const { form } = this
      form.setFieldsValue({serviceName: selectedRows[0].name})
    },
    handleServiceSearch(value) {
      this.$refs.serviceSelect.open()
    },
    close () {
      this.localVisible = false
      this.$emit('handleOk')
    },
    open() {
      this.localVisible = true
    },
    handleOk () {
      const { form: { validateFields } } = this
      validateFields((err, values) => {
        if (!err) {
          this.loading = true
          const pid = {
            dataPermId: this.serviceId,
            dataPermValues: this.data
          }
          const serviceJson = Object.assign(pid, values);
          saveDataPerm(serviceJson).then(res => {
            this.$notification.success({
              message: '成功',
              description: `数据权限保存成功`
            })
            this.close()
          }).catch(err => {
            console.log('saveDataPerm catch ', err)
          }).finally(() => {
            this.loading = false
          })
        }
      })
    },
    addDataPermValue () {
      this.data.push({
        key: new Date().getTime().toString(),
        name: '',
        conditionExpression: ''
      })
    },
    remove (key) {
      const newData = this.data.filter(item => item.key !== key)
      this.data = newData
    },
    handleChange (value, key, column) {
      const newData = [...this.data]
      const target = newData.filter(item => key === item.key)[0]
      if (target) {
        target[column] = value
        this.data = newData
      }
    }
  }
}
</script>
