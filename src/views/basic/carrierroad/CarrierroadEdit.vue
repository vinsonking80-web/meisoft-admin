<template>
  <div>
    <a-modal
      title="线路维护编辑"
      style="top: 50px;"
      :width="800"
      :destroyOnClose="true"
      :confirm-loading="loading"
      v-model="localVisible"
      @ok="handleOk">
      <a-form :form="form" class="form">
        <a-row class="form-row" :gutter="8">
          <a-col :span="12">
            <carrier-select-form
              label="专线公司"
              :formItemProps="{
                  labelCol,
                  wrapperCol
              }"
              :syncValue="syncValue"
              requiredMessages="请输入专线公司"
              required
            />
          </a-col>
        </a-row>
        <a-row class="form-row" :gutter="8">
          <a-col :span="12">
            <a-form-item
              :labelCol="labelCol"
              :wrapperCol="wrapperCol"
              label="起发城市"
            >
              <a-cascader
                :options="areaTreeData"
                @change="onFromAreaChange"
                placeholder="请选择起发城市"
                v-decorator="['fromArea',{rules: [{ required: true, message: '请选择起发城市'}]}]">
              </a-cascader>
            </a-form-item>
          </a-col>
          <a-col :span="12">
            <a-form-item
              :labelCol="labelCol"
              :wrapperCol="wrapperCol"
              label="目的城市"
            >
              <a-cascader
                :options="areaTreeData"
                @change="onToAreaChange"
                placeholder="请选择目的城市"
                v-decorator="['toArea',{rules: [{ required: true, message: '请选择目的城市'}]}]">
              </a-cascader>
            </a-form-item>
          </a-col>
        </a-row>
        <a-row class="form-row" :gutter="8">
          <a-col :span="12">
            <a-form-item
              :labelCol="labelCol"
              :wrapperCol="wrapperCol"
              label="重货价格"
            >
              <a-input
                placeholder="请输入重货价格"
                v-decorator="[
              'heavyPrice',
              {rules: [{ required: true, message: '请输入重货价格'}]}
            ]" addon-after="元/吨起"/>
            </a-form-item>
          </a-col>
          <a-col :span="12">
            <a-form-item
              :labelCol="labelCol"
              :wrapperCol="wrapperCol"
              label="泡货价格"
            >
              <a-input
                placeholder="请输入泡货价格"
                v-decorator="[
              'bulkyPrice',
              {rules: [{ required: true, message: '请输入泡货价格'}]}
            ]" addon-after="元/方起"/>
            </a-form-item>
          </a-col>
        </a-row>
        <a-card :hoverable="true">
          <a-row class="form-row" :gutter="8">
            <a-col :span="12">
              <a-form-item
                :labelCol="labelCol"
                :wrapperCol="wrapperCol"
                label="提货费"
              >
                <a-input
                  placeholder="请输入提货费"
                  v-decorator="[
              'pickAmt',
              {rules: [{ required: false, message: '请输入提货费'}]}
            ]" addon-after="元/票起" />
              </a-form-item>
            </a-col>
          </a-row>
          <a-card-meta>
            <a slot="title" class="card-avatar">免提货费门槛</a>
          </a-card-meta>
          <a-row class="form-row" :gutter="8">
            <a-col :span="12">
              <a-form-item
                :labelCol="labelCol"
                :wrapperCol="wrapperCol"
              >
                <a-input
                  placeholder="请输入吨"
                  v-decorator="[
              'pickWeight',
              {rules: [{ required: false, message: '请输入吨'}]}
            ]" addon-after="吨起"/>
              </a-form-item>
            </a-col>
            <a-col :span="12">
              <a-form-item
                :labelCol="labelCol"
                :wrapperCol="wrapperCol"
              >
                <a-input
                  placeholder="请输入方"
                  v-decorator="[
              'pickVolume',
              {rules: [{ required: false, message: '请输入方'}]}
            ]" addon-after="方起"/>
              </a-form-item>
            </a-col>
          </a-row>
        </a-card>
        <a-card :hoverable="true">
          <a-row class="form-row" :gutter="8">
            <a-col :span="12">
              <a-form-item
                :labelCol="labelCol"
                :wrapperCol="wrapperCol"
                label="派送费"
              >
                <a-input
                  placeholder="请输入派送费"
                  v-decorator="[
              'deliveryAmt',
              {rules: [{ required: false, message: '请输入派送费'}]}
            ]"  addon-after="元/票起"/>
              </a-form-item>
            </a-col>
          </a-row>
          <a-card-meta>
            <a slot="title" class="card-avatar">免派送费门槛</a>
          </a-card-meta>
          <a-row class="form-row" :gutter="8">
            <a-col :span="12">
              <a-form-item
                :labelCol="labelCol"
                :wrapperCol="wrapperCol"
              >
                <a-input
                  placeholder="请输入吨"
                  v-decorator="[
              'deliveryWeight',
              {rules: [{ required: false, message: '请输入吨'}]}
            ]" addon-after="吨起"/>
              </a-form-item>
            </a-col>
            <a-col :span="12">
              <a-form-item
                :labelCol="labelCol"
                :wrapperCol="wrapperCol"
              >
                <a-input
                  placeholder="请输入方"
                  v-decorator="[
              'deliveryVolume',
              {rules: [{ required: false, message: '请输入方'}]}
            ]" addon-after="方起"/>
              </a-form-item>
            </a-col>
          </a-row>
        </a-card>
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
              {rules: [{ required: true, message: '请输入联系人'}]}
            ]" />
            </a-form-item>
          </a-col>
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
              {rules: [{ required: true, message: '请输入联系电话'}]}
            ]" />
            </a-form-item>
          </a-col>
        </a-row>
        <a-row class="form-row" :gutter="8">
          <a-col :span="12">
            <a-form-item
              :labelCol="labelCol"
              :wrapperCol="wrapperCol"
              label="特殊说明"
            >
              <a-textarea rows="3" v-decorator="['descr', {rules: [{ required: false, message: '请输入备注' }]}]" />
            </a-form-item>
          </a-col>
        </a-row>
      </a-form>
    </a-modal>
  </div>
</template>

<script>
import pick from 'lodash.pick'
import { listAreaTree } from '@/api/basic/area'
import { getCarrierroadById, updateCarrierroad } from '@/api/basic/carrierroad'
import CarrierSelectForm from "@/views/components/carrier/CarrierSelectForm"

export default {
  name: 'CarrierroadEdit',
  components: {
    CarrierSelectForm
  },
  data () {
    return {
      labelCol: {
        span: 5
      },
      wrapperCol: {
        span: 19
      },
      form: this.$form.createForm(this),
      roadId: '',
      areaTreeData: [],
      fromProvinceId: '',
      fromCityId: '',
      fromAreaId: '',
      toProvinceId: '',
      toCityId: '',
      toAreaId: '',
      syncValue: [],
      loading: false,
      localVisible: false
    }
  },
  methods: {
    close() {
      this.localVisible = false
      this.$emit('handleOk')
    },
    open(id) {
      this.localVisible = true
      this.loadEditInfo(id)
      this.loadBasicData()
    },
    handleOk() {
      const {form: {validateFields}} = this
      validateFields((err, values) => {
        if (!err) {
          this.loading = true

          values.fromProvinceId = this.fromProvinceId
          values.fromCityId = this.fromCityId
          values.fromAreaId = this.fromAreaId
          values.toProvinceId = this.toProvinceId
          values.toCityId = this.toCityId
          values.toAreaId = this.toAreaId

          const did = {
            roadId: this.roadId
          }

          const dictJson = Object.assign(did, values);
          updateCarrierroad(dictJson).then(res => {
            this.$notification.success({
              message: '成功',
              description: `拖挂轮轴修改成功`
            })

            this.close()
          }).catch(err => {
            console.log('updateCarrierroad catch ', err)
          }).finally(() => {
            this.loading = false
          })
        }
      })
    },
    loadEditInfo(roadId) {
      const {form} = this
      getCarrierroadById(roadId).then(res => {
        const formData = pick(res.data, ['rexman', 'mobile', 'carrierId','heavyPrice','bulkyPrice','pickAmt','pickWeight','pickVolume','deliveryAmt','deliveryWeight','deliveryVolume','descr'])
        formData.fromArea = [res.data.fromProvinceId, res.data.fromCityId, res.data.fromAreaId]
        formData.toArea = [res.data.toProvinceId, res.data.toCityId, res.data.toAreaId]
        form.setFieldsValue(formData)
        this.fromProvinceId = res.data.fromProvinceId
        this.fromCityId = res.data.fromCityId
        this.fromAreaId = res.data.fromAreaId
        this.toProvinceId = res.data.toProvinceId
        this.toCityId = res.data.toCityId
        this.toAreaId = res.data.toAreaId

        this.roadId = res.data.roadId

        this.syncValue = [{text: res.data.carrierName, value: res.data.carrierId }]
      }).catch(err => {
        console.log('getCarrierroadById catch ', err)
      })
    },
    loadBasicData() {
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
