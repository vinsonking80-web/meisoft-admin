<template>
  <div>
    <a-form :form="form" class="form">
      <a-card class="card" title="送货单上传" :bordered="false">
        <a-row class="form-row" :gutter="8">
          <a-col :span="12">
            <upload-in-form
              prop="attachs"
              listType="picture-card"
              :includesFileSuffix="['jpg', 'jpeg','gif', 'png']"
              :maxFileNum="10"
              required
              label="请在下面上传单据"
            />
          </a-col>
          <a-col :span="12">

          </a-col>
        </a-row>
      </a-card>
      <a-card class="card" title="车辆派遣信息" :bordered="false">
        <a-row class="form-row" :gutter="8">
          <a-col :span="12">
            <a-form-item
              :labelCol="labelCol"
              :wrapperCol="wrapperCol"
              label="起发区域"
            >
              <a-cascader
                :options="areaTreeData"
                @change="onFromAreaChange"
                placeholder="请选择起发区域"
                v-decorator="['fromArea',{rules: [{ required: false, message: '请选择起发区域'}]}]">
              </a-cascader>
            </a-form-item>
          </a-col>
          <a-col :span="12">
            <a-form-item
              :labelCol="labelCol"
              :wrapperCol="wrapperCol"
              label="目的区域"
            >
              <a-cascader
                :options="areaTreeData"
                @change="onToAreaChange"
                placeholder="请选择目的区域"
                v-decorator="['toArea',{rules: [{ required: false, message: '请选择目的区域'}]}]">
              </a-cascader>
            </a-form-item>
          </a-col>
        </a-row>
        <a-row class="form-row" :gutter="8">
          <a-col :span="12">
            <a-form-item
              :labelCol="labelCol"
              :wrapperCol="wrapperCol"
              label="车牌号码"
            >
              <a-input-number :min="1" style="width: 100%" v-decorator="['carNo', {rules: [{ required: false, message: '请输入车牌号码' }]}]" />
            </a-form-item>
          </a-col>
          <a-col :span="12">
            <a-form-item
              :labelCol="labelCol"
              :wrapperCol="wrapperCol"
              label="司机姓名"
            >
              <a-input-number :min="1" style="width: 100%" v-decorator="['driverName', {rules: [{ required: false, message: '请输入司机姓名' }]}]" />
            </a-form-item>
          </a-col>
        </a-row>
        <a-row class="form-row" :gutter="8">
          <a-col :span="12">
            <a-form-item
              :labelCol="labelCol"
              :wrapperCol="wrapperCol"
              label="合同运费"
            >
              <a-input-number :min="1" style="width: 100%" v-decorator="['contractAmt', {rules: [{ required: false, message: '请输入协议运费' }]}]" />
            </a-form-item>
          </a-col>
          <a-col :span="12">
            <a-form-item
              :labelCol="labelCol"
              :wrapperCol="wrapperCol"
              label="附加费用"
            >
              <a-input-number :min="1" style="width: 100%" v-decorator="['attachAmt', {rules: [{ required: false, message: '请输入附加费用' }]}]" />
            </a-form-item>
          </a-col>
        </a-row>
        <a-row class="form-row" :gutter="8">
          <a-col :span="12">
            <a-form-item
              :labelCol="labelCol"
              :wrapperCol="wrapperCol"
              label="备注"
            >
              <a-textarea rows="3" v-decorator="['descr', {rules: [{ required: false, message: '请输入备注' }]}]" />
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
      </a-card>

      <a-card class="card" title="(二) 驾驶证照片" :bordered="false">
        <a-row class="form-row" :gutter="8">
          <a-col :span="12">
            <upload-in-form
              prop="driverlicenseOneimg"
              label="正面"
              listType="picture-card"
              pictureSize="small"
              :includesFileSuffix="['jpg', 'jpeg','gif', 'png']"
              :maxFileNum="1"
            />
          </a-col>
          <a-col :span="12">
            <upload-in-form
              prop="driverlicenseTwoimg"
              label="反面"
              listType="picture-card"
              pictureSize="small"
              :includesFileSuffix="['jpg', 'jpeg','gif', 'png']"
              :maxFileNum="1"
            />
          </a-col>
        </a-row >
      </a-card>

      <a-card class="card" title="(三) 行驶证照片" :bordered="false">
        <a-row class="form-row" :gutter="8">
          <a-col :span="12">
          <upload-in-form
            prop="vehiclelicenseOneimg"
            label="正面"
            listType="picture-card"
            pictureSize="small"
            :includesFileSuffix="['jpg', 'jpeg','gif', 'png']"
            :maxFileNum="1"
          />
         </a-col>
          <a-col :span="12">
            <upload-in-form
              prop="vehiclelicenseTwoimg"
              label="反面"
              listType="picture-card"
              pictureSize="small"
              :includesFileSuffix="['jpg', 'jpeg','gif', 'png']"
              :maxFileNum="1"
            />
          </a-col>
        </a-row >
      </a-card>

      <a-card class="card" title="(四) 营运证照片" :bordered="false">
        <a-row class="form-row" :gutter="8">
          <a-col :span="12">
            <upload-in-form
              prop="operationlicenseOneimg"
              label="正面"
              listType="picture-card"
              pictureSize="small"
              :includesFileSuffix="['jpg', 'jpeg','gif', 'png']"
              :maxFileNum="1"
            />
          </a-col>
          <a-col :span="12">
            <upload-in-form
              prop="operationlicenseTwoimg"
              label="反面"
              listType="picture-card"
              pictureSize="small"
              :includesFileSuffix="['jpg', 'jpeg','gif', 'png']"
              :maxFileNum="1"
            />
          </a-col>
        </a-row >
      </a-card>

      <a-card class="card" title="(五) 保险单照片" :bordered="false">
        <a-row class="form-row" :gutter="8">
          <a-col :span="12">
            <upload-in-form
              prop="insurancepolicyOneimg"
              label="正面"
              listType="picture-card"
              pictureSize="small"
              :includesFileSuffix="['jpg', 'jpeg','gif', 'png']"
              :maxFileNum="1"
            />
          </a-col>
          <a-col :span="12">
            <upload-in-form
              prop="insurancepolicyTwoimg"
              label="反面"
              listType="picture-card"
              pictureSize="small"
              :includesFileSuffix="['jpg', 'jpeg','gif', 'png']"
              :maxFileNum="1"
            />
          </a-col>
        </a-row >
      </a-card>

      <a-card class="card" title="(六) 其他证件照片" :bordered="false">
        <a-row class="form-row" :gutter="8">
          <a-col :span="12">
            <upload-in-form
              prop="otherlicenseOneimg"
              label="正面"
              listType="picture-card"
              pictureSize="small"
              :includesFileSuffix="['jpg', 'jpeg','gif', 'png']"
              :maxFileNum="1"
            />
          </a-col>
          <a-col :span="12">
            <upload-in-form
              prop="otherlicenseTwoimg"
              label="反面"
              listType="picture-card"
              pictureSize="small"
              :includesFileSuffix="['jpg', 'jpeg','gif', 'png']"
              :maxFileNum="1"
            />
          </a-col>
        </a-row >
      </a-card>

      <a-card class="card" title="派遣订单信息" :bordered="false">
        <a-tabs defaultActiveKey="1" @change="tabCallback">
          <a-tab-pane tab="发货订单" key="1">
            <a-table
              bordered
              :columns="goodsColumns"
              :dataSource="goodsData"
              :pagination="false"
              :scroll="{x: 1024}"
            >
              <span slot="serial" slot-scope="text, record, index">
                {{ index + 1 }}
              </span>

              <template v-for="(col, i) in [ 'waybillNo', 'custName', 'attach', 'goodsName','loadDate','packageName','loadStyleName','weight','volume','qty','fromProvinceName','fromCityName','fromAreaName','fromAddress','toProvinceName','toCityName','toAreaName','toAddress']" :slot="col" slot-scope="text, record">
                <template v-if="col === 'attach'">
                  <a-avatar slot="attach" :size="50" icon="user" shape="square" :src="filterFileUrl(text)"/>
                </template>
                <template v-else>{{ text }}</template>
              </template>

              <template slot="action" slot-scope="text, record">
                <a-popconfirm @confirm="arrivalConfirm(record)" okText="是" cancelText="否" v-if="record.arriveStatus.type === yesOrNoEnum.no.type">
                  <template slot="title">
                    <p>确认 {{record.waybillNo}} 到车吗?</p>
                  </template>
                  <a href="#">到车确认</a>
                </a-popconfirm>
                <a-divider type="vertical" v-if="record.arriveStatus.type === yesOrNoEnum.no.type"/>
                <span @click="receiptUpload(record)" >
                  <upload :text="'回单上传'" :includesFileSuffix="['jpg','png','bmp','jpeg']" v-model="receiptAttachs"  @changeDone="handleReceiptChangeDone" v-if="record.attachStatus.type === yesOrNoEnum.no.type"/>
                </span>
              </template>
            </a-table>
          </a-tab-pane>
          <a-tab-pane tab="附加费用" key="2">
            <a-table
              bordered
              :columns="attachColumns"
              :dataSource="attachData"
              :pagination="false"
            >
              <span slot="serial" slot-scope="text, record, index">
                {{ index + 1 }}
              </span>
              <template v-for="(col, i) in ['attachAmt', 'descr']" :slot="col" slot-scope="text, record">
                <template>{{ text }}</template>
              </template>
            </a-table>
          </a-tab-pane>
        </a-tabs>
      </a-card>
    </a-form>


    <!-- fixed footer toolbar -->
    <footer-tool-bar :style="{ width: isSideMenu() && isDesktop() ? `calc(100% - ${sidebarOpened ? 256 : 80}px)` : '100%'}">
      <a-button style="margin-left: 8px" @click="handleGoBack">返回</a-button>
    </footer-tool-bar>

  </div>
</template>

<script>
import pick from 'lodash.pick'
import FooterToolBar from '@/components/FooterToolbar'
import { mixin, mixinDevice, mixinDictionary } from '@/utils/mixin'
import UploadInForm from '@/views/components/upload/UploadInForm'
import { attachsToString, attachsToJson } from '@/utils/util'
import { arrivalConfirm, receiptUpload, getShipAssginById } from '@/api/operate/assgin'
import { listAreaTree } from '@/api/basic/area'
import {mapGetters} from 'vuex'
import Upload from "@/views/components/upload/Upload";

export default {
  name: 'CarSceneEdit',
  mixins: [mixin, mixinDevice, mixinDictionary],
  components: {
    Upload,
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
      loading: false,
      driverId: '',
      carId: '',
      receiptAttachs: [],
      goodsRecord: {},
      assginTypeOpts: [],
      dictionaryQueryDefine: {
        '0003': 'assginTypeOpts'
      },
      // table
      goodsColumns: [
        {
          title: '序号',
          width: 70,
          align: 'center',
          fixed: 'left',
          scopedSlots: { customRender: 'serial' }
        },
        {
          title: '运单编号',
          dataIndex: 'waybillNo',
          key: 'waybillNo',
          width: 180,
          fixed: 'left'
        },
        {
          title: '客户名称',
          dataIndex: 'corpName',
          key: 'corpName',
          width: 220,
          fixed: 'left'
        },
        {
          title: '回单',
          dataIndex: 'attach',
          key: 'attach',
          scopedSlots: { customRender: 'attach' },
          width: 100,
          fixed: 'left'
        },
        {
          title: '货物名称',
          dataIndex: 'goodsName',
          key: 'goodsName',
          width: 150
        },
        {
          title: '装车时间',
          dataIndex: 'loadDate',
          key: 'loadDate',
          width: 150
        },
        {
          title: '货物包装',
          dataIndex: 'packageName',
          key: 'packageName',
          width: 150
        },
        {
          title: '装货方式',
          dataIndex: 'loadStyleName',
          key: 'loadStyleName',
          width: 150
        },
        {
          title: '重量',
          dataIndex: 'weight',
          key: 'weight',
          width: 100
        },
        {
          title: '体积',
          dataIndex: 'volume',
          key: 'volume',
          width: 100
        },
        {
          title: '数量',
          dataIndex: 'qty',
          key: 'qty',
          width: 100
        },
        {
          title: '起发省',
          dataIndex: 'fromProvinceName',
          key: 'fromProvinceName',
          width: 150
        },
        {
          title: '起发市',
          dataIndex: 'fromCityName',
          key: 'fromCityName',
          width: 150
        },
        {
          title: '起发区',
          dataIndex: 'fromAreaName',
          key: 'fromAreaName',
          width: 150
        },
        {
          title: '提货地址',
          dataIndex: 'fromAddress',
          key: 'fromAddress',
          width: 200
        },
        {
          title: '目的省',
          dataIndex: 'toProvinceName',
          key: 'toProvinceName',
          width: 150
        },
        {
          title: '目的市',
          dataIndex: 'toCityName',
          key: 'toCityName',
          width: 150
        },
        {
          title: '目的区',
          dataIndex: 'toAreaName',
          key: 'toAreaName',
          width: 150
        },
        {
          title: '卸货地址',
          dataIndex: 'toAddress',
          key: 'toAddress',
          width: 200
        },
        {
          title: '操作',
          key: 'action',
          fixed: 'right',
          width: 220,
          scopedSlots: { customRender: 'action' }
        }
      ],
      goodsData: [],
      attachColumns: [
        {
          title: '序号',
          width: 70,
          align: 'center',
          fixed: 'left',
          scopedSlots: { customRender: 'serial' }
        },
        {
          title: '附加费用',
          dataIndex: 'attachAmt',
          key: 'attachAmt',
          width: 500
        },
        {
          title: '备注',
          dataIndex: 'descr',
          key: 'descr',
          width: 1000
        }
      ],
      attachData: [],
      areaTreeData: []
    }
  },
  mounted () {
    this.loadBasicData()
    this.loadEditInfo()
  },
  computed: {
    ...mapGetters(['yesOrNoEnum'])
  },
  methods: {
    handleGoBack () {
      this.$router.back()
    },
    tabCallback (key) {
    },
    arrivalConfirm (record) {
      arrivalConfirm(record).then(res => {
        this.loadEditInfo()
      }).catch(err => {
        console.log('arrivalConfirm catch ', err)
      })
    },
    receiptUpload (record) {
       this.goodsRecord = record
    },
    handleReceiptChangeDone (receiptAttachs) {
      this.receiptAttachs = []
      this.goodsRecord.attach = attachsToString(receiptAttachs)
      receiptUpload(this.goodsRecord).then(res => {
        this.goodsRecord = {}
        this.loadEditInfo()
      }).catch(err => {
        console.log('receiptUpload catch ', err)
      })
    },
    filterFileUrl (file) {
       if (file) {
         return this.$filters.fileUrl(attachsToJson(file)[0].path)
       }
       return ''
    },
    handleAttachAmtChange (value, key, column) {
      const newData = [...this.attachData]
      const target = newData.filter(item => key === item.key)[0]
      if (target) {
        target[column] = value
        this.attachData = newData
      }
    },
    loadBasicData () {
      listAreaTree().then(res => {
        this.areaTreeData = res.data
      }).catch(err => {
        console.log('listAreaTree catch ', err)
      })
    },
    onFromAreaChange(value) {
      value.forEach((val, index) => {
        if (0 === index) {
          this.fromProvinceId = val
        } else if (1 === index) {
          this.fromCityId = val
        } else {
          this.fromAreaId = val
        }
      })
    },
    onToAreaChange(value) {
      value.forEach((val, index) => {
        if (0 === index) {
          this.toProvinceId = val
        } else if (1 === index) {
          this.toCityId = val
        } else {
          this.toAreaId = val
        }
      })
    },
    loadEditInfo () {
      const { form } = this
      getShipAssginById(this.$route.query.assignId).then(res => {
        if (typeof res.data.identitylicenseOneimg === 'string') {
            res.data.identitylicenseOneimg = attachsToJson(res.data.identitylicenseOneimg)
        }
        if (typeof res.data.identitylicenseTwoimg === 'string') {
            res.data.identitylicenseTwoimg = attachsToJson(res.data.identitylicenseTwoimg)
        }
        if (typeof res.data.driverlicenseOneimg === 'string') {
            res.data.driverlicenseOneimg = attachsToJson(res.data.driverlicenseOneimg)
        }
        if (typeof res.data.driverlicenseTwoimg === 'string') {
            res.data.driverlicenseTwoimg = attachsToJson(res.data.driverlicenseTwoimg)
        }
        if (typeof res.data.vehiclelicenseOneimg === 'string') {
          res.data.vehiclelicenseOneimg = attachsToJson(res.data.vehiclelicenseOneimg)
        }
        if (typeof res.data.vehiclelicenseTwoimg === 'string') {
            res.data.vehiclelicenseTwoimg = attachsToJson(res.data.vehiclelicenseTwoimg)
        }
        if (typeof res.data.operationlicenseOneimg === 'string') {
            res.data.operationlicenseOneimg = attachsToJson(res.data.operationlicenseOneimg)
        }
        if (typeof res.data.operationlicenseTwoimg === 'string') {
            res.data.operationlicenseTwoimg = attachsToJson(res.data.operationlicenseTwoimg)
        }
        if (typeof res.data.insurancepolicyOneimg === 'string') {
            res.data.insurancepolicyOneimg = attachsToJson(res.data.insurancepolicyOneimg)
        }
        if (typeof res.data.insurancepolicyTwoimg === 'string') {
            res.data.insurancepolicyTwoimg = attachsToJson(res.data.insurancepolicyTwoimg)
        }
        if (typeof res.data.otherlicenseOneimg === 'string') {
            res.data.otherlicenseOneimg = attachsToJson(res.data.otherlicenseOneimg)
        }
        if (typeof res.data.otherlicenseTwoimg === 'string') {
            res.data.otherlicenseTwoimg = attachsToJson(res.data.otherlicenseTwoimg)
        }

        const formData = pick(res.data, ['carNo','driverName', 'contractAmt', 'attachAmt', 'descr','identitylicenseOneimg', 'identitylicenseTwoimg', 'driverlicenseOneimg','driverlicenseTwoimg','vehiclelicenseOneimg','vehiclelicenseTwoimg','operationlicenseOneimg','operationlicenseTwoimg','insurancepolicyOneimg','insurancepolicyTwoimg', 'otherlicenseOneimg','otherlicenseTwoimg'])
        formData.fromArea = [res.data.fromProvinceId, res.data.fromCityId, res.data.fromAreaId]
        formData.toArea = [res.data.toProvinceId, res.data.toCityId, res.data.toAreaId]
        form.setFieldsValue(formData)
        this.fromProvinceId = res.data.fromProvinceId
        this.fromCityId = res.data.fromCityId
        this.fromAreaId = res.data.fromAreaId
        this.toProvinceId = res.data.toProvinceId
        this.toCityId = res.data.toCityId
        this.toAreaId = res.data.toAreaId
        this.assignId = res.data.assignId
        this.carId = res.data.carId
        this.driverId = res.data.driverId
        let attachs = res.data.attachs
        attachs.map(item => {
          item.key = item.attachId
        })
        this.attachData = attachs
        let assginGS = res.data.assginGS
        assginGS.map(item => {
          item.key = item.assigngId
        })
        this.goodsData = assginGS
      }).catch(err => {
        console.log('getShipAssginById catch ', err)
      })
    }
  }
}
</script>