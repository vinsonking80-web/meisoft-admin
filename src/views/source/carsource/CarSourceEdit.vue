<template>
  <div>
    <a-modal
      title="发布车源编辑"
      style="top: 100px;"
      :width="800"
      :destroyOnClose="true"
      :confirm-loading="loading"
      v-model="localVisible"
      @ok="handleOk">
      <a-form :form="form" class="form">
        <a-row class="form-row" :gutter="8">
          <a-col :span="12">
            <carrier-select-form
              label="发布单位"
              :formItemProps="{
                  labelCol,
                  wrapperCol
              }"
              :syncValue="syncValue"
              requiredMessages="请输入发布单位"
              required
            />
          </a-col>
        </a-row>

        <a-row class="form-row" :gutter="8">
          <a-col :span="12">
            <a-form-item
              :labelCol="labelCol"
              :wrapperCol="wrapperCol"
              label="车源类型"
            >
              <a-select v-decorator="['typeId', {rules: [{ required: true, message: '请选择车源类型' }]}]" placeholder="请选择车源类型">
                <a-select-option v-for="carSourceType in carSourceTypes" :key="carSourceType.typeId">{{carSourceType.typeName}}</a-select-option>
              </a-select>
            </a-form-item>
          </a-col>
          <a-col :span="12">
            <a-form-item
              :labelCol="labelCol"
              :wrapperCol="wrapperCol"
              label="车牌号码"
            >
              <a-input
                placeholder="请输入车牌号码"
                v-decorator="[
              'carNo',
              {rules: [{ required: true, message: '请输入车牌号码'}]}
            ]" />
            </a-form-item>
          </a-col>
        </a-row>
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
              label="车型"
            >
              <a-select v-decorator="['cartypeId', {rules: [{ required: true, message: '请选择需求车型' }]}]" placeholder="请选择需求车型">
                <a-select-option v-for="carType in carTypes" :key="carType.typeId">{{carType.typeName}}</a-select-option>
              </a-select>
            </a-form-item>
          </a-col>
          <a-col :span="12">
            <a-form-item
              :labelCol="labelCol"
              :wrapperCol="wrapperCol"
              label="车长"
            >
              <a-select v-decorator="['carlengthId', {rules: [{ required: true, message: '请选择需求车长' }]}]" placeholder="请选择需求车长">
                <a-select-option v-for="carLength in carLengths" :key="carLength.lengthId">{{carLength.lengthName}}</a-select-option>
              </a-select>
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
              {rules: [{ required: true, message: '请输入联系人'}]}
            ]" />
            </a-form-item>
          </a-col>
          <a-col :span="12">
            <a-form-item
              :labelCol="labelCol"
              :wrapperCol="wrapperCol"
              label="手机"
            >
              <a-input
                placeholder="请输入手机"
                v-decorator="[
              'mobile',
              {rules: [{ required: true, message: '请输入手机'}]}
            ]" />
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
      </a-form>
    </a-modal>

  </div>
</template>

<script>
import pick from 'lodash.pick'
import { updateCarSource, getCarSourceById } from '@/api/source/carsource'
import { listAreaTree } from '@/api/basic/area'
import { listCarSourceTypeAll } from '@/api/basic/carsourcetype'
import { listCarTypeAll } from '@/api/basic/cartype'
import { listCarLengthAll } from '@/api/basic/carlength'
import CarrierSelectForm from "@/views/components/carrier/CarrierSelectForm"

export default {
  name: 'CarSourceEdit',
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
      loading: false,
      localVisible: false,
      version: '',
      sourceId: '',
      areaTreeData: [],
      fromProvinceId: '',
      fromCityId: '',
      fromAreaId: '',
      toProvinceId: '',
      toCityId: '',
      toAreaId: '',
      carTypes: [],
      carLengths: [],
      carSourceTypes: [],
      syncValue: []
    }
  },
  methods: {
    close () {
      this.localVisible = false
      this.$emit('handleOk')
    },
    open(id) {
      this.localVisible = true
      this.loadEditInfo(id)
      this.loadBasicData()
    },
    handleOk () {
      const { form: { validateFields } } = this
      validateFields((err, values) => {
        if (!err) {
          this.loading = true
          const did = {
            fromProvinceId: this.fromProvinceId,
            fromCityId: this.fromCityId,
            fromAreaId: this.fromAreaId,
            toProvinceId: this.toProvinceId,
            toCityId: this.toCityId,
            toAreaId: this.toAreaId,
            sourceId: this.sourceId,
            version: this.version
          }
          const dictJson = Object.assign(did, values);
          updateCarSource(dictJson).then(res => {
            this.$notification.success({
              message: '成功',
              description: `发布车源修改成功`
            })
            this.close()
          }).catch(err => {
            console.log('updateCarSource catch ', err)
          }).finally(() => {
            this.loading = false
          })
        }
      })
    },
    loadEditInfo (engineId) {
      const { form } = this
      getCarSourceById(engineId).then(res => {
        const formData = pick(res.data, ['carrierId','typeId','rexman', 'mobile', 'carNo', 'cartypeId', 'carlengthId', 'descr'])
        formData.fromArea = [res.data.fromProvinceId, res.data.fromCityId, res.data.fromAreaId]
        formData.toArea = [res.data.toProvinceId, res.data.toCityId, res.data.toAreaId]
        form.setFieldsValue(formData)
        this.fromProvinceId = res.data.fromProvinceId
        this.fromCityId = res.data.fromCityId
        this.fromAreaId = res.data.fromAreaId
        this.toProvinceId = res.data.toProvinceId
        this.toCityId = res.data.toCityId
        this.toAreaId = res.data.toAreaId

        this.sourceId = res.data.sourceId
        this.version = res.data.version

        this.syncValue = [{text: res.data.carrierName, value: res.data.carrierId }]
      }).catch(err => {
        console.log('getCarSourceById catch ', err)
      })
    },
    loadBasicData () {
      listAreaTree().then(res => {
        this.areaTreeData = res.data
      }).catch(err => {
        console.log('listAreaTree catch ', err)
      })

      listCarTypeAll().then(res => {
        this.carTypes = res.data
      }).catch(err => {
        console.log('listCarTypeAll catch ', err)
      })

      listCarSourceTypeAll().then(res => {
        this.carSourceTypes = res.data
      }).catch(err => {
        console.log('listCarSourceTypeAll catch ', err)
      })

      listCarLengthAll().then(res => {
        this.carLengths = res.data
      }).catch(err => {
        console.log('listCarLengthAll catch ', err)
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