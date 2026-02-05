<template>
  <div>
    <a-card class="card" title="货主合同信息" :bordered="false">
      <a-form :form="form" class="form">
        <a-row class="form-row" :gutter="8">
          <a-col :span="12">
            <a-form-item
              :labelCol="labelCol"
              :wrapperCol="wrapperCol"
              label="企业名称"
            >
              <a-input
                placeholder="请输入企业名称"
                v-decorator="[
              'corpName',
              {rules: [{ required: false, message: '请输入企业名称'}]}
            ]" />
            </a-form-item>
          </a-col>
        </a-row>

        <a-row class="form-row" :gutter="8">
          <a-col :span="12">
            <a-form-item
              :labelCol="labelCol"
              :wrapperCol="wrapperCol"
              label="联系人"
            >
              <a-input
                placeholder="请输入联系人"
                v-decorator="[
              'rexman',
              {rules: [{ required: false, message: '请输入联系人'}]}
            ]" />
            </a-form-item>
          </a-col>
        </a-row>

        <a-row class="form-row" :gutter="8">
          <a-col :span="12">
            <a-form-item
              :labelCol="labelCol"
              :wrapperCol="wrapperCol"
              label="联系电话"
            >
              <a-input
                placeholder="请输入联系电话"
                v-decorator="[
              'mobile',
              {rules: [{ required: false, message: '请输入联系电话'}]}
            ]" />
            </a-form-item>
          </a-col>
        </a-row>

        <a-row class="form-row" :gutter="8">
          <a-col :span="12">
            <a-form-item
              :labelCol="labelCol"
              :wrapperCol="wrapperCol"
              label="详细地址"
            >
              <a-input
                placeholder="请输入详细地址"
                v-decorator="[
              'address',
              {rules: [{ required: false, message: '请输入详细地址'}]}
            ]" />
            </a-form-item>
          </a-col>
        </a-row>

      </a-form>
    </a-card>

    <a-card class="card" title="客户合同信息" :bordered="false">
      <a-table
        bordered
        rowKey="contractId"
        :columns="contractColumns"
        :dataSource="contractData"
        :pagination="false"
        :scroll="{x: 1300}">
        <span slot="serial" slot-scope="text, record, index">
          {{ index + 1 }}
        </span>

        <template v-for="(col, i) in ['corpName', 'contractNo', 'contractName', 'fromTime', 'toTime', 'attach', 'descr']" :slot="col" slot-scope="text, record">
          <template v-if="col === 'attach'">
            <p v-for="attach in attachsToJson(text)" >
              <a :href="$filters.fileUrl(attach.path)">{{attach.name}}</a>
            </p>
          </template>
          <template v-else>{{ text }}</template>
        </template>

        <template slot="action" slot-scope="text, record">
          <template>
            <a @click="handleEdit(record)">编辑</a>
            <a-divider type="vertical" />
          </template>
          <a-popconfirm @confirm="handleRemove(record)" okText="是" cancelText="否">
            <template slot="title">
              <p>确认删除 {{record.contractNo}} 吗?</p>
            </template>
            <a href="#">删除</a>
          </a-popconfirm>
        </template>
      </a-table>
    </a-card>

    <!-- fixed footer toolbar -->
    <footer-tool-bar :style="{ width: isSideMenu() && isDesktop() ? `calc(100% - ${sidebarOpened ? 256 : 80}px)` : '100%'}">
      <a-button type="primary" @click="handleContract">新增合同</a-button>
      <a-button style="margin-left: 8px" @click="handleGoBack">返回</a-button>
    </footer-tool-bar>

    <a-modal
      title="客户合同"
      style="top: 50px;"
      :width="800"
      v-model="contractVisible"
      :confirmLoading="confirmLoading"
      @ok="handleSubmit">
      <a-form :form="contractForm" class="form">
        <a-row class="form-row" :gutter="8">
          <a-col :span="12">
            <a-form-item
              :labelCol="labelCol"
              :wrapperCol="wrapperCol"
              label="合同名称"
            >
              <a-input placeholder="请输入合同名称" v-decorator="['contractName',{rules: [{ required: true, message: '请输入合同名称'}]}]" />
            </a-form-item>
          </a-col>
          <a-col :span="12">
            <a-form-item
              :labelCol="labelCol"
              :wrapperCol="wrapperCol"
              label="合同编号"
            >
              <a-input placeholder="请输入合同编号" v-decorator="['contractNo',{rules: [{ required: true, message: '请输入合同编号'}]}]" />
            </a-form-item>
          </a-col>
        </a-row>
        <a-row class="form-row" :gutter="8">
          <a-col :span="12">
            <a-form-item
              :labelCol="labelCol"
              :wrapperCol="wrapperCol"
              label="有效开始日期"
            >
              <a-date-picker
                style="width: 100%"
                placeholder="请选择有效开始日期"
                v-decorator="['fromTime', {rules: [{ required: true, message: '请选择有效开始日期' }]}]"
              />
            </a-form-item>
          </a-col>
          <a-col :span="12">
            <a-form-item
              :labelCol="labelCol"
              :wrapperCol="wrapperCol"
              label="有效截止日期"
            >
              <a-date-picker
                style="width: 100%"
                placeholder="请选择有效截止日期"
                v-decorator="['toTime', {rules: [{ required: true, message: '请选择有效截止日期' }]}]"
              />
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
              <a-textarea rows="6" v-decorator="['descr', {rules: [{ required: false, message: '请输入描述' }]}]" />
            </a-form-item>
          </a-col>
          <a-col :span="12">
          </a-col>
        </a-row>
        <a-row class="form-row" :gutter="8">
          <a-col :span="12">
            <upload-in-form
              prop="attach"
              label="合同附件"
              listType="picture-card"
              :includesFileSuffix="['jpg', 'jpeg','gif', 'png', 'pdf', 'docx', 'doc']"
              :maxFileNum="10"
            />
          </a-col>
          <a-col :span="12">
          </a-col>
        </a-row>
      </a-form>
    </a-modal>
  </div>
</template>

<script>
import FooterToolBar from '@/components/FooterToolbar'
import { mixin, mixinDevice } from '@/utils/mixin'
import { getCorpById, updateCorp } from '@/api/basic/corpinfo'
import { listCorpTypeAll } from '@/api/basic/corptype'
import UploadInForm from '@/views/components/upload/UploadInForm'
import moment from 'moment'
import { attachsToString, attachsToJson, pick } from '@/utils/util'
import { saveCorpContract, listCorpContract, deleteCorpContractById, getCorpContractById } from '@/api/contract/corpcontract'

export default {
  name: 'CorpInfoEdit',
  mixins: [mixin, mixinDevice],
  components: {
    FooterToolBar,
    UploadInForm
  },
  data () {
    return {
      labelCol: {
        xs: { span: 24 },
        sm: { span: 5 }
      },
      wrapperCol: {
        xs: { span: 24 },
        sm: { span: 12 }
      },
      buttonCol: {
        wrapperCol: {
          xs: { span: 24 },
          sm: { span: 12, offset: 5 }
        }
      },
      form: this.$form.createForm(this),
      contractForm: this.$form.createForm(this),
      loading: false,
      corpId: null,
      contractId: null,
      corpTypeData: [],
      contractVisible: false,
      confirmLoading: false,
      contractColumns: [
        {
          title: '序号',
          width: 70,
          align: 'center',
          fixed: 'left',
          scopedSlots: { customRender: 'serial' }
        },
        {
          title: '合同编号',
          dataIndex: 'contractNo',
          key: 'contractNo',
          width: 150,
          scopedSlots: { customRender: 'contractNo' }
        },
        {
          title: '合同名称',
          dataIndex: 'contractName',
          key: 'contractName',
          width: 200,
          scopedSlots: { customRender: 'contractName' }
        },
        {
          title: '开始日期',
          dataIndex: 'fromTime',
          key: 'fromTime',
          width: 108,
          scopedSlots: { customRender: 'fromTime' }
        },
        {
          title: '截止日期',
          dataIndex: 'toTime',
          key: 'toTime',
          width: 108,
          scopedSlots: { customRender: 'toTime' }
        },
        {
          title: '合同附件',
          dataIndex: 'attach',
          key: 'attach',
          width: 300,
          scopedSlots: { customRender: 'attach' }
        },
        {
          title: '备注',
          dataIndex: 'descr',
          key: 'descr',
          width: 300,
          scopedSlots: { customRender: 'descr' }
        },
        {
          title: '操作',
          key: 'action',
          width: 120,
          fixed: 'right',
          scopedSlots: { customRender: 'action' }
        }
      ],
      contractData: []
    }
  },
  mounted () {
    this.$nextTick(() => {
      this.loadEditInfo()
    })
  },
  methods: {
    handleGoBack () {
      this.$router.back()
    },
    attachsToJson (file) {
      return attachsToJson(file)
    },
    handleContract () {
      this.contractId = null
      this.contractVisible = true
    },
    handleEdit (record) {
      this.contractVisible = true
      getCorpContractById(record.contractId).then(res => {
        const { contractForm } = this
        if (typeof res.data.attach === 'string') {
          res.data.attach = attachsToJson(res.data.attach)
        }
        const formData = pick(res.data, ['contractNo', 'contractName', 'attach', 'descr'])
        formData.fromTime = new moment(res.data.fromTime)
        formData.toTime = new moment(res.data.toTime)
        contractForm.setFieldsValue(formData)
        this.contractId = res.data.contractId
      }).catch(err => {
        console.log('getCorpContractById catch ', err)
      })
    },
    handleRemove(record) {
      deleteCorpContractById(record.contractId).then(res => {
        this.listCorpContract()
      }).catch(err => {
        console.log('deleteCorpContractById catch ', err)
      })
    },
    handleSubmit () {
      const { contractForm: { validateFields } } = this
      validateFields((err, values) => {
        if (!err) {
          this.confirmLoading = true
          if (typeof values.attach === 'object') {
            values.attach = attachsToString(values.attach)
          }
          values.corpId = this.corpId
          values.contractId = this.contractId
          saveCorpContract(values).then(res => {
            this.$notification.success({
              message: '成功',
              description: `客户合同保存成功`
            })
            this.listCorpContract()
            this.confirmLoading = false
            this.contractVisible = false
          }).catch(err => {
            this.confirmLoading = false
            console.log('saveCorpContract catch ', err)
          })
        }
      })
    },
    loadEditInfo () {
      const { form } = this
      getCorpById(this.$route.query.corpId).then(res => {
        const formData = pick(res.data, ['corpName', 'mobile', 'rexman', 'address'])
        form.setFieldsValue(formData)
        this.corpId = res.data.corpId
        this.listCorpContract()
      }).catch(err => {
        console.log('getCorpById catch ', err)
      })
    },
    listCorpContract () {
      listCorpContract({corpId: this.corpId}).then(res => {
        this.contractData = res.data
      }).catch(err => {
        console.log('listCorpContract catch ', err)
      })
    }
  }
}
</script>
