<template>
  <div>
    <a-tabs defaultActiveKey="1" @change="tabCallback">
      <a-tab-pane tab="基本信息" key="1">
        <a-form @submit="handleBasicSubmit" :form="basicForm" class="form">
          <a-row class="form-row" :gutter="8">
            <a-col :span="12">
              <a-form-item
                :labelCol="labelCol"
                :wrapperCol="wrapperCol"
                label="流程定义"
              >
                <a-input
                  disabled
                  v-decorator="[
              'modelKey',
              {rules: [{ required: false, message: '请输入流程定义'}]}
            ]" />
              </a-form-item>
            </a-col>
            <a-col :span="12">
              <a-form-item
                :labelCol="labelCol"
                :wrapperCol="wrapperCol"
                label="流程名称"
              >
                <a-input
                  placeholder="请输入类型名称"
                  v-decorator="[
              'name',
              {rules: [{ required: true, message: '请输入类型名称'}]}
            ]" />
              </a-form-item>
            </a-col>
          </a-row>

          <a-row class="form-row" :gutter="8">
            <a-col :span="12">
              <a-form-item
                :labelCol="labelCol"
                :wrapperCol="wrapperCol"
                label="流程分类">
                <a-tree-select
                  :dropdownStyle="{ maxHeight: '400px', overflow: 'auto' }"
                  allowClear
                  treeDefaultExpandAll
                  :treeData="treeData"
                  treeNodeLabelProp="title"
                  v-decorator="[
                'categoryId',
                {rules: [{ required: true, message: '请选择流程分类' }]}
              ]"
                />
              </a-form-item>
            </a-col>
            <a-col :span="12">
              <a-form-item
                :labelCol="labelCol"
                :wrapperCol="wrapperCol"
                label="模型ID">
                <a-input disabled v-decorator="['id',{rules: [{ required: false, message: '请输入模型ID'}]}]" />
              </a-form-item>
            </a-col>
          </a-row>

          <a-row class="form-row" :gutter="8">
            <a-col :span="12">
              <a-form-item
                :labelCol="labelCol"
                :wrapperCol="wrapperCol"
                label="版本号"
              >
                <a-input disabled v-decorator="['version',{rules: [{ required: false, message: '请输入版本号'}]}]" />
              </a-form-item>
            </a-col>
            <a-col :span="12">
              <a-form-item
                :labelCol="labelCol"
                :wrapperCol="wrapperCol"
                label="流程定义ID"
              >
                <a-input disabled v-decorator="['processDefinitionId',{rules: [{ required: false, message: '请输入流程定义ID'}]}]" />
              </a-form-item>
            </a-col>
          </a-row>

          <a-row class="form-row" :gutter="8">
            <a-col :span="12">
              <a-form-item
                :labelCol="labelCol"
                :wrapperCol="wrapperCol"
                label="部署人"
              >
                <a-input disabled v-decorator="['deployPersonName',{rules: [{ required: false, message: '请输入部署人'}]}]" />
              </a-form-item>
            </a-col>
            <a-col :span="12">
              <a-form-item
                :labelCol="labelCol"
                :wrapperCol="wrapperCol"
                label="部署时间"
              >
                <a-input disabled v-decorator="['deployTime',{rules: [{ required: false, message: '请输入部署时间'}]}]" />
              </a-form-item>
            </a-col>
          </a-row>

          <a-row class="form-row" :gutter="8">
            <a-col :span="12">
              <a-form-item
                :labelCol="labelCol"
                :wrapperCol="wrapperCol"
                label="业务执行URL"
              >
                <a-input placeholder="请输入业务执行URL" v-decorator="['businessExecuteUrl',{rules: [{ required: false, message: '请输入业务执行URL'}]}]" />
              </a-form-item>
            </a-col>
            <a-col :span="12">
              <a-form-item
                :labelCol="labelCol"
                :wrapperCol="wrapperCol"
                label="业务详情URL"
              >
                <a-input placeholder="请输入业务详情URL" v-decorator="['businessDetailUrl',{rules: [{ required: false, message: '请输入业务详情URL'}]}]" />
              </a-form-item>
            </a-col>
          </a-row>

          <a-row class="form-row" :gutter="8">
            <a-col :span="12">
              <a-form-item
                :labelCol="labelCol"
                :wrapperCol="wrapperCol"
                label="业务编辑URL"
              >
                <a-input placeholder="请输入业务编辑URL" v-decorator="['businessEditUrl',{rules: [{ required: false, message: '请输入业务编辑URL'}]}]" />
              </a-form-item>
            </a-col>
            <a-col :span="12">
              <a-form-item
                :labelCol="labelCol"
                :wrapperCol="wrapperCol"
                label="业务删除URL"
              >
                <a-input placeholder="请输入业务删除URL" v-decorator="['businessDelUrl',{rules: [{ required: false, message: '请输入业务删除URL'}]}]" />
              </a-form-item>
            </a-col>
          </a-row>

          <a-row class="form-row" :gutter="8" style="margin-top: 40px;">
            <a-col :span="12">
              <a-button type="primary" @click="handleBasicSubmit" :loading="loading" shape="round">提交</a-button>
              <a-button style="margin-left: 8px" @click="() => this.basicForm.resetFields(['businessExecuteUrl', 'businessDetailUrl', 'name', 'categoryId'])" shape="round">重置</a-button>
            </a-col>
            <a-col :span="12">

            </a-col>
          </a-row>
        </a-form>
      </a-tab-pane>
      <a-tab-pane tab="流程设计" key="2">
        <a-row class="form-row" :gutter="8">
          <a-col :span="12">
            <a-form-item
              :labelCol="labelCol"
              :wrapperCol="wrapperCol"
              label="流程版本">
              <a-select style="width: 100%" @change="value => handleProcessVersionChange(value)" :defaultValue="version" :key="version">
                <a-select-option v-for="i in versions" :key="i.version">{{ i.version }}</a-select-option>
              </a-select>
            </a-form-item>
          </a-col>
          <a-divider />
          <a-col :span="12">
          </a-col>
        </a-row>
        <a-row class="form-row" :gutter="8">
          <a-col :span="12">
            <a-button @click="openDesigner" shape="round">设计流程</a-button>
            <a-popconfirm @confirm="deployProcessModel()" okText="是" cancelText="否" title="是否部署流程?">
              <a-button style="margin-left: 8px" :loading="deploying" shape="round">部署流程</a-button>
            </a-popconfirm>
            <a-button style="margin-left: 8px" @click="getDeploymentProcessXml" shape="round">流程XML</a-button>
          </a-col>
          <a-col :span="12">
          </a-col>
        </a-row>
        <a-row class="form-row" :gutter="8">
          <a-col :span="24">
            <div style="marginTop:24px">流程定义：{{ this.modelKey }}</div>
            <div>版本：{{ this.version }}</div>
          </a-col>
        </a-row>
        <a-row class="form-row" :gutter="8">
          <a-col :span="24">
            <div> <img style="maxWidth:1019px" :src="getDeploymentProcessImage()" ref="processImage"/></div>
          </a-col>
        </a-row>
      </a-tab-pane>
      <a-tab-pane tab="任务定义" key="3">
        <a-form @submit="handleTaskSubmit" :form="taskForm" class="form">
          <a-row class="form-row" :gutter="8">
            <a-col :span="12">
              <a-form-item
                :labelCol="labelCol"
                :wrapperCol="wrapperCol"
                label="流程版本">
                <a-select style="width: 100%" @change="value => handleTaskVersionChange(value)" :defaultValue="version" :key="version">
                  <a-select-option v-for="i in versions" :key="i.version">{{ i.version }}</a-select-option>
                </a-select>
              </a-form-item>
            </a-col>
            <a-col :span="12">
              <a-form-item
                :labelCol="labelCol"
                :wrapperCol="wrapperCol"
                label="流程任务">
                <a-select @change="value => handleTaskDefinitionChange(value)" v-decorator="['taskDefinitionKeyCheck', {rules: [{ required: true, message: '请选择流程任务' }]}]" placeholder="请选择流程任务">
                  <a-select-option v-for="i in taskDefinitions" :key="i.taskDefinitionKey">{{ i.sortNumber + '.' + i.taskDefinitionName }}</a-select-option>
                </a-select>
              </a-form-item>
            </a-col>
          </a-row>

          <a-row class="form-row" :gutter="8">
            <a-col :span="12">
              <a-form-item
                :labelCol="labelCol"
                :wrapperCol="wrapperCol"
                label="任务ID">
                <a-input disabled v-decorator="['taskDefinitionId',{rules: [{ required: false, message: '请输入任务ID'}]}]" />
              </a-form-item>
            </a-col>
            <a-col :span="12">
              <a-form-item
                :labelCol="labelCol"
                :wrapperCol="wrapperCol"
                label="任务定义">
                <a-input disabled v-decorator="['taskDefinitionKey',{rules: [{ required: false, message: '请输入任务定义'}]}]" />
              </a-form-item>
            </a-col>
          </a-row>
          <a-row class="form-row" :gutter="8">
            <a-col :span="12">
              <a-form-item
                :labelCol="labelCol"
                :wrapperCol="wrapperCol"
                label="任务名称">
                <a-input disabled v-decorator="['taskDefinitionName',{rules: [{ required: false, message: '请输入任务名称'}]}]" />
              </a-form-item>
            </a-col>
            <a-col :span="12">
              <a-form-item
                :labelCol="labelCol"
                :wrapperCol="wrapperCol"
                label="任务类型">
                <a-input disabled v-decorator="['taskDefinitionType',{rules: [{ required: false, message: '请输入任务类型'}]}]" />
              </a-form-item>
            </a-col>
          </a-row>
          <a-row class="form-row" :gutter="8">
            <a-col :span="12">
              <a-form-item
                :labelCol="labelCol"
                :wrapperCol="wrapperCol"
                label="多实例类型">
                <a-input disabled v-decorator="['multiInstanceType',{rules: [{ required: false, message: '请输入多实例类型'}]}]" />
              </a-form-item>
            </a-col>
            <a-col :span="12">
              <a-form-item
                :labelCol="labelCol"
                :wrapperCol="wrapperCol"
                label="排序">
                <a-input v-decorator="['sortNumber',{rules: [{ required: false, message: '请输入排序'}]}]" />
              </a-form-item>
            </a-col>
          </a-row>
          <a-row class="form-row" :gutter="8">
            <a-col :span="12">
              <a-form-item
                :labelCol="labelCol"
                :wrapperCol="wrapperCol"
                label="业务执行URL">
                <a-input v-decorator="['businessExecuteUrl',{rules: [{ required: false, message: '请输入任务分类'}]}]" />
              </a-form-item>
            </a-col>
            <a-col :span="12">
              <a-form-item
                :labelCol="labelCol"
                :wrapperCol="wrapperCol"
                label="业务详情URL">
                <a-input v-decorator="['businessDetailUrl',{rules: [{ required: false, message: '请输入业务详情URL'}]}]" />
              </a-form-item>
            </a-col>
          </a-row>

          <a-card class="card" title="参与者配置" :bordered="false">
            <a-table
              :columns="queueColumns"
              :dataSource="queueData"
              :pagination="false">
              <template v-for="(col, i) in ['queueCondition', 'participantTypeId', 'participant']" :slot="col" slot-scope="text, record">
                <a-form-item v-if="col === 'queueCondition'">
                  <a-select :key="col" v-decorator="[record.key + col,{rules: [{ required: true, message: '请输入参与条件'}], initialValue: text}]" @change="value => handleSelectChange(value, record.key, col)">
                    <a-select-option v-for="i in queueCondition" :key="i.value">{{ i.label }}</a-select-option>
                  </a-select>
                </a-form-item>
                <a-form-item v-else-if="col === 'participantTypeId'">
                  <a-select :key="col" v-decorator="[record.key + col,{rules: [{ required: true, message: '请输入参与者类型'}], initialValue: text}]" @change="value => handleParticipantTypeChange(value, record.key, col)">
                    <a-select-option v-for="i in participantType" :key="i.id">{{ i.name }}</a-select-option>
                  </a-select>
                </a-form-item>
                <a-form-item v-else>
                  <component :is="getPartSelectComponent(record)"
                    v-decorator="[record.key + col,
                    {
                      initialValue: text,
                      rules: [{ required: true, message: '请输入参与者'}],
                    }]"
                    :selected.sync="record.partEntity"
                    @change="value => handleSelectChange(value, record.key, col)"
                  />
                </a-form-item>
              </template>
              <template slot="operation" slot-scope="text, record">
                <span>
                  <a-popconfirm title="是否要删除此行？" @confirm="removeParticipantQueueRow(record.key)">
                    <a>删除</a>
                  </a-popconfirm>
                </span>
              </template>
            </a-table>
            <a-button v-if="taskForm.getFieldValue('taskDefinitionKeyCheck')" style="width: 100%; margin-top: 16px; margin-bottom: 8px" type="dashed" icon="plus" @click="addParticipantQueue">新增参与者</a-button>
          </a-card>
          <a-row class="form-row" :gutter="8" style="margin-top: 40px;">
            <a-col :span="12">
              <a-button type="primary" @click="handleTaskSubmit" :loading="tasking" shape="round">提交</a-button>
              <a-button style="margin-left: 8px" @click="() => this.taskForm.resetFields(['businessExecuteUrl', 'businessDetailUrl'])" shape="round">重置</a-button>
            </a-col>
            <a-col :span="12">

            </a-col>
          </a-row>
        </a-form>
      </a-tab-pane>
    </a-tabs>

    <a-drawer title="流程设计器" placement="right" :visible="drawerVisible" width="95%" @close="closeDrawer" :destroyOnClose="true">
        <bpm-design-modeler :model-id="id" @close="closeDrawer"/>
    </a-drawer>
  </div>
</template>

<script>
import pick from 'lodash.pick'
import Vue from 'vue';
import { ACCESS_TOKEN } from '@/store/mutation-types';
import { listProcessCategoryTreeSelect } from '@/api/bpm/category';
import { getProcessModelById, updateProcessModel, listProcessModelVersion, deployProcessModelById } from '@/api/bpm/processmodel';
import { listParticipantQueueByTaskDefinitionId } from '@/api/bpm/participantqueue';
import { listTaskDefinition, updateTaskDefinition } from '@/api/bpm/taskdefinition';
import { listParticipantType } from '@/api/bpm/participanttype';
import { UserSelector, RoleSelector, OrganTreeSelector, FixStartPartSelector, FixCurPartSelector } from '@/views/components/selector';
import BpmDesignModeler from '@/views/components/bpm/BpmDesignModeler';

export default {
  name: 'ProcessDefinitionEdit',
  props: {
    modelId: {
      type: [String],
      default: null
    }
  },
  components: {
    BpmDesignModeler,
    UserSelector,
    RoleSelector,
    OrganTreeSelector,
    FixStartPartSelector,
    FixCurPartSelector
  },
  data() {
    return {
      // table
      queueColumns: [
        {
          title: '参与条件',
          dataIndex: 'queueCondition',
          key: 'queueCondition',
          width: '10%',
          scopedSlots: { customRender: 'queueCondition' }
        },
        {
          title: '参与者类型',
          dataIndex: 'participantTypeId',
          key: 'id',
          width: '20%',
          scopedSlots: { customRender: 'participantTypeId' }
        },
        {
          title: '参与者',
          dataIndex: 'participant',
          key: 'participant',
          width: '60%',
          scopedSlots: { customRender: 'participant' }
        },
        {
          title: '操作',
          key: 'action',
          scopedSlots: { customRender: 'operation' }
        }
      ],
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
      basicForm: this.$form.createForm(this),
      taskForm: this.$form.createForm(this),
      treeData: [],
      queueData: [],
      queueCondition: [{
        key: 'condition1',
        value: '|',
        label: '或者'
      },{
        key: 'condition2',
        value: '&',
        label: '并且'
      },{
        key: 'condition3',
        value: '!',
        label: '排除'
      }],
      participantType: [],
      id: '',
      modelKey: '',
      versions: [],
      version: 0,
      taskDefinitions: [],
      loading: false,
      tasking: false,
      deploying: false,
      drawerVisible: false,
      selectParticipants: {}
    };
  },
  watch: {
    selectParticipants: {
      handler(curVal, oldVal) {
        console.log(curVal, oldVal);
      },
      deep: true
    }
  },
  mounted () {
    this.loadCategoryTree();
    this.loadParticipantType();
    this.loadEditInfo();
  },
  methods: {
    tabCallback (key) {
    },
    openDesigner () {
      this.drawerVisible = true;
    },
    closeDrawer () {
      this.drawerVisible = false;
    },
    deployProcessModel () {
      this.deploying = true;
      deployProcessModelById({ modelId: this.id }).then(res => {
        this.$notification.success({
          message: '成功',
          description: '流程部署成功'
        })
        this.deploying = false;
        this.loadCategoryTree();
        this.loadParticipantType();
        this.loadEditInfo();
      }).catch(err => {
        this.deploying = false;
        console.log('deployProcessModelById catch ', err);
      });
    },
    loadTaskDefinition () {
      listTaskDefinition({ processDefinitionKey: this.modelKey, processDefinitionVersion: this.version }).then(res => {
        this.taskDefinitions = res.data;
      }).catch(err => {
        console.log('lisTaskDefinition catch ', err);
      });
    },
    loadParticipantType () {
      listParticipantType().then(res => {
        this.participantType = res.data;
      }).catch(err => {
        console.log('listParticipantType catch ', err);
      });
    },
    getDeploymentProcessXml () {
      if (!this.modelKey || !this.version) {
        return;
      }
      const token = Vue.ls.get(ACCESS_TOKEN)
      const customWidth = window.screen.width / 1.1;
      const customHeight = window.screen.height / 1.3;
      const iTop = (window.screen.height - 30 - customHeight) / 2;
      const iLeft = (window.screen.width - 10 - customWidth) / 2;

      const url = `${process.env.VUE_APP_BASE_API}/bpm/processResource/getProcessXmlWithVersion?modelKey=${this.modelKey}&version=${this.version}&${token.tokenName}=${token.tokenValue}`
      open(url, 'ProcessXml', 'height=' + customHeight + ',innerHeight=' + customHeight + ',width=' + customWidth + ',innerWidth=' + customWidth + ',top=' + iTop + ',left=' + iLeft + ',toolbar=no,menubar=no,scrollbars=auto,resizeable=no,location=no,status=no');
    },
    getDeploymentProcessImage () {
      if (!this.modelKey || !this.version) {
        return;
      }
      const token = Vue.ls.get(ACCESS_TOKEN);
      return `${process.env.VUE_APP_BASE_API}/bpm/processResource/getProcessImageWithVersion?modelKey=${this.modelKey}&version=${this.version}&${token.tokenName}=${token.tokenValue}`;
    },
    getTaskDefinitionEntity (taskDefinitionKey) {
      if(this.taskDefinitions && this.taskDefinitions instanceof Array && this.taskDefinitions.length > 0){
        if(!taskDefinitionKey) {
          return this.taskDefinitions[0];
        } else {
          for(let item of this.taskDefinitions) {
            if(taskDefinitionKey == item.taskDefinitionKey) {
              return item;
            }
          }
        }
      }
    },
    handleBasicSubmit () {
      this.basicForm.validateFields((err, values) => {
        if (!err) {
          this.loading = true;
          values.id = this.id;
          updateProcessModel(values).then(res => {
            this.$notification.success({
              message: '成功',
              description: '流程修改成功'
            })
            this.loading = false;
          }).catch(err => {
            this.loading = false;
            console.log('updateProcessModel catch ', err);
          });
        }
      });
    },
    handleTaskSubmit () {
      this.taskForm.validateFields((err, values) => {
        if (!err) {
          this.queueData.map((item, index) => {
            item.taskDefinitionId = values.taskDefinitionId;
            item.id = item.taskDefinitionId + ':' + (index + 1);
            item.sortNumber = index + 10;
            const participants = [];
            item.participant.map(p => {
              participants.push({ participantId: p, queueId: item.id });
            })
            item.participants = participants;
          });
          values.participantQueues = this.queueData;
          this.tasking = true;
          updateTaskDefinition(values).then(res => {
            this.$notification.success({
              message: '成功',
              description: '任务定义修改成功'
            });
            this.tasking = false;
          }).catch(err => {
            this.tasking = false;
            console.log('updateTaskDefinition catch ', err);
          });
        }
      });
    },
    handleTaskVersionChange (value) {
      this.version = value;
      const { taskForm } = this;
      taskForm.resetFields();
      this.queueData = [];
      this.loadTaskDefinition();
    },
    handleTaskDefinitionChange (value) {
      const { taskForm } = this;
      taskForm.resetFields();

      const taskDefinitionEntity = this.getTaskDefinitionEntity(value);
      const formData = pick(taskDefinitionEntity, ['taskDefinitionId', 'taskDefinitionKey', 'taskDefinitionName', 'sortNumber', 'taskDefinitionType', 'multiInstanceType', 'timeoutSeconds', 'businessExecuteUrl', 'businessDetailUrl']);
      this.taskForm.setFieldsValue(formData);
      listParticipantQueueByTaskDefinitionId({ taskDefinitionId: taskDefinitionEntity.taskDefinitionId }).then(res => {
        this.queueData = [];
        let loadQueueData = res.data;
        loadQueueData.map(item => {
          item.key = item.id;
          let partEntity = [], participant = [];
          item.participants.map(p => {
            switch (item.participantTypeId) {
              case 'SYSTEM_USER':
                partEntity.push({
                  userId: p.participantId,
                  userName: p.name
                });
                participant.push(p.participantId);
                break;
              case 'SYSTME_ROLE':
                partEntity.push({
                  roleId: p.participantId,
                  roleName: p.name
                });
                participant.push(p.participantId);
                break;
              default:
                participant.push(p.participantId);
                break;
            }
          })
          item.partEntity = partEntity;
          item.participant = participant;
        })
        this.queueData = loadQueueData;
      }).catch(err => {
        console.log('listParticipantQueueByTaskDefinitionId catch ', err);
      });
    },
    handleProcessVersionChange (value) {
       this.version = value;
       this.$refs.processImage.src = this.getDeploymentProcessImage();
    },
    handleParticipantTypeChange (value, key, col) {
      // 切换类型清空已选参与者
      this.handleSelectChange (value, key, {
        [col]: value,
        partEntity: [],
        participant: []
      });
      // 防止表单值与组件值不一致
      this.taskForm.setFieldsValue({[key + 'participant']: []});
    },
    handleSelectChange (value, key, column) {
      let newData = [...this.queueData];
      let target = newData.filter(item => key === item.key)[0];
      if (target) {
        newData = newData.map(item => {
          if (key === item.key) {
            if (typeof column == 'string') {
              item[column] = value;
            }else {
              item = {...item, ...column};
            }
          }
          return item;
        })
        this.queueData = newData;
      }
    },
    handleGoBack() {
      this.$router.back();
    },
    addParticipantQueue () {
      this.queueData.push({
        key: new Date().getTime().toString(),
        queueCondition: '',
        participantTypeId: ''
      });
    },
    removeParticipantQueueRow (key) {
      const newData = this.queueData.filter(item => item.key !== key);
      this.queueData = newData;
    },
    loadCategoryTree () {
      listProcessCategoryTreeSelect().then(res => {
        this.treeData = res.data;
      }).catch(err => {
        console.log('listProcessCategoryTreeSelect catch ', err);
      });
    },
    loadProcessModelVersion () {
      listProcessModelVersion({ modelKey: this.modelKey }).then(res => {
        this.versions = res.data;
      }).catch(err => {
        console.log('listProcessModelVersion catch ', err);
      });
    },
    loadEditInfo() {
      console.log(this.modelId)
      const { basicForm } = this;
      getProcessModelById({ modelId: this.modelId }).then(res => {
        const formData = pick(res.data, ['modelKey', 'name', 'categoryId', 'id', 'version', 'processDefinitionId', 'deployTime', 'businessExecuteUrl', 'businessDetailUrl', 'businessEditUrl','businessDelUrl','deployPersonName']);
        basicForm.setFieldsValue(formData);
        this.id = res.data.id;
        this.version = res.data.version;
        this.modelKey = res.data.modelKey;
        this.loadTaskDefinition();
        this.loadProcessModelVersion();
      }).catch(err => {
        console.log('getProcessModelById catch ', err);
      });
    },
    getPartSelectComponent (record) {
      switch (record.participantTypeId) {
        case 'SYSTEM_USER':
          return 'UserSelector';
        case 'SYSTME_ROLE':
          return 'RoleSelector';
        case 'SYSTME_ORGAN':
          return 'OrganTreeSelector';
        case 'START_USER_RELATIVE':
          return 'FixStartPartSelector';
        case 'CURRENT_USER_RELATIVE':
          return 'FixCurPartSelector';
        default:
          return '';
      }
    }
  }
}
</script>
