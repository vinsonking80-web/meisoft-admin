<template>
  <div>
    <a-modal
      title="计量单位编辑"
      style="top: 100px;"
      :width="500"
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
              label="单位名称"
            >
              <a-input
                placeholder="请输入单位名称"
                v-decorator="[
              'unitName',
              {rules: [{ required: true, message: '请输入单位名称'}]}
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
import { getUnitById, updateUnit } from '@/api/basic/unit'

export default {
  name: 'UnitEdit',
  data () {
    return {
      labelCol: {
        span: 5
      },
      wrapperCol: {
        span: 19
      },
      form: this.$form.createForm(this),
      unitId: '',
      loading: false,
      localVisible: false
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
          const did = {
            unitId: this.unitId
          }
          const dictJson = Object.assign(did, values);
          updateUnit(dictJson).then(res => {
            this.$notification.success({
              message: '成功',
              description: `单位名称修改成功`
            })
            this.close()
          }).catch(err => {
            console.log('updateUnit catch ', err)
          }).finally(() => {
            this.loading = false
          })
        }
      })
    },
    loadEditInfo (unitId) {
      const { form } = this
      getUnitById(unitId).then(res => {
        const formData = pick(res.data, ['unitName'])
        form.setFieldsValue(formData)
        this.unitId = res.data.unitId
      }).catch(err => {
        console.log('getUnitById catch ', err)
      })
    }
  }
}
</script>
