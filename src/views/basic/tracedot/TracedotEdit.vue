<template>
  <div>
    <a-modal
      title="跟踪节点编辑"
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
              label="节点名称"
            >
              <a-input placeholder="请输入节点名称" v-decorator="['tracedotName',{rules: [{ required: true, message: '请输入节点名称'}]}]" />
            </a-form-item>
          </a-col>
        </a-row>

        <a-row class="form-row" :gutter="8">
          <a-col :span="24">
            <a-form-item
              :labelCol="labelCol"
              :wrapperCol="wrapperCol"
              label="节点描述"
            >
              <a-input placeholder="请输入节点描述" v-decorator="['descr',{rules: [{ required: false, message: '请输入节点描述'}]}]" />
            </a-form-item>
          </a-col>
        </a-row>

      </a-form>
    </a-modal>
  </div>
</template>

<script>
import pick from 'lodash.pick'
import { getTracedotById, updateTracedot } from '@/api/basic/tracedot'

export default {
  name: 'TracedotEdit',
  data () {
    return {
      labelCol: {
        span: 5
      },
      wrapperCol: {
        span: 19
      },
      form: this.$form.createForm(this),
      tracedotId: '',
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
          values.tracedotId = this.tracedotId
          updateTracedot(values).then(res => {
            this.$notification.success({
              message: '成功',
              description: `跟踪节点修改成功`
            })
            this.close()
          }).catch(err => {
            console.log('updateTracedot catch ', err)
          }).finally(() => {
            this.loading = false
          })
        }
      })
    },
    loadEditInfo (tracedotId) {
      const { form } = this
      getTracedotById(tracedotId).then(res => {
        const formData = pick(res.data, ['tracedotName','descr'])
        form.setFieldsValue(formData)
        this.tracedotId = res.data.tracedotId
      }).catch(err => {
        console.log('getTracedotById catch ', err)
      })
    }
  }
}
</script>
