<template>
  <div>
    <a-modal
      title="常跑线路新增"
      style="top: 50px;"
      :width="500"
      :destroyOnClose="true"
      :confirm-loading="loading"
      v-model="localVisible"
      @ok="handleOk">
      <a-form :form="form" class="form">
        <a-row class="form-row" :gutter="8">
          <a-col :span="24">
            <car-select-form
              label="车牌号码"
              :formItemProps="{
                  labelCol,
                  wrapperCol
              }"
              requiredMessages="请输入车牌号码"
              required
            />
          </a-col>
        </a-row>
        <a-row class="form-row" :gutter="8">
          <a-col :span="24">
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
        </a-row>
        <a-row class="form-row" :gutter="8">
          <a-col :span="24">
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
          <a-col :span="24">
            <a-form-item
              :labelCol="labelCol"
              :wrapperCol="wrapperCol"
              label="描述"
            >
              <a-textarea rows="3" v-decorator="['descr', {rules: [{ required: false, message: '请输入描述' }]}]" />
            </a-form-item>
          </a-col>
          <a-col :span="12">
          </a-col>
        </a-row>
      </a-form>
    </a-modal>
  </div>
</template>

<script>
import { listAreaTree } from '@/api/basic/area'
import CarSelectForm from "@/views/components/car/CarSelectForm"
import { saveCarroad } from '@/api/basic/carroad'

export default {
  name: 'CarroadAdd',
  components: {
    CarSelectForm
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
      carId: '',
      areaTreeData: [],
      fromProvinceId: '',
      fromCityId: '',
      fromAreaId: '',
      toProvinceId: '',
      toCityId: '',
      toAreaId: ''
    }
  },
  methods: {
    close () {
      this.localVisible = false
      this.$emit('handleOk')
    },
    open() {
      this.localVisible = true
      this.loadBasicData ()
    },
    loadBasicData (){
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
    handleCarSearch() {
      this.$refs.carSelect.open()
    },
    handleCarChange(selectedRows) {
      this.carId = selectedRows[0].carId
      const { form } = this
      form.setFieldsValue({carNo: selectedRows[0].carNo})
    },
    handleOk () {
      const { form: { validateFields } } = this
      validateFields((err, values) => {
        if (!err) {
          this.loading = true
          values.carId = this.carId
          values.fromProvinceId = this.fromProvinceId
          values.fromCityId = this.fromCityId
          values.fromAreaId = this.fromAreaId
          values.toProvinceId = this.toProvinceId
          values.toCityId = this.toCityId
          values.toAreaId = this.toAreaId
          saveCarroad(values).then(res => {
            this.$notification.success({
              message: '成功',
              description: `常跑线路保存成功`
            })
            this.loading = false
            this.close()
          }).catch(err => {
            console.log('saveAxle catch ', err)
          }).finally(() => {
            this.loading = false
          })
        }
      })
    }
  }
}
</script>
