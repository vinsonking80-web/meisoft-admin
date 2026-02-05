<template>
  <div>
    <a-modal
      title="挂靠车辆编辑"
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
import pick from 'lodash.pick'
import { getCorpCarById, updateCorpCar } from '@/api/basic/corpcar'
import CorpSelectList from "../../components/corp/CorpSelectList"
import CarSelectList from "../../components/car/CarSelectList";

export default {
  name: 'CorpCarEdit',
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
      carId: '',
      corpcarId: ''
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
    },
    handleOk () {
      const { form: { validateFields } } = this
      validateFields((err, values) => {
        if (!err) {
          this.loading = true
          values.carId = this.carId
          values.corpId = this.corpId
          values.corpcarId = this.corpcarId
          updateCorpCar(values).then(res => {
            this.$notification.success({
              message: '成功',
              description: `挂靠车辆修改成功`
            })
            this.close()
          }).catch(err => {
            console.log('updateCorpCar catch ', err)
          }).finally(() => {
            this.loading = false
          })
        }
      })
    },
    loadEditInfo (corpcarId) {
      const { form } = this
      getCorpCarById(corpcarId).then(res => {
        const formData = pick(res.data, ['corpName', 'carNo'])
        form.setFieldsValue(formData)
        this.carId = res.data.carId
        this.corpId = res.data.corpId
        this.corpcarId = res.data.corpcarId
      }).catch(err => {
        console.log('getCorpCarById catch ', err)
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
