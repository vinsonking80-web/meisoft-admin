<template>
  <div>
    <a-modal
      title="收货人地址新建"
      style="top: 50px;"
      :width="600"
      :destroyOnClose="true"
      :confirm-loading="loading"
      v-model="localVisible"
      @ok="handleOk">
      <a-form :form="form" class="form">
        <a-row class="form-row" :gutter="8">
          <a-col :span="24">
            <client-select-form
              label="客户名称"
              :formItemProps="{
                  labelCol,
                  wrapperCol
              }"
              requiredMessages="请输入客户名称"
              required
            />
          </a-col>
        </a-row>
        <a-row class="form-row" :gutter="8">
          <a-col :span="24">
            <a-form-item
              :labelCol="labelCol"
              :wrapperCol="wrapperCol"
              label="收货姓名"
            >
              <a-input
                placeholder="请输入收货姓名"
                v-decorator="[
              'deliverName',
              {rules: [{ required: true, message: '请输入收货姓名'}]}
            ]" />
            </a-form-item>
          </a-col>
        </a-row>
        <a-row class="form-row" :gutter="8">
          <a-col :span="24">
            <a-form-item
              :labelCol="labelCol"
              :wrapperCol="wrapperCol"
              label="收货人电话"
            >
              <a-input
                placeholder="请输入收货人电话"
                v-decorator="[
              'mobile',
              {rules: [{ required: true, message: '请输入收货人电话'}]}
            ]" />
            </a-form-item>
          </a-col>
        </a-row>
        <a-row class="form-row" :gutter="8">
          <a-col :span="24">
            <a-form-item
              :labelCol="labelCol"
              :wrapperCol="wrapperCol"
              label="卸货地址"
            >
              <a-cascader
                :options="areaTreeData"
                @change="onAreaChange"
                placeholder="请选择卸货地址"
                v-decorator="['deliverArea',{rules: [{ required: true, message: '请选择装货地址'}]}]">
              </a-cascader>
            </a-form-item>
          </a-col>
        </a-row>
        <a-row class="form-row" :gutter="8">
          <a-col :span="24">
            <a-form-item
              :labelCol="labelCol"
              :wrapperCol="wrapperCol"
              label="卸货详细地址"
            >
              <a-textarea rows="4" v-decorator="['address', {rules: [{ required: true, message: '请输入详细地址' }]}]" />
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
              <a-textarea rows="4" v-decorator="['descr', {rules: [{ required: false, message: '请输入描述'}]}]" />
            </a-form-item>
          </a-col>
        </a-row>
      </a-form>
    </a-modal>
  </div>
</template>

<script>
import { saveClientDeliverAddress } from '@/api/basic/clientdeliveraddress'
import ClientSelectForm from "@/views/components/client/ClientSelectForm"
import { listAreaTree } from '@/api/basic/area'

export default {
  name: 'ClientdeliveraddressAdd',
  components: {
    ClientSelectForm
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
      areaTreeData: [],
      provinceId: '',
      cityId: '',
      areaId: ''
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
    handleOk () {
      const { form: { validateFields } } = this
      validateFields((err, values) => {
        if (!err) {
          this.loading = true
          values.provinceId = this.provinceId
          values.cityId = this.cityId
          values.areaId = this.areaId
          saveClientDeliverAddress(values).then(res => {
            this.$notification.success({
              message: '成功',
              description: `收货地址保存成功`
            })
            this.close()
          }).catch(err => {
            console.log('saveClientDeliverAddress catch ', err)
          }).finally(() => {
            this.loading = false
          })
        }
      })
    },
    loadBasicData () {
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
