<template>
  <s-table
    ref="table"
    size="small"
    bordered
    rowKey="taskId"
    :columns="columns"
    :data="loadData"
    class="pro-table ellipsis nowrap fixed">
  </s-table>
</template>

<script>
import { listHisApprovalPage } from '@/api/bpm/taskInstance';
import { STable } from '@/components';

export default {
  name: 'BpmApprovalRecord',
  components: {
    STable
  },
  props: {
    businessKey: {
      type: [String],
      default: null
    }
  },
  data () {
    return {
      columns: [
        {
          title: '处理人',
          dataIndex: 'assigneeName',
          width: 100
        },
        {
          title: '环节名称',
          dataIndex: 'taskName',
          width: 150
        },
        {
          title: '处理类型',
          dataIndex: 'taskTypeDescr',
          width: 100
        },
        {
          title: '处理时间',
          dataIndex: 'taskEndTime',
          width: 160,
          customRender: (v, r) => {
            if (r.taskType) {
              return v;
            }
            return '';
          }
        },
        {
          title: '处理意见',
          dataIndex: 'businessDescr',
          tooltip: true
        }
      ],
      loadData: parameter => {
        const businessKey = this.$route.query.businessKey ? this.$route.query.businessKey : this.businessKey;
        const params = Object.assign(parameter, { businessKey: businessKey });
        return listHisApprovalPage(params).then(res => {
          return res.data;
        }).catch(err => {
          console.log('listHisApprovalPage catch ', err);
        });
      }
    };
  }
};
</script>
