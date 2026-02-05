<template>
  <div>
    <a-modal
      title="挂靠车辆新建"
      style="top: 100px;"
      :width="800"
      :destroyOnClose="true"
      :confirm-loading="loading"
      v-model="localVisible"
      @ok="handleOk">
      <a-form :form="form" class="form">

        <a-row class="form-row" :gutter="8">
          <a-col :span="24">
            <a-form-item
              :labelCol="labelCol"
              :wrapperCol="wrapperCol"
              label="企业名称"
            >
              <a-input-search
                placeholder="请选择企业"
                readOnly
                @search="handleCorpSearch"
                v-decorator="[
                'corpName',
                {rules: [{ required: true, message: '请选择企业'}]}]"
              />
            </a-form-item>
          </a-col>
        </a-row>
        <a-row class="form-row" :gutter="8">
          <a-col :span="24">
          <a-form-item
            :labelCol="labelCol"
            :wrapperCol="wrapperCol"
            label="挂靠车辆"
          >
            <a-input-search
              placeholder="请选择挂靠车辆"
              readOnly
              @search="handleCarSearch"
              v-decorator="[
                'carNo',
                {rules: [{ required: true, message: '请选择挂靠车辆'}]}]"
            />
          </a-form-item>
          </a-col>
        </a-row>

      </a-form>
    </a-modal>
    <corp-select-list ref="corpSelect" @change="handleCorpChange"/>
    <car-select-list ref="carSelect" @change="handleCarChange"/>
  </div>
</template>

<script>
import { saveCorpCar } from '@/api/basic/corpcar'
import CorpSelectList from "../../components/corp/CorpSelectList"
import CarSelectList from "../../components/car/CarSelectList";

export default {
  name: 'CorpCarAdd',
  components: {
    CarSelectList,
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
      carId: ''
    }
  },
  methods: {
    close () {
      this.localVisible = false
      this.$emit('handleOk')
    },
    open() {
      this.localVisible = true
    },
    handleOk () {
      const { form: { validateFields } } = this
      validateFields((err, values) => {
        if (!err) {
          this.loading = true
          values.corpId = this.corpId
          values.carId = this.carId
          saveCorpCar(values).then(res => {
            this.$notification.success({
              message: '成功',
              description: `挂靠车辆保存成功`
            })
            this.close()
          }).catch(err => {
            console.log('saveCorpCar catch ', err)
          }).finally(() => {
            this.loading = false
          })
        }
      })
    },
    handleCorpSearch() {
      this.$refs.corpSelect.open()
    },
    handleCarSearch() {
      this.$refs.carSelect.open()
    },
    handleCorpChange(selectedRows) {
      const { form } = this
      this.corpId = selectedRows[0].corpId
      form.setFieldsValue({corpName: selectedRows[0].corpName})
    },
    handleCarChange(selectedRows) {
      const { form } = this
      this.carId = selectedRows[0].carId
      form.setFieldsValue({carNo: selectedRows[0].carNo})
    }
  }
}
</script>
