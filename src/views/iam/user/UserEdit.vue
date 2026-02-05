<template>
  <div>
    <a-modal
      title="用户编辑"
      style="top: 50px;"
      :width="600"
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
              label="所属部门">
              <a-tree-select
                :dropdownStyle="{ maxHeight: '400px', overflow: 'auto' }"
                allowClear
                treeDefaultExpandAll
                :treeData="treeData"
                treeNodeLabelProp="title"
                v-decorator="['organId',{rules: [{ required: true, message: '请选择所属机构' }]}]">
              </a-tree-select>
            </a-form-item>
          </a-col>
        </a-row>
        <a-row class="form-row" :gutter="8">
          <a-col :span="24">
            <a-form-item
              :labelCol="labelCol"
              :wrapperCol="wrapperCol"
              label="在职岗位">
              <a-select v-decorator="['stationId', {rules: [{ required: true, message: '请选择在职岗位' }]}]" placeholder="请选择在职岗位">
                <a-select-option v-for="pack in stations" :key="pack.stationId">{{pack.stationName}}</a-select-option>
              </a-select>
            </a-form-item>
          </a-col>
        </a-row>
        <a-row class="form-row" :gutter="8">
          <a-col :span="24">
            <a-form-item
              :labelCol="labelCol"
              :wrapperCol="wrapperCol"
              label="真实姓名">
              <a-input style="width: 100%" v-decorator="['userName', {rules: [{ required: true, message: '请输入真实姓名' }]}]" />
            </a-form-item>
          </a-col>
        </a-row>
        <a-row class="form-row" :gutter="8">
          <a-col :span="24">
            <a-form-item
              :labelCol="labelCol"
              :wrapperCol="wrapperCol"
              label="登录账号">
              <a-input style="width: 100%" v-decorator="['loginName', {rules: [{ required: true, message: '请输入账号' }]}]" :disabled="true"/>
            </a-form-item>
          </a-col>
        </a-row>
        <a-row class="form-row" :gutter="8">
          <a-col :span="24">
            <upload-in-form
              :formItemProps="{
                 labelCol: labelCol,
                 wrapperCol: wrapperCol
              }"
              prop="avatar"
              label="头像"
              listType="picture-card"
              pictureSize="small"
              :includesFileSuffix="['jpg', 'jpeg','gif', 'png']"
              :maxFileNum="1"
            />
          </a-col>
        </a-row>
        <a-row class="form-row" :gutter="8">
          <a-col :span="24">
            <a-form-item
              :labelCol="labelCol"
              :wrapperCol="wrapperCol"
              label="排序号码">
              <a-input-number :min="1" style="width: 100%" v-decorator="['sortNumber', {rules: [{ required: true, message: '请输入排序号码' }]}]" />
            </a-form-item>
          </a-col>
        </a-row>
      </a-form>
    </a-modal>
  </div>
</template>

<script>
import pick from 'lodash.pick'
import { getUserById, updateUser } from '@/api/iam/user'
import { listOrganTreeSelect } from '@/api/iam/organ'
import { listStationAll } from '@/api/basic/station'
import UploadInForm from '@/views/components/upload/UploadInForm'
import { attachsToString, attachsToJson} from '@/utils/util'

export default {
  name: 'UserEdit',
  components: {
    UploadInForm
  },
  data () {
    return {
      form: this.$form.createForm(this),
      userId: '',
      treeData: [],
      stations: [],
      loading: false,
      localVisible: false,
      labelCol: {
        span: 4
      },
      wrapperCol: {
        span: 20
      }
    }
  },
  methods: {
    close () {
      this.localVisible = false
      this.$emit('handleOk')
    },
    open(id) {
      this.localVisible = true
      this.loadBasicData()
      this.loadEditInfo(id)
    },
    handleOk () {
      const { form: { validateFields } } = this
      validateFields((err, values) => {
        if (!err) {
          this.loading = true
          if (typeof values.avatar === 'object') {
            values.avatar = attachsToString(values.avatar)
          }
          values.userId = this.userId
          updateUser(values).then(res => {
            this.$notification.success({
              message: '成功',
              description: `用户修改成功`
            })
            this.close()
          }).catch(err => {
            console.log('updateUser catch ', err)
          }).finally(() => {
            this.loading = false
          })
        }
      })
    },
    loadEditInfo (userId) {
      const { form } = this
      getUserById({ userId: userId }).then(res => {
        if (typeof res.data.avatar === 'string') {
             res.data.avatar = attachsToJson(res.data.avatar)
        }
        const formData = pick(res.data, ['organId','stationId','loginName', 'userName',  'sortNumber', 'avatar'])
        this.userId = res.data.userId
        form.setFieldsValue(formData)
      }).catch(err => {
        console.log('getUserById catch ', err)
      })
    },
    loadBasicData () {
      listStationAll().then(res => {
        this.stations = res.data
      }).catch(err => {
        console.log('listStationAll catch ', err)
      })
      listOrganTreeSelect().then(res => {
        this.treeData = res.data
      }).catch(err => {
        console.log('listOrganTreeSelect catch ', err)
      })
    }
  },

}
</script>