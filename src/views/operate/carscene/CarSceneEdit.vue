<template>
  <div>
    <a-form @submit="handleSubmit" :form="form" class="form">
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
                v-decorator="['fromArea',{rules: [{ required: true, message: '请选择起发区域'}]}]">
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
                v-decorator="['toArea',{rules: [{ required: true, message: '请选择目的区域'}]}]">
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
              <a-input-search
                placeholder="请选择车辆"
                readOnly
                v-decorator="[
                  'carNo',
                  {rules: [{ required: true, message: '请选择车辆'}]}]"
              />
            </a-form-item>
          </a-col>
          <a-col :span="12">
            <a-form-item
              :labelCol="labelCol"
              :wrapperCol="wrapperCol"
              label="司机姓名"
            >
              <a-input-search
                placeholder="请选择司机"
                readOnly
                v-decorator="[
                  'driverName',
                  {rules: [{ required: true, message: '请选择司机'}]}]"
              />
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
              <a-input-number :min="1" style="width: 100%" v-decorator="['contractAmt', {rules: [{ required: true, message: '请输入协议运费' }]}]" />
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
              required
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
              required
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
              required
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
              required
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
            required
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
              required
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
              required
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
              required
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
              required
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
              required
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
              required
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
              required
            />
          </a-col>
        </a-row >
      </a-card>

      <a-card class="card" title="派遣订单信息" :bordered="false">
        <a-tabs defaultActiveKey="1" @change="tabCallback">
          <a-tab-pane tab="发货订单" key="1">
            <a-table
              :columns="goodsColumns"
              :dataSource="goodsData"
              :pagination="false"
              :scroll="{x: 1024}"
            >
              <template v-for="(col, i) in ['waybillNo', 'custName', 'goodsName','loadDate','packageName','loadStyleName','weight','volume','qty','fromProvinceName','fromCityName','fromAreaName','fromAddress','toProvinceName','toCityName','toAreaName','toAddress']" :slot="col" slot-scope="text, record">
                <template>{{ text }}</template>
              </template>
            </a-table>
          </a-tab-pane>
          <a-tab-pane tab="附加费用" key="2">
            <a-table
              :columns="attachColumns"
              :dataSource="attachData"
              :pagination="false"
            >
              <template v-for="(col, i) in ['attachAmt', 'descr']" :slot="col" slot-scope="text, record">
                <a-form-item v-if="col === 'attachAmt'">
                  <a-input-number
                    :min="1"
                    :key="col"
                    style="width: 100%"
                    v-decorator="[record.key + col,{rules: [{ required: true, message: '请输入附加费用'}], initialValue: text}]"
                  />
                </a-form-item>
                <a-form-item
                  v-else>
                  <a-input
                    :key="col"
                    style="width: 100%"
                    v-decorator="[record.key + col,{rules: [{ required: true, message: '请输入备注'}], initialValue: text}]"
                  />
                </a-form-item>
              </template>
            </a-table>
          </a-tab-pane>
        </a-tabs>
      </a-card>
    </a-form>


    <!-- fixed footer toolbar -->
    <footer-tool-bar :style="{ width: isSideMenu() && isDesktop() ? `calc(100% - ${sidebarOpened ? 256 : 80}px)` : '100%'}">
      <a-button type="primary" @click="handleSubmit" :loading="loading" v-if="sceneStatus.type === yesOrNoEnum.no.type">确认</a-button>
      <a-button style="margin-left: 8px" type="primary" @click="handleContract()" :loading="loading" v-if="sceneStatus.type === yesOrNoEnum.yes.type">合同</a-button>
      <a-button style="margin-left: 8px" @click="handleGoBack">返回</a-button>
    </footer-tool-bar>

  </div>
</template>

<script>
import pick from 'lodash.pick'
import { mapGetters } from 'vuex'
import FooterToolBar from '@/components/FooterToolbar'
import { mixin, mixinDevice, mixinDictionary } from '@/utils/mixin'
import UploadInForm from '@/views/components/upload/UploadInForm'
import { attachsToString, attachsToJson } from '@/utils/util'
import { listAreaTree } from '@/api/basic/area'
import { sceneCheck, getShipAssginById, generateShipAssginContractNo } from '@/api/operate/assgin'
import { showToPdf } from '@/utils/print'

export default {
  name: 'CarSceneEdit',
  mixins: [mixin, mixinDevice, mixinDictionary],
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
      loading: false,
      areaTreeData: [],
      fromProvinceId: '',
      fromCityId: '',
      fromAreaId: '',
      toProvinceId: '',
      toCityId: '',
      toAreaId: '',
      driverId: '',
      carId: '',
      sceneStatus: {},
      assginTypeOpts: [],
      dictionaryQueryDefine: {
        '0003': 'assginTypeOpts'
      },
      // table
      goodsColumns: [
        {
          title: '运单编号',
          dataIndex: 'waybillNo',
          key: 'waybillNo',
          width: 180,
          fixed: 'left',
          scopedSlots: { customRender: 'waybillNo' }
        },
        {
          title: '客户名称',
          dataIndex: 'corpName',
          key: 'corpName',
          width: 200,
          scopedSlots: { customRender: 'corpName' }
        },
        {
          title: '货物名称',
          dataIndex: 'goodsName',
          key: 'goodsName',
          width: 150,
          scopedSlots: { customRender: 'goodsName' }
        },
        {
          title: '装车时间',
          dataIndex: 'loadDate',
          key: 'loadDate',
          width: 150,
          scopedSlots: { customRender: 'loadDate' }
        },
        {
          title: '货物包装',
          dataIndex: 'packageName',
          key: 'packageName',
          width: 150,
          scopedSlots: { customRender: 'packageName' }
        },
        {
          title: '装货方式',
          dataIndex: 'loadStyleName',
          key: 'loadStyleName',
          width: 150,
          scopedSlots: { customRender: 'loadStyleName' }
        },
        {
          title: '重量',
          dataIndex: 'weight',
          key: 'weight',
          width: 100,
          scopedSlots: { customRender: 'weight' }
        },
        {
          title: '体积',
          dataIndex: 'volume',
          key: 'volume',
          width: 100,
          scopedSlots: { customRender: 'volume' }
        },
        {
          title: '数量',
          dataIndex: 'qty',
          key: 'qty',
          width: 100,
          scopedSlots: { customRender: 'qty' }
        },
        {
          title: '起发省',
          dataIndex: 'fromProvinceName',
          key: 'fromProvinceName',
          width: 150,
          scopedSlots: { customRender: 'fromProvinceName' }
        },
        {
          title: '起发市',
          dataIndex: 'fromCityName',
          key: 'fromCityName',
          width: 150,
          scopedSlots: { customRender: 'fromCityName' }
        },
        {
          title: '起发区',
          dataIndex: 'fromAreaName',
          key: 'fromAreaName',
          width: 150,
          scopedSlots: { customRender: 'fromAreaName' }
        },
        {
          title: '提货地址',
          dataIndex: 'fromAddress',
          key: 'fromAddress',
          width: 200,
          scopedSlots: { customRender: 'fromAddress' }
        },
        {
          title: '目的省',
          dataIndex: 'toProvinceName',
          key: 'toProvinceName',
          width: 150,
          scopedSlots: { customRender: 'toProvinceName' }
        },
        {
          title: '目的市',
          dataIndex: 'toCityName',
          key: 'toCityName',
          width: 150,
          scopedSlots: { customRender: 'toCityName' }
        },
        {
          title: '目的区',
          dataIndex: 'toAreaName',
          key: 'toAreaName',
          width: 150,
          scopedSlots: { customRender: 'toAreaName' }
        },
        {
          title: '卸货地址',
          dataIndex: 'toAddress',
          key: 'toAddress',
          width: 200,
          scopedSlots: { customRender: 'toAddress' }
        }
      ],
      goodsData: [],
      attachColumns: [
        {
          title: '附加费用',
          dataIndex: 'attachAmt',
          key: 'attachAmt',
          width: 150,
          scopedSlots: { customRender: 'attachAmt' }
        },
        {
          title: '备注',
          dataIndex: 'descr',
          key: 'descr',
          width: 200,
          scopedSlots: { customRender: 'descr' }
        }
      ],
      attachData: []
    }
  },
  mounted () {
    this.loadEditInfo()
  },
  computed: {
    ...mapGetters(['assginStatusEnum', 'yesOrNoEnum'])
  },
  methods: {
    handleGoBack () {
      this.$router.back()
    },
    tabCallback (key) {
    },
    handleSubmit () {
      const { form: { validateFields } } = this
      validateFields((err, values) => {
        if (!err) {
          this.loading = true
          sceneCheck({assignId: this.assignId}).then(res => {
            this.$notification.success({
              message: '成功',
              description: `车辆安检成功`
            })
            this.loading = false
            this.handleGoBack()
          }).catch(err => {
            this.loading = false
            console.log('sceneCheck catch ', err)
          })
        }
      })
    },
    handleContract () {
      this.loading = true
      generateShipAssginContractNo(this.$route.query.assignId).then(res => {
        showToPdf('car.ureport.xml',{},() => {
          this.loading = false
        })
      }).catch(err => {
        this.loading = false
        console.log('generateShipAssginContractNo catch ', err)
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
        this.assignId = res.data.assignId
        this.fromProvinceId = res.data.fromProvinceId
        this.fromCityId = res.data.fromCityId
        this.fromAreaId = res.data.fromAreaId
        this.toProvinceId = res.data.toProvinceId
        this.toCityId = res.data.toCityId
        this.toAreaId = res.data.toAreaId
        this.carId = res.data.carId
        this.driverId = res.data.driverId
        this.sceneStatus = res.data.sceneStatus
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

        this.loadBasicData()
      }).catch(err => {
        console.log('getShipAssginById catch ', err)
      })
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
    }
  }
}
</script>