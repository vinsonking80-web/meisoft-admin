<template>
  <div>
    <a-modal
      title="线路费率新建"
      style="top: 100px;"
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
              label="公司名称"
            >
              <a-input-search
                placeholder="请选择公司名称"
                readOnly
                @search="handleCorpSearch"
                v-decorator="[
                  'corpName',
                  {rules: [{ required: true, message: '请选择公司名称'}]}]"
              />
            </a-form-item>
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
        </a-row>
        <a-row class="form-row" :gutter="8">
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
              label="单位"
            >
              <a-select v-decorator="['unitId', {rules: [{ required: true, message: '请选择单位' }]}]" placeholder="请选择单位">
                <a-select-option v-for="pack in units" :key="pack.unitId">{{pack.unitName}}</a-select-option>
              </a-select>
            </a-form-item>
          </a-col>
        </a-row>
        <a-row class="form-row" :gutter="8">
          <a-col :span="12">
            <a-form-item
              :labelCol="labelCol"
              :wrapperCol="wrapperCol"
              label="单价"
            >
              <a-input-number :min="1" style="width: 100%" v-decorator="['price', {rules: [{ required: true, message: '请输入单价' }]}]" />
            </a-form-item>
          </a-col>
        </a-row>
      </a-form>
    </a-modal>
    <car-select-list ref="corpSelect" @change="handleCorpChange"/>
  </div>
</template>

<script>
import { listAreaTree } from '@/api/basic/area'
import { listUnitAll } from '@/api/basic/unit'
import CorpSelectList from "../../components/corp/CorpSelectList"
import { saveRoadrate } from '@/api/basic/roadrate'

export default {
  name: 'RoadrateAdd',
  components: {
    CorpSelectList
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
      localVisible: false,
      corpId: '',
      unitId: '',
      units: [],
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
      this.loadBasicData()
    },
    loadBasicData (){
      listUnitAll().then(res => {
        this.units = res.data
      }).catch(err => {
        console.log('listUnitAll catch ', err)
      })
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
    handleCorpSearch() {
      this.$refs.corpSelect.open()
    },
    handleCorpChange(selectedRows) {
      this.corpId = selectedRows[0].corpId
      const { form } = this
      form.setFieldsValue({corpName: selectedRows[0].corpName})
    },
    handleOk () {
      const { form: { validateFields } } = this
      validateFields((err, values) => {
        if (!err) {
          this.loading = true
          values.corpId = this.corpId
          values.fromProvinceId = this.fromProvinceId
          values.fromCityId = this.fromCityId
          values.fromAreaId = this.fromAreaId
          values.toProvinceId = this.toProvinceId
          values.toCityId = this.toCityId
          values.toAreaId = this.toAreaId
          saveRoadrate(values).then(res => {
            this.$notification.success({
              message: '成功',
              description: `线路费率保存成功`
            })
            this.close()
          }).catch(err => {
            console.log('saveRoadrate catch ', err)
          }).finally(() => {
            this.loading = false
          })
        }
      })
    }
  }
}
</script>
