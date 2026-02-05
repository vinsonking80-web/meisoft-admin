<template>
  <div>
    <a-card class="card" title="工具" :bordered="false">
      <a-tabs defaultActiveKey="1" :size="size" @change="tabCallback">
        <a-tab-pane tab="入网验证" key="1">
          <div class="table-page-search-wrapper">
            <a-form :form="checkVehicleForm" layout="inline">
              <a-row :gutter="48">
                <a-col :md="8" :sm="24">
                  <a-form-item label="车牌号码">
                    <a-input placeholder="请输入车牌号码" v-decorator="['vclN',{rules: [{ required: true, message: '请输入车牌号码'}]}]"/>
                  </a-form-item>
                </a-col>
                <a-col :md="8" :sm="24">
                  <a-form-item
                    :labelCol="labelCol"
                    :wrapperCol="wrapperCol"
                    label="车牌颜色"
                  >
                    <a-select v-decorator="['vco', {rules: [{ required: true, message: '请选择车牌颜色' }]}]" placeholder="请选择车牌颜色">
                      <a-select-option v-for="colorss in colors" :key="colorss.colorId">{{colorss.colorName}}</a-select-option>
                    </a-select>
                  </a-form-item>
                </a-col>
                <a-col :md="8" :sm="24">
                  <a-button type="primary" @click="handleCheckVehicle" :loading="loading">查询</a-button>
                </a-col>
              </a-row>
            </a-form>
          </div>
        </a-tab-pane>
        <a-tab-pane tab="车主验证" key="2" forceRender>
          <div class="table-page-search-wrapper">
            <a-form :form="checkOwnerByVclNoForm" layout="inline">
              <a-row :gutter="48">
                <a-col :md="6" :sm="24">
                  <a-form-item label="车牌号码">
                    <a-input placeholder="请输入车牌号码" v-decorator="['vclN',{rules: [{ required: true, message: '请输入车牌号码'}]}]"/>
                  </a-form-item>
                </a-col>
                <a-col :md="6" :sm="24">
                  <a-form-item label="车主姓名">
                    <a-input placeholder="请输入车主姓名" v-decorator="['ownerName',{rules: [{ required: true, message: '请输入车主姓名'}]}]"/>
                  </a-form-item>
                </a-col>
                <a-col :md="6" :sm="24">
                  <a-form-item label="车主联系电话">
                    <a-input placeholder="请输入车主联系电话" v-decorator="['ownerPhone',{rules: [{ required: true, message: '请输入车主联系电话'}]}]"/>
                  </a-form-item>
                </a-col>
                <a-col :md="6" :sm="24">
                  <a-button type="primary" @click="handleCheckOwnerByVclNo" :loading="loading">查询</a-button>
                </a-col>
              </a-row>
            </a-form>
          </div>
        </a-tab-pane>
        <a-tab-pane tab="位置验证" key="3">
          <div class="table-page-search-wrapper">
            <a-form :form="transTimeManageForm" layout="inline">
              <a-row :gutter="48">
                <a-col :md="8" :sm="24">
                  <a-form-item label="车牌号码">
                    <a-input placeholder="请输入车牌号码" v-decorator="['vclN',{rules: [{ required: true, message: '请输入车牌号码'}]}]"/>
                  </a-form-item>
                </a-col>
                <a-col :md="8" :sm="24">
                  <a-form-item
                    :labelCol="labelCol"
                    :wrapperCol="wrapperCol"
                    label="车牌颜色"
                  >
                    <a-select v-decorator="['vco', {rules: [{ required: true, message: '请选择车牌颜色' }]}]" placeholder="请选择车牌颜色">
                      <a-select-option v-for="colorss in colors" :key="colorss.colorId">{{colorss.colorName}}</a-select-option>
                    </a-select>
                  </a-form-item>
                </a-col>
                <a-col :md="8" :sm="24">
                  <a-button type="primary" @click="handleTransTimeManage" :loading="loading">查询</a-button>
                </a-col>
              </a-row>
            </a-form>
          </div>
        </a-tab-pane>
        <a-tab-pane tab="道路运输证查询" key="4">
          <div class="table-page-search-wrapper">
            <a-form :form="vehicleRoadLicenseForm" layout="inline">
              <a-row :gutter="48">
                <a-col :md="6" :sm="24">
                  <a-form-item label="车牌号码">
                    <a-input placeholder="请输入车牌号码" v-decorator="['vclN',{rules: [{ required: true, message: '请输入车牌号码'}]}]"/>
                  </a-form-item>
                </a-col>
                <a-col :md="6" :sm="24">
                  <a-form-item
                    :labelCol="labelCol"
                    :wrapperCol="wrapperCol"
                    label="车牌颜色"
                  >
                    <a-select v-decorator="['vco', {rules: [{ required: true, message: '请选择车牌颜色' }]}]" placeholder="请选择车牌颜色">
                      <a-select-option v-for="colorss in colors" :key="colorss.colorId">{{colorss.colorName}}</a-select-option>
                    </a-select>
                  </a-form-item>
                </a-col>
                <a-col :md="6" :sm="24">
                  <a-form-item label="道路运输证号">
                    <a-input placeholder="请输入道路运输证号" v-decorator="['vehicleRoadLicense',{rules: [{ required: true, message: '请输入道路运输证号'}]}]"/>
                  </a-form-item>
                </a-col>
                <a-col :md="6" :sm="24">
                  <a-button type="primary" @click="handleVehicleRoadLicense" :loading="loading">查询</a-button>
                </a-col>
              </a-row>
            </a-form>
          </div>
        </a-tab-pane>
      </a-tabs>

      <a-card class="card" title="查询结果" :bordered="false">
        <p style="font-size: 18px">{{result}}</p>
      </a-card>
    </a-card>
  </div>
</template>

<script>
import moment from 'moment'
import { listCarcolorAll } from '@/api/basic/carcolor'
import { checkVehicleExist, getVehicleRoadLicense, checkOwnerByVclNo, listTransTimeManage } from '@/api/sinoiov/sinoiov'

export default {
  name: 'MonitortoolList',
  components: {
  },
  data () {
    return {
      checkVehicleForm: this.$form.createForm(this),
      vehicleRoadLicenseForm: this.$form.createForm(this),
      checkOwnerByVclNoForm: this.$form.createForm(this),
      transTimeManageForm: this.$form.createForm(this),
      size: 'default',
      result: '',
      colors: [],
      loading: false
    }
  },
  created () {
    this.loadBasicData ()
  },
  methods: {
    tabCallback (key) {
      this.result = ''
      const { checkVehicleForm, vehicleRoadLicenseForm, checkOwnerByVclNoForm,  transTimeManageForm } = this
      checkVehicleForm.resetFields()
      vehicleRoadLicenseForm.resetFields()
      checkOwnerByVclNoForm.resetFields()
      transTimeManageForm.resetFields()
    },
    handleCheckVehicle () {
      const { checkVehicleForm: { validateFields } } = this
      validateFields((err, values) => {
        if (!err) {
          this.loading = true
          values.vclN = values.vclN + '_' + values.vco
          checkVehicleExist(values).then(res => {
            if (res.data === 'no') {
              this.result = '未入网'
            } else {
              this.result = '已入网,最新定位时间:' + moment(res.data * 1).format("YYYY-MM-DD HH:mm:ss")
            }
          }).catch(err => {
            console.log('checkVehicleExist catch ', err)
          }).finally(() => {
            this.loading = false
          })
        }
      })
    },
    handleCheckOwnerByVclNo () {
      const { checkOwnerByVclNoForm: { validateFields } } = this
      validateFields((err, values) => {
        if (!err) {
          this.loading = true
          checkOwnerByVclNo(values).then(res => {
            if (res.data === 'yes') {
              this.result = '验证通过'
            } else if (res.data === 'name') {
              this.result = '车主姓名不正确'
            } else {
              this.result = '车主手机号不正确'
            }
          }).catch(err => {
            console.log('checkOwnerByVclNo catch ', err)
          }).finally(() => {
            this.loading = false
          })
        }
      })
    },
    handleVehicleRoadLicense () {
      const { vehicleRoadLicenseForm: { validateFields } } = this
      validateFields((err, values) => {
        if (!err) {
          this.loading = true
          getVehicleRoadLicense(values).then(res => {
            this.result = res.data.ownerName + ',' + res.data.certificateState
          }).catch(err => {
            console.log('getVehicleRoadLicense catch ', err)
          }).finally(() => {
            this.loading = false
          })
        }
      })
    },
    handleTransTimeManage () {
      const { transTimeManageForm: { validateFields } } = this
      validateFields((err, values) => {
        if (!err) {
          this.loading = true
          values.vnos = values.vclN + '_' + values.vco
          listTransTimeManage(values).then(res => {
            this.result = res.data[0].adr + ',最新定位时间:' + moment(res.data[0].utc * 1).format("YYYY-MM-DD HH:mm:ss")
          }).catch(err => {
            console.log('listTransTimeManage catch ', err)
          }).finally(() => {
            this.loading = false
          })
        }
      })
    },
    loadBasicData () {
      listCarcolorAll().then(res => {
        this.colors = res.data
      }).catch(err => {
        console.log('listCarcolorAll catch ', err)
      })
    }
  }
}
</script>
