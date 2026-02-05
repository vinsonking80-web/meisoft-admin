<template>
  <a-card>
    <a-form :form="form">
      <bpm-workflow :businessKey="leaveId">
        <a-row :gutter="48">
          <a-col :md="8" :sm="24">
            <a-form-item label="申请标题">
              <a-input
                style="width: 100%"
                v-decorator="['title', {rules: [{ required: true, message: '请输入申请标题' }]}]"
              />
            </a-form-item>
          </a-col>
        </a-row>
        <a-row class="form-row" :gutter="8">
          <a-col :md="8" :sm="24">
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
          <a-col :md="8" :sm="24">
            <a-form-item label="请假时间">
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
          <a-col :md="8" :sm="24">
            <a-form-item label="请假天数">
              <a-input-number :min="1" style="width: 100%" v-decorator="['day', {rules: [{ required: true, message: '请输入请假天数' }]}]" @change="daysChange"/>
            </a-form-item>
          </a-col>
        </a-row>
        <a-row class="form-row" :gutter="8">
          <a-col :md="24" :sm="24">
            <a-form-item label="请假事由">
              <a-textarea rows="3" v-decorator="['descr', {rules: [{ required: true, message: '请输入请假事由' }]}]"/>
            </a-form-item>
          </a-col>
        </a-row>
        <a-row class="form-row" :gutter="8">
          <a-col :md="24" :sm="24">
            <upload-in-form
              prop="attachs"
              label="说明附件"
              listType="picture-card"
              :includesFileSuffix="['jpg', 'jpeg','gif', 'png']"
              :maxFileNum="10"
            />
          </a-col>
        </a-row>
        <bpm-participant ref="bpmParticipant" @accept="handleAccept" @back="handleBack" :variables="variables"/>
      </bpm-workflow>
    </a-form>
    <footer-tool-bar :style="{ width: isSideMenu() && isDesktop() ? `calc(100% - ${sidebarOpened ? 256 : 80}px)` : '100%'}">
      <div class="pro-button-group">
        <a-button @click="handleGoBack">返回</a-button>
      </div>
    </footer-tool-bar>
  </a-card>
</template>

<script>
import FooterToolBar from '@/components/FooterToolbar'
import { mixin, mixinDevice, mixinDictionary } from '@/utils/mixin'
import BpmParticipant from '@/views/components/bpm/BpmParticipant'
import BpmWorkflow from "@/views/components/bpm/BpmWorkflow"
import {mapGetters} from 'vuex'
import { accept, sendBack, getLeaveById } from '@/api/office/leave'
import { pick } from '@/utils/util'
import moment from 'moment'
import { attachsToString, attachsToJson } from '@/utils/util'
import UploadInForm from '@/views/components/upload/UploadInForm'

export default {
  name: 'LeaveBackEdit',
  mixins: [mixin, mixinDevice, mixinDictionary],
  components: {
    BpmWorkflow,
    FooterToolBar,
    BpmParticipant,
    UploadInForm
  },
  data () {
    return {
      form: this.$form.createForm(this),
      leaveId: '',
      types: [],
      variables: {}
    }
  },
  computed: {
    ...mapGetters(['organTypeEnum'])
  },
  mounted () {
    this.loadBasicData()
    let {leaveId,businessKey} = this.$route.query;
    if (!leaveId) {
        leaveId = businessKey
    }
    if (leaveId) {
      getLeaveById(leaveId).then(res => {
        if (res.data) {
          this.daysChange(res.data.day)
          this.leaveId = res.data.leaveId
          if (typeof res.data.attachs === 'string') {
            res.data.attachs = attachsToJson(res.data.attachs)
          }
          res.data.rangeDate = [moment(res.data.startDate,'YYYY-MM-DD HH'), moment(res.data.endDate,'YYYY-MM-DD HH')]
          this.form.setFieldsValue(pick(res.data, ['title', 'day', 'deptId', 'type', 'descr', 'rangeDate', 'attachs']))
        }
      })
    }
  },
  methods: {
    moment,
    daysChange (val) {
      this.variables = {
        day: val
      }
    },
    rangeDateChange (date, dateStr) {
      const { form } = this
      if (date.length > 0) {
        let hours = date[1].diff(date[0], 'hours')
        let days = date[1].diff(date[0], 'days')
        if(days == 0) {
          if (hours <= 4) {
            form.setFieldsValue({day: 0.5})
            this.daysChange(0.5)
          } else {
            form.setFieldsValue({day: 1})
            this.daysChange(1)
          }
        } else {
          const curHours = date[1].get('hours')
          if (curHours >= 13) {
            form.setFieldsValue({day: days + 1})
            this.daysChange(days + 1)
          } else {
            form.setFieldsValue({day: days + 0.5})
            this.daysChange(days + 0.5)
          }
        }
      } else {
        form.setFieldsValue({day: 0})
        this.daysChange(0)
      }
    },
    handleGoBack () {
      this.$router.back()
    },
    handleAccept (params) {
      const {form: { validateFields }} = this
      validateFields((err, values) => {
        if (!err) {
          this.$refs.bpmParticipant.loading = true
          if (values.rangeDate) {
              values.startDate = values.rangeDate[0].format('YYYY-MM-DD HH')
              values.endDate = values.rangeDate[1].format('YYYY-MM-DD HH')
          }
          if (typeof values.attachs === 'object') {
              values.attachs = attachsToString(values.attachs)
          }
          params.leaveId = this.leaveId
          accept(Object.assign(params, values)).then(res => {
            this.$refs.bpmParticipant.loading = false
            this.handleGoBack()
          }).catch(err => {
            this.$refs.bpmParticipant.loading = false
            console.log('accept catch ', err)
          })
        }
      })
    },
    handleBack (params) {
      this.$refs.bpmParticipant.loading = true
      params.leaveId = this.leaveId
      sendBack(params).then(res => {
        this.$refs.bpmParticipant.loading = false
        this.handleGoBack()
      }).catch(err => {
        this.$refs.bpmParticipant.loading = false
        console.log('sendBack catch ', err)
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

<style scoped>
</style>