<template>
  <div>
    <bpm-page-view :currentTaskInstance="currentTaskInstance">
      <slot></slot>
      <a-card slot="chart">
        <bpm-workflow-chart :businessKey="businessKey" :definitionKey="definitionKey"/>
      </a-card>
      <a-card slot="record">
        <bpm-approval-record :businessKey="businessKey"/>
      </a-card>
    </bpm-page-view>
  </div>
</template>

<script>

import BpmWorkflowChart from '@/views/components/bpm/BpmWorkflowChart';
import BpmApprovalRecord from '@/views/components/bpm/BpmApprovalRecord';
import { DetailList } from '@/components';
import { getCurrentTaskInstanceByTaskId, getCurrentTaskInstanceByBusinessKey } from '@/api/bpm/taskInstance';
import BpmPageView from './BpmPageView';

export default {
  name: 'BpmWorkflow',
  components: {
    BpmApprovalRecord,
    BpmWorkflowChart,
    DetailList,
    DetailItemList: DetailList.Item,
    BpmPageView
  },
  props: {
    businessKey: {
      type: [String],
      default: null
    },
    definitionKey: {
      type: [String],
      default: null
    }
  },
  data () {
    return {
      currentTaskInstance: null
    };
  },
  watch: {
    businessKey (newValue, oldValue) {
      this.getCurrentTaskInstanceExtra();
    }
  },
  mounted () {
    this.getCurrentTaskInstanceExtra();
  },
  methods: {
    getCurrentTaskInstanceExtra () {
      if (this.$route.query.taskId) {
        getCurrentTaskInstanceByTaskId({ taskId: this.$route.query.taskId }).then(res => {
          this.currentTaskInstance = res.data;
        }).catch(err => {
          console.log('getCurrentTaskInstanceByTaskId catch ', err);
        });
      } else {
        if (this.businessKey) {
          getCurrentTaskInstanceByBusinessKey({ businessKey: this.businessKey }).then(res => {
            this.currentTaskInstance = res.data;
          }).catch(err => {
            console.log('getCurrentTaskInstanceByBusinessKey catch ', err);
          });
        }
      }
    }
  }
}
</script>
