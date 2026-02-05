<template>
  <div>
    <a-modal
      title="货物名称编辑"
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
              label="货物名称"
            >
              <a-input
                placeholder="请输入货物名称"
                v-decorator="[
              'goodsName',
              {rules: [{ required: true, message: '请输入货物名称'}]}
            ]" />
            </a-form-item>
          </a-col>
        </a-row>
        <a-row class="form-row" :gutter="8">
          <a-col :span="24">
            <a-form-item
              :labelCol="labelCol"
              :wrapperCol="wrapperCol"
              label="排序序号"
            >
              <a-input
                placeholder="请输入排序序号"
                v-decorator="[
              'seqnum',
              {rules: [{ required: true, message: '请输入排序序号'}]}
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
import { getGoodsById, updateGoods } from '@/api/basic/goods'

export default {
  name: 'GoodsEdit',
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
      goodsId: '',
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
            goodsId: this.goodsId
          }
          const dictJson = Object.assign(did, values);
          updateGoods(dictJson).then(res => {
            this.$notification.success({
              message: '成功',
              description: `货物名称修改成功`
            })
            this.close()
          }).catch(err => {
            console.log('updateGoods catch ', err)
          }).finally(() => {
            this.loading = false
          })
        }
      })
    },
    loadEditInfo (goodsId) {
      const { form } = this
      getGoodsById(goodsId).then(res => {
        const formData = pick(res.data, ['goodsName','seqnum'])
        form.setFieldsValue(formData)
        this.goodsId = res.data.goodsId
      }).catch(err => {
        console.log('getGoodsById catch ', err)
      })
    }
  }
}
</script>
