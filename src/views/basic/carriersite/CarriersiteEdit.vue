<template>
  <div>
    <a-modal
      title="网点编辑"
      style="top: 100px;"
      :width="800"
      :destroyOnClose="true"
      :confirm-loading="loading"
      v-model="localVisible"
      @ok="handleOk">
      <a-form :form="form" class="form">

        <a-row class="form-row" :gutter="8">
          <a-col :span="24">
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
          <a-col :span="24">
            <a-form-item
              :labelCol="labelCol"
              :wrapperCol="wrapperCol"
              label="网点名称"
            >
              <a-input
                placeholder="请输入网点名称"
                v-decorator="[
              'siteName',
              {rules: [{ required: true, message: '请输入网点名称'}]}
            ]" />
            </a-form-item>
          </a-col>
        </a-row>

        <a-row class="form-row" :gutter="8">
          <a-col :span="24">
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
        </a-row>

        <a-row class="form-row" :gutter="8">
          <a-col :span="24">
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
        <a-col :span="24">
          <a-form-item
            :labelCol="labelCol"
            :wrapperCol="wrapperCol"
            label="所在城市"
          >
            <a-cascader
              :options="areaTreeData"
              @change="onAreaChange"
              placeholder="请选择城市"
              v-decorator="['cityArea',{rules: [{ required: true, message: '请选择城市'}]}]">
            </a-cascader>
          </a-form-item>
        </a-col>
        </a-row>

        <a-row class="form-row" :gutter="8">
          <a-col :span="24">
            <a-form-item
              :labelCol="labelCol"
              :wrapperCol="wrapperCol"
              label="详细地址"
            >
              <a-input
                placeholder="请输入详细地址"
                v-decorator="[
              'address',
              {rules: [{ required: true, message: '请输入详细地址'}]}
            ]" />
            </a-form-item>
          </a-col>
        </a-row>

      </a-form>
    </a-modal>

  </div>
</template>

<script>
import pick from 'lodash.pick'
import { getCarriersiteById, updateCarriersite } from '@/api/basic/carriersite'
import { listAreaTree } from '@/api/basic/area'
import CarrierSelectForm from "@/views/components/carrier/CarrierSelectForm"

export default {
  name: 'CarriersiteEdit',
  components: {
    CarrierSelectForm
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
      siteId: '',
      loading: false,
      localVisible: false,
      areaTreeData: [],
      provinceId: '',
      cityId: '',
      areaId: '',
      syncValue: []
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
          values.provinceId = this.provinceId
          values.cityId = this.cityId
          values.areaId = this.areaId

          const did = {
            siteId: this.siteId
          }
          const dictJson = Object.assign(did, values);

          updateCarriersite(dictJson).then(res => {
            this.$notification.success({
              message: '成功',
              description: `网点修改成功`
            })
            this.close()
          }).catch(err => {
            console.log('updateCarriersite catch ', err)
          }).finally(() => {
            this.loading = false
          })
        }
      })
    },
    loadEditInfo(siteId) {
      const {form} = this
      getCarriersiteById(siteId).then(res => {
        const formData = pick(res.data, ['carrierId', 'siteName', 'rexman', 'mobile', 'address'])
        formData.cityArea = [res.data.provinceId, res.data.cityId, res.data.areaId]

        form.setFieldsValue(formData)

        this.provinceId = res.data.provinceId
        this.cityId = res.data.cityId
        this.areaId = res.data.areaId
        this.siteId = res.data.siteId

        this.syncValue = [{text: res.data.carrierName, value: res.data.carrierId }]
      }).catch(err => {
        console.log('getCarriersiteById catch ', err)
      })
    },
    loadBasicData() {
      listAreaTree().then(res => {
        this.areaTreeData = res.data
      }).catch(err => {
        console.log('listAreaTree catch ', err)
      })
    },
    onAreaChange(value) {
      value.forEach((val, index) => {
        if (0 === index) {
          this.provinceId = val
        } else if (1 === index) {
          this.cityId = val
        } else {
          this.areaId = val
        }
      })
    }
  }
}
</script>
