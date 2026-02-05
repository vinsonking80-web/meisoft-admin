<template>
  <div>
    <a-descriptions title="审批意见"></a-descriptions>
    <a-textarea rows="4" v-model="businessDescr" :maxLength="200" class="mg-b-24"/>
    <a-descriptions title="审批环节" v-if="checkIsNeedTaskExecuters()" :column="1">
      <a-descriptions-item>
        <a-table
          ref="table"
          size="small"
          bordered
          rowKey="taskDefinitionId"
          :columns="columns"
          :dataSource="nextTaskDefinitions"
          :pagination="false">

          <template v-for="(col, i) in ['participants']" :slot="col" slot-scope="text, record">
            <a-radio-group :key="'radio-'+ i" v-if="!record.multiInstanceType" @change="participantChange" :options="participantValues[record.taskDefinitionKey]" v-model="participantCheckeds[record.taskDefinitionKey]" />

            <a-checkbox-group :key="'checkbox-'+ i" v-if="record.multiInstanceType" :value="participantCheckeds[record.taskDefinitionKey]">
              <a-checkbox v-for="item in participantValues[record.taskDefinitionKey]" :key="item.value" :value="item.value" @change="beforeParticipantChange($event, record.taskDefinitionKey)">
                {{ item.label }}
              </a-checkbox>
            </a-checkbox-group>

            <bpm-participant-checkeds :key="'checkeds-'+ i" v-if="record.multiInstanceType" v-model="participantCheckeds[record.taskDefinitionKey]" :taskParticipants="participantValues[record.taskDefinitionKey]"/>
          </template>

          <span slot="action" slot-scope="text, record">
            <a-button type="dashed" @click="addParticipants(record)">添加处理人</a-button>
          </span>
        </a-table>
      </a-descriptions-item>
    </a-descriptions>
    <!-- 不是提交申请表单，以下的按钮才显示出来 -->
    <a-descriptions v-if="taskId" :column="1">
      <a-descriptions-item>
        <div class="pro-button-group">
          <a-button type="primary" v-if="showAccept && taskId && !currentTaskDefinition.multiInstanceType" @click="accept" :loading="loading">通过</a-button>
          <a-button type="primary" v-if="showReject && taskId && !currentTaskDefinition.multiInstanceType" @click="reject" :loading="loading">驳回</a-button>
          <a-button type="primary" v-if="showBack && taskId && !currentTaskDefinition.multiInstanceType" @click="back" :loading="loading">退回</a-button>
          <a-button type="primary" v-if="showAgree && taskId && currentTaskDefinition.multiInstanceType" @click="agree" :loading="loading">同意</a-button>
          <a-button type="primary" v-if="showDisagree && taskId && currentTaskDefinition.multiInstanceType" @click="disagree" :loading="loading">反对</a-button>
        </div>
      </a-descriptions-item>
    </a-descriptions>

    <user-select-list ref="userSelectList" @change="handleParticipantChange" />

    <a-modal
      title="请选择退回环节"
      style="top: 150px;"
      :width="600"
      v-model="taskVisible"
      :bodyStyle="{paddingBottom: '4px'}"
      @ok="handleBackTask">

      <a-radio-group v-model="backTaskDefinitionKey">
        <a-radio :value="taskDefinition.taskDefinitionKey" :key="taskDefinition.taskDefinitionKey" v-for="taskDefinition in completedTaskDefinition">
          {{ taskDefinition.taskDefinitionName }}
        </a-radio>
      </a-radio-group>
    </a-modal>
  </div>
</template>

<script>
/* eslint-disable */

import { start, task } from '@/api/bpm/participant';
import { listCompletedTaskDefinitionByTaskId } from '@/api/bpm/taskdefinition';
import { STable } from '@/components';
import notification from 'ant-design-vue/es/notification';
import UserSelectList from '@/views/components/user/UserSelectList';
import BpmParticipantCheckeds from './BpmParticipantCheckeds';

export default {
  name: 'BpmParticipant',
  components: {
    UserSelectList,
    STable,
    BpmParticipantCheckeds
  },
  props: {
    definitionKey: {
      type: [String],
      default: ''
    },
    displayAllPath: {
      type: Boolean,
      default: false
    },
    variables: {
      type: Object
    },
    formItemProps: {
      type: Object
    },
    showAccept: {
      type: Boolean,
      default: true
    },
    showReject: {
      type: Boolean,
      default: true
    },
    showBack: {
      type: Boolean,
      default: false
    },
    showAgree: {
      type: Boolean,
      default: true
    },
    showDisagree: {
      type: Boolean,
      default: true
    }
  },
  data () {
    return {
      columns: [
        {
          title: '下一环节',
          dataIndex: 'taskDefinitionName',
          width: 300,
          tooltip: true
        },
        {
          title: '处理人',
          dataIndex: 'participants',
          scopedSlots: { customRender: 'participants' }
        },
        {
          title: '操作',
          dataIndex: 'action',
          width: 130,
          fixed: 'right',
          scopedSlots: { customRender: 'action' }
        }
      ],
      participateInfomation: {},
      nextTaskDefinitions: [],
      nextTaskDefinitionMap: {},
      completedTaskDefinition: [],
      currentTaskDefinition: {},
      businessDescr: null,
      businessKey: null,
      taskId: null,
      taskVisible: false,
      backTaskDefinitionKey: null,
      loading: false,
      selectedParticipantRow: {},
      participantValues: {},
      participantCheckeds: {}
    }
  },
  mounted () {
    this.getParticipants();
  },
  watch: {
    variables: {
      handler (curVal, oldVal) {
        this.getParticipants();
      },
      deep: true
    }
  },
  computed: {},
  methods: {
    checkIsNeedTaskExecuters () {
      if (this.currentTaskDefinition.multiInstanceType) {
        return this.participateInfomation.concurrentTaskCompleted && !this.participateInfomation.nextTaskEnd;
      }
      return !this.participateInfomation.nextTaskEnd;
    },
    cleanUpChecked (key, flag) {
      // 清除上一次已选中的参与者项
      Object.keys(this.participantValues).forEach(pkey => {
        if (key !== pkey) {
          if (this.participantCheckeds[pkey]) {
            if (flag) {
              this.participantCheckeds[pkey] = '';
            } else {
              this.participantCheckeds[pkey] = [];
            }
          }
        }
      })
    },
    // ant的checkbox-group的选中会重置已有的排序把会签节点的选择单独处理
    beforeParticipantChange (e, taskDefinitionKey) {
      const { value, checked } = e.target;
      if (checked) {
        // 没有选中，则选中容错
        if (!this.participantCheckeds[taskDefinitionKey].includes(value)) {
          this.participantCheckeds[taskDefinitionKey].push(value);
        }
      } else {
        this.participantCheckeds[taskDefinitionKey] = this.participantCheckeds[taskDefinitionKey].filter(i => i !== value);
      }
      this.participantChange(this.participantCheckeds[taskDefinitionKey]);
    },
    participantChange (e) {
      if (e instanceof Array) {
        e.map(item => {
          const key = item.substring(0, item.indexOf('#'));
          this.cleanUpChecked(key, false);
        })
      } else {
        const key = e.target.value.substring(0, e.target.value.indexOf('#'));
        this.cleanUpChecked(key, true);
      }
    },
    getParticipants () {
      if (this.definitionKey && !this.$route.query.taskId) {
        this.getStart();
      } else {
        this.getTask();
      }
    },
    getStart () {
      start({
        processDefinitionKey: this.definitionKey,
        processInstanceVariable: this.variables,
        displayAllPath: this.displayAllPath
      }).then(res => {
        this.setParams(res.data);
      }).catch(err => {
        console.log('getStart catch ', err);
      });
    },
    getTask () {
      const { taskId } = this.$route.query;
      this.taskId = taskId;
      if (this.taskId) {
        this.reqTask(this.taskId);
      }
    },
    reqTask (taskId) {
      task({ taskId: taskId, processInstanceVariable: this.variables, displayAllPath: this.displayAllPath }).then(res => {
        this.setParams(res.data);
      }).catch(err => {
        console.log('getTask catch ', err);
      });
    },
    listCompletedTaskDefinitionByTaskId () {
      listCompletedTaskDefinitionByTaskId({ taskId:this.taskId }).then(res => {
        this.completedTaskDefinition = res.data;
      }).catch(err => {
        console.log('listCompletedTaskDefinitionByTaskId catch ', err);
      });
    },
    setParams (participateInfomation) {
      const participantValues = {};
      this.participateInfomation = participateInfomation;
      this.currentTaskDefinition = this.participateInfomation.currentTaskDefinition;
      this.nextTaskDefinitions = this.participateInfomation.nextTaskDefinitions;
      this.nextTaskDefinitions.map((item, index) => {
        const candidateExecutors = item.executors;
        if (candidateExecutors.length > 0) {
          const executors = [];
          candidateExecutors.map(executor => {
            executors.push({ value: item.taskDefinitionKey + '#' + executor.id, label: executor.name });
          })
          participantValues[item.taskDefinitionKey] = executors;
        } else {
          participantValues[item.taskDefinitionKey] = [];
        }
        this.nextTaskDefinitionMap[item.taskDefinitionKey] = item;
        // 默认给第一个任务选中一个人
        if (!index) {
          const defaultChecked = participantValues[item.taskDefinitionKey][0];
          if (defaultChecked) {
            this.$set(this.participantCheckeds, item.taskDefinitionKey, (
              item.multiInstanceType ? [defaultChecked.value] : defaultChecked.value
            ));
          }
        }
      })
      this.participantValues = participantValues;
    },
    getParams () {
      const taskExecuters = {};
      let count = 0;
      Object.keys(this.participantCheckeds).forEach(key => {
        const checkeds = this.participantCheckeds[key];
        if (checkeds instanceof Array) {
          if (checkeds.length > 0) {
            taskExecuters[key] = [{ taskDefinitionKey: key, executors: [] }];
            checkeds.map(item => {
              taskExecuters[key][0].executors.push(item.substring(item.indexOf('#') + 1));
            });
          }
        } else {
          if (checkeds) {
            taskExecuters[key] = [{ taskDefinitionKey: key, executors: [] }];
            taskExecuters[key][0].executors.push(checkeds.substring(checkeds.indexOf('#') + 1));
          }
        }
        if (checkeds && checkeds.length > 0) {
          count++;
        }
      })
      if (count === 0 && !this.participateInfomation.nextTaskEnd) {
        notification.error({
          message: '错误',
          description: '请选择后续环节处理人'
        })
        return null
      }
      return {
        taskExecutors: taskExecuters,
        businessDescr: this.businessDescr,
        processDefinitionVersion: this.participateInfomation.processDefinitionVersion,
        processDefinitionKey: this.participateInfomation.processDefinitionKey,
        processInstanceVariable: this.variables,
        concurrentTaskCompleted: this.participateInfomation.concurrentTaskCompleted,
        taskId: this.taskId,
        businessKey: this.businessKey
      }
    },
    addParticipants (record) {
      this.selectedParticipantRow = record
      this.$refs.userSelectList.open()
    },
    handleParticipantChange (selectedRows, selectedRowKeys) {
      const executors = [];
      const taskDefinitionKey = this.selectedParticipantRow.taskDefinitionKey;
      const multiInstanceType = this.selectedParticipantRow.multiInstanceType;
      const targetValue = taskDefinitionKey + '#' + selectedRows[0].userId;
      this.participantValues[taskDefinitionKey].map(item => {
        executors.push(item.value.substring(item.value.indexOf('#') + 1));
      })
      const participantValues = Object.assign({}, this.participantValues);
      if (!executors.includes(selectedRows[0].userId)) {
        participantValues[taskDefinitionKey].push({
          value: taskDefinitionKey + '#' + selectedRows[0].userId,
          label: selectedRows[0].userName
        });
      }
      // 默认选中参与者
      if (multiInstanceType) {
        this.beforeParticipantChange({ target: { value: targetValue, checked: true } }, taskDefinitionKey);
      } else {
        this.participantCheckeds[taskDefinitionKey] = targetValue;
        this.participantChange({ target: { value: targetValue } });
      }
      this.participantValues = participantValues;
    },
    handleBackTask () {
      if (!this.backTaskDefinitionKey) {
        notification.error({
          message: '错误',
          description: '请选择后续处理环节'
        });
        return;
      }
      this.$emit('back', {
        targetTaskDefinitionKey: this.backTaskDefinitionKey,
        taskId: this.taskId,
        businessDescr: this.businessDescr
      })
      this.taskVisible = false;
      this.backTaskDefinitionKey = null;
    },
    accept () {
      const params = this.getParams();
      if (params != null) {
        this.$emit('accept', params);
      }
    },
    back () {
      this.taskVisible = true;
      this.listCompletedTaskDefinitionByTaskId();
    },
    reject () {
      this.$emit('reject', {
        taskId: this.taskId,
        businessDescr: this.businessDescr
      });
    },
    agree () {
      const params = this.getParams();
      if (params != null) {
        this.$emit('agree', params);
      }
    },
    disagree () {
      const params = this.getParams();
      if (params != null) {
        this.$emit('disagree', params);
      }
    }
  }
}
</script>
