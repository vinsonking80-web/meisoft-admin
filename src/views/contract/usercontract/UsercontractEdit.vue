<template>
  <div>
    <a-form :form="form" class="form">
    <a-card class="card" title="员工信息" :bordered="false">
        <a-row class="form-row" :gutter="8">
          <a-col :span="12">
            <a-form-item
              :labelCol="labelCol"
              :wrapperCol="wrapperCol"
              label="部门"
            >
              <a-tree-select
                :dropdownStyle="{ maxHeight: '400px', overflow: 'auto' }"
                allowClear
                treeDefaultExpandAll
                :treeData="organTreeData"
                treeNodeLabelProp="title"
                v-decorator="[
                  'departmentId',
                  {rules: [{ required: false, message: '请选择部门' }]}
                ]"
              />
            </a-form-item>
          </a-col>
        </a-row>
        <a-row class="form-row" :gutter="8">
          <a-col :span="12">
            <a-form-item
              :labelCol="labelCol"
              :wrapperCol="wrapperCol"
              label="岗位"
            >
              <a-input
                placeholder="请输入岗位"
                v-decorator="[
              'stationName',
              {rules: [{ required: false, message: '请输入岗位'}]}]" />
            </a-form-item>
          </a-col>
          <a-col :span="12">
          </a-col>
        </a-row>
        <a-row class="form-row" :gutter="8">
          <a-col :span="12">
            <a-form-item
              :labelCol="labelCol"
              :wrapperCol="wrapperCol"
              label="姓名"
            >
              <a-input
                placeholder="请输入姓名"
                v-decorator="[
              'userName',
              {rules: [{ required: false, message: '请输入姓名'}]}
            ]" />
            </a-form-item>
          </a-col>
        </a-row>
        <a-row class="form-row" :gutter="8">
          <a-col :span="12">
            <a-form-item
              :labelCol="labelCol"
              :wrapperCol="wrapperCol"
              label="电话"
            >
              <a-input
                placeholder="请输入电话"
                v-decorator="[
              'mobile',
              {rules: [{ required: false, message: '请输入电话'}]}
            ]" />
            </a-form-item>
          </a-col>
        </a-row>
    </a-card>

    <a-card class="card" title="(一) 身份证照片" :bordered="false">
      <a-row class="form-row" :gutter="8">
        <a-col :span="12">
          <upload-in-form
            prop="identitylicenseOneimg"
            label="正面"
            listType="picture-card"
            pictureSize="small"
            :includesFileSuffix="['jpg', 'jpeg','gif', 'png']"
            :maxFileNum="1"
          />
        </a-col>
        <a-col :span="12">
          <upload-in-form
            prop="identitylicenseTwoimg"
            label="反面"
            listType="picture-card"
            pictureSize="small"
            :includesFileSuffix="['jpg', 'jpeg','gif', 'png']"
            :maxFileNum="1"
          />
        </a-col>
      </a-row >
      <a-row class="form-row" :gutter="8">
        <a-col :span="12">
          <a-form-item
            :labelCol="labelCol"
            :wrapperCol="wrapperCol"
            label="身份证号"
          >
            <a-input
              placeholder="请输入身份证号"
              v-decorator="[
                'identitylicenseNo',
                {rules: [{ required: false, message: '请输入身份证号'}]}
              ]" />
          </a-form-item>
        </a-col>
      </a-row>
      <a-row class="form-row" :gutter="8">
        <a-col :span="12">
          <a-form-item
            :labelCol="labelCol"
            :wrapperCol="wrapperCol"
            label="开始时间"
          >
            <a-date-picker
              style="width: 100%"
              placeholder="请选择开始时间"
              v-decorator="['identitylicenseFromtime', {rules: [{ required: false, message: '请选择开始时间' }]}]"
            />
          </a-form-item>
        </a-col>
        <a-col :span="12">
          <a-form-item
            :labelCol="labelCol"
            :wrapperCol="wrapperCol"
            label="截止时间"
          >
            <a-date-picker
              style="width: 100%"
              placeholder="请选择截止时间"
              v-decorator="['identitylicenseTotime', {rules: [{ required: false, message: '请选择截止时间' }]}]"
            />
          </a-form-item>
        </a-col>
      </a-row>
    </a-card>

    <a-card class="card" title="(二) 个人照片" :bordered="false">
      <a-row class="form-row" :gutter="8">
        <a-col :span="12">
          <upload-in-form
            prop="headImg"
            label="正面"
            listType="picture-card"
            pictureSize="small"
            :includesFileSuffix="['jpg', 'jpeg','gif', 'png']"
            :maxFileNum="1"
          />
        </a-col>
      </a-row >
    </a-card>
    </a-form>

    <a-card class="card" title="员工合同信息" :bordered="false">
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

        <template v-for="(col, i) in ['corpName', 'staffName', 'contractNo', 'contractName', 'fromTime', 'toTime', 'attach', 'descr']" :slot="col" slot-scope="text, record">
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
      <a-button type="primary" @click="handleContract">合同</a-button>
      <a-button style="margin-left: 8px" @click="handleGoBack">返回</a-button>
    </footer-tool-bar>

    <a-modal
      title="员工合同"
      style="top: 50px;"
      :width="1000"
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
import moment from 'moment'
import pick from 'lodash.pick'
import FooterToolBar from '@/components/FooterToolbar'
import { mixin, mixinDevice } from '@/utils/mixin'
import { getUserById } from '@/api/iam/user'
import { deleteUserContractById, saveUserContract, listUserContract, getUserContractById  } from '@/api/contract/usercontract'
import { listOrganTreeSelect } from '@/api/iam/organ'
import UploadInForm from '@/views/components/upload/UploadInForm'
import { attachsToString, attachsToJson } from '@/utils/util'

export default {
  name: 'StaffInfoEdit',
  mixins: [mixin, mixinDevice],
  components: {
    UploadInForm,
    FooterToolBar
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
      corpId: '',
      staffId: '',
      organTreeData: [],
      contractId: null,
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
          title: '客户名称',
          dataIndex: 'corpName',
          key: 'corpName',
          width: 230,
          scopedSlots: { customRender: 'corpName' }
        },
        {
          title: '员工姓名',
          dataIndex: 'staffName',
          key: 'staffName',
          width: 100,
          scopedSlots: { customRender: 'staffName' }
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
      getUserContractById(record.contractId).then(res => {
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
        console.log('getUserContractById catch ', err)
      })
    },
    handleRemove(record) {
      deleteUserContractById(record.contractId).then(res => {
        this.listStaffContract()
      }).catch(err => {
        console.log('deleteUserContractById catch ', err)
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
          values.staffId = this.staffId
          values.contractId = this.contractId
          saveUserContract(values).then(res => {
            this.$notification.success({
              message: '成功',
              description: `员工合同保存成功`
            })
            this.listStaffContract()
            this.confirmLoading = false
            this.contractVisible = false
          }).catch(err => {
            this.confirmLoading = false
            console.log('saveUserContract catch ', err)
          })
        }
      })
    },
    loadEditInfo () {
      const { form } = this
      getUserById(this.$route.query.userId).then(res => {
        if (typeof res.data.identitylicenseOneimg === 'string') {
          res.data.identitylicenseOneimg = attachsToJson(res.data.identitylicenseOneimg)
        }
        if (typeof res.data.identitylicenseTwoimg === 'string') {
          res.data.identitylicenseTwoimg = attachsToJson(res.data.identitylicenseTwoimg)
        }
        if (typeof res.data.headImg == 'string') {
          res.data.headImg = attachsToJson(res.data.headImg)
        }

        const formData = pick(res.data, ['corpName', 'departmentId', 'staffName', 'mobile', 'jobName', 'identitylicenseNo', 'identitylicenseOneimg', 'identitylicenseTwoimg','headImg'])

        formData.identitylicenseFromtime = new moment(res.data.identitylicenseFromtime)
        formData.identitylicenseTotime = new moment(res.data.identitylicenseTotime)
        form.setFieldsValue(formData)

        this.corpId = res.data.corpId
        this.userId = res.data.userId

        this.loadOrganTree()
        this.listUserContract()
      }).catch(err => {
        console.log('getUserById catch ', err)
      })
    },
    listUserContract () {
      listUserContract({userId: this.userId}).then(res => {
        this.contractData = res.data
      }).catch(err => {
        console.log('listUserContract catch ', err)
      })
    },
    loadOrganTree () {
      listOrganTreeSelect().then(res => {
        this.organTreeData = res.data
      }).catch(err => {
        console.log('listOrganTreeSelect catch ', err)
      })
    }
  }
}
</script>
