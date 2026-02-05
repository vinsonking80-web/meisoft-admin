<template>
  <div>
    <a-modal
      title="请假申请"
      :width="900"
      :bodyStyle="{ height:'550px', overflowY: 'auto'}"
      :destroyOnClose="true"
      :confirm-loading="loading"
      v-model="localVisible">

      <template slot="footer">
        <a-button @click="localVisible = false">取消</a-button>
        <a-button type="danger" :loading="loading" @click="handleSave">保存</a-button>
        <a-button type="primary" :loading="loading" @click="handleSubmit">提交</a-button>
      </template>

      <a-form :form="form" class="form">
        <a-row class="form-row" :gutter="8">
          <a-col :span="12">
            <a-form-item :labelCol="labelCol"
                         :wrapperCol="wrapperCol"
                         label="申请标题">
              <a-input
                style="width: 100%"
                v-decorator="['title', {rules: [{ required: true, message: '请输入申请标题' }]}]"
              />
            </a-form-item>
          </a-col>
        </a-row>
        <a-row class="form-row" :gutter="8">
            <a-col :span="12">
              <a-form-item
                :labelCol="labelCol"
                :wrapperCol="wrapperCol"
                label="请假类型"
              >
                <a-select v-decorator="['typeId', {rules: [{ required: true, message: '请选择请假类型' }]}]" placeholder="请选择请假类型">
                  <a-select-option v-for="typess in types" :key="typess.typeId">{{typess.typeName}}</a-select-option>
                </a-select>
              </a-form-item>
            </a-col>
        </a-row>
        <a-row class="form-row" :gutter="8">
          <a-col :span="12">
            <a-form-item :labelCol="labelCol"
                         :wrapperCol="wrapperCol"
                         label="请假时间">
              <a-range-picker
                style="width: 100%"
                v-decorator="['rangeDate', {rules: [{ required: true, message: '请选择请假时间' }]}]"
                :show-time="{
                  format: 'HH',
                  defaultValue: [moment('08', 'HH'), moment('12', 'HH')]
                }"
                format="YYYY-MM-DD HH"
                @change="rangeDateChange"
              />
            </a-form-item>
          </a-col>
        </a-row>
          <a-row class="form-row" :gutter="8">
          <a-col :span="12">
            <a-form-item :labelCol="labelCol"
                         :wrapperCol="wrapperCol"
                         label="请假天数">
              <a-input-number :min="1" style="width: 100%" v-decorator="['day', {rules: [{ required: true, message: '请输入请假天数' }]}]" @change="daysChange"/>
            </a-form-item>
          </a-col>
        </a-row>
        <a-row class="form-row" :gutter="8">
          <a-col :span="20">
            <a-form-item :labelCol="{ span: 3 }"
                         :wrapperCol="{ span: 21 }"
                         label="请假事由">
              <a-textarea rows="4" v-decorator="['descr', {rules: [{ required: true, message: '请输入请假事由' }]}]"/>
            </a-form-item>
          </a-col>
        </a-row>
        <a-row class="form-row" :gutter="8">
          <a-col :span="20">
            <upload-in-form
              :formItemProps="{
                 labelCol: { span: 3 },
                 wrapperCol: { span: 21 }
              }"
              prop="attachs"
              label="说明附件"
              listType="picture-card"
              :includesFileSuffix="['jpg', 'jpeg','gif', 'png']"
              :maxFileNum="3"
            />
          </a-col>
        </a-row>
        <bpm-participant :definitionKey="definitionKey" ref="bpmParticipant" :variables="variables"/>
      </a-form>
    </a-modal>
  </div>
</template>

<script>
import { saveLeave, submit, getLeaveById } from '@/api/office/leave'
import { listLeavetypeAll } from '@/api/basic/leavetype'
import BpmParticipant from '@/views/components/bpm/BpmParticipant'
import BpmWorkflow from "@/views/components/bpm/BpmWorkflow"
import {mapGetters} from 'vuex'
import { pick } from '@/utils/util'
import { attachsToString, attachsToJson } from '@/utils/util'
import UploadInForm from '@/views/components/upload/UploadInForm'

export default {
  name: 'LeaveEdit',
  components: {
    BpmWorkflow,
    BpmParticipant,
    UploadInForm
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
      definitionKey: 'apply',
      loading: false,
      localVisible: false,
      types: [],
      leaveId: '',
      variables: {}
    }
  },
  methods: {
    daysChange (val) {
      this.variables = { day: val };
    },
    rangeDateChange (date, dateStr) {
      const { form } = this;
      if (date.length > 0) {
        let hours = date[1].diff(date[0], 'hours');
        let days = date[1].diff(date[0], 'days');
        if (days == 0) {
          if (hours <= 4) {
            form.setFieldsValue({ day: 0.5 });
            this.daysChange(0.5);
          } else {
            form.setFieldsValue({ day: 1 });
            this.daysChange(1);
          }
        } else {
          const curHours = date[1].get('hours');
          if (curHours >= 13) {
            form.setFieldsValue({ day: days + 1 });
            this.daysChange(days + 1);
          } else {
            form.setFieldsValue({ day: days + 0.5 });
            this.daysChange(days + 0.5);
          }
        }
      } else {
        form.setFieldsValue({ day: 0 });
        this.daysChange(0);
      }
    },
    close () {
      this.localVisible = false
      this.$emit('handleOk')
    },
    open(id) {
      this.localVisible = true
      this.loadBasicData ()
    },
    handleSubmit () {
      const {form: { validateFields }} = this
      validateFields((err, values) => {
        if (!err) {
          this.loading = true;
          if (values.rangeDate) {
            values.startDate = values.rangeDate[0].format('YYYY-MM-DD HH')
            values.endDate = values.rangeDate[1].format('YYYY-MM-DD HH')
          }
          if (typeof values.attachs === 'object') {
            values.attachs = attachsToString(values.attachs)
          }
          values.leaveId = this.leaveId
          submit(values).then(res => {
            this.$notification.success({
              message: '成功',
              description: `提交成功`
            })
            this.close()
          }).catch(err => {
            console.log('submit catch ', err)
          }).finally(() => {
            this.loading = false
          })
        }
      })
    },
    handleSave () {
      const {form: { validateFields }} = this
      validateFields((err, values) => {
        if (!err) {
          this.loading = true;
          if (values.rangeDate) {
            values.startDate = values.rangeDate[0].format('YYYY-MM-DD HH')
            values.endDate = values.rangeDate[1].format('YYYY-MM-DD HH')
          }
          if (typeof values.attachs === 'object') {
            values.attachs = attachsToString(values.attachs)
          }
          values.leaveId = this.leaveId
          saveLeave(values).then(res => {
            this.$notification.success({
              message: '成功',
              description: `保存成功`
            })
            this.close()
          }).catch(err => {
            console.log('saveLeave catch ', err)
          }).finally(() => {
            this.loading = false
          })
        }
      })
    },
    loadBasicData () {
      listLeavetypeAll().then(res => {
        this.types = res.data
      }).catch(err => {
        console.log('listLeavetypeAll catch ', err)
      })
    }
  }
}
</script>