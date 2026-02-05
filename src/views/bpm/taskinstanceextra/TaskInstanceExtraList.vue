<template>
	<div>
		<a-card :bordered="false">
			<div class="table-page-search-wrapper">
				<a-form layout="inline">
					<a-row :gutter="48">
						<a-col :md="8" :sm="24">
							<a-form-item label="流程编号">
								<a-input v-model="queryParam.processInstanceId" placeholder="请输入"/>
							</a-form-item>
						</a-col>
						<a-col :md="8" :sm="24">
							<a-form-item label="流程主题">
								<a-input v-model="queryParam.processInstanceTitle" placeholder="请输入"/>
							</a-form-item>
						</a-col>

						<template v-if="advanced">
							<a-col :md="8" :sm="24">
								<a-form-item label="任务编号">
									<a-input v-model="queryParam.taskId" placeholder="请输入"/>
								</a-form-item>
							</a-col>
							<a-col :md="8" :sm="24">
								<a-form-item label="任务名称">
									<a-input v-model="queryParam.taskName" placeholder="请输入"/>
								</a-form-item>
							</a-col>

							<a-col :md="8" :sm="24">
								<a-form-item label="业务主键">
									<a-input v-model="queryParam.businessKey" placeholder="请输入"/>
								</a-form-item>
							</a-col>

							<a-col :md="8" :sm="24">
								<a-form-item label="结束日期">
									<a-range-picker v-model="queryParam.rangeDate" style="width: 100%" format="YYYY-MM-DD"/>
								</a-form-item>
							</a-col>
						</template>

						<a-col :md="!advanced && 8 || 24" :sm="24">
							<span class="table-page-search-submitButtons" style="float: right; overflow: hidden;">
								<a-button type="primary" shape="round" icon='search' @click="$refs.table.refresh(true)">查询</a-button>
								<a-button style="margin-left: 8px" shape="round" icon='reload' @click="clearQueryParam">重置</a-button>
								<a style="margin-left: 8px" @click="toggleAdvanced">
									{{ advanced ? '收起' : '展开' }}
									<a-icon :type="advanced ? 'up' : 'down'" />
								</a>
							</span>
						</a-col>
					</a-row>
				</a-form>
			</div>
		</a-card>

		<a-card class="card" :bordered="false" style="margin-top: 10px">

			<s-table
				ref="table"
				size="small"
				rowKey="taskId"
				:columns="columns"
				:data="loadData"
        bordered
				class="pro-table ellipsis nowrap fixed"
			>
				<span slot="action" slot-scope="text, record">
					<template>
						<a @click="handleDetail(record)">查看</a>
					</template>
				</span>
			</s-table>
		</a-card>
	</div>
</template>

<script>
import store from '@/store';
import { STable } from '@/components';
import { listTaskInstancePage } from '@/api/bpm/taskInstance';

export default {
  name: 'TaskInstanceExtraList',
  components: { STable },
  data () {
    return {
      mdl: {},
      // 高级搜索 展开/关闭
      advanced: false,
      // 查询参数
      queryParam: {},
      // 表头
      columns: [
        {
          title: '流程编号',
          width: 170,
          tooltip: true,
          fixed: 'left',
          dataIndex: 'processInstanceId'
        },
        {
          title: '流程名称',
          width: 150,
          tooltip: true,
          fixed: 'left',
          dataIndex: 'processDefinitionName'
        },
        {
          title: '流程分类',
          width: 150,
          tooltip: true,
          dataIndex: 'categoryName'
        },
        {
          title: '流程主题',
          width: 200,
          tooltip: true,
          dataIndex: 'processInstanceTitle'
        },
        {
          title: '环节编号',
          width: 170,
          tooltip: true,
          dataIndex: 'taskId'
        },
        {
          title: '环节名称',
          width: 150,
          tooltip: true,
          dataIndex: 'taskName'
        },
        {
          title: '业务主键',
          width: 170,
          tooltip: true,
          dataIndex: 'businessKey'
        },
        {
          title: '环节状态',
          width: 100,
          tooltip: true,
          dataIndex: 'statusName',
          customRender: (v, r) => {
            if (!r.taskEndTime) {
              return <a-tag color="red">审批中</a-tag>;
            }
            return <a-tag color="blue">已结束</a-tag>;
          }
        },
        {
          title: '发起时间',
          width: 160,
          tooltip: true,
          dataIndex: 'taskStartTime'
        },
        {
          title: '结束时间',
          width: 160,
          tooltip: true,
          dataIndex: 'taskEndTime'
        },
        {
          title: '操作',
          dataIndex: 'action',
          width: 100,
          fixed: 'right',
          scopedSlots: { customRender: 'action' }
        }
      ],
      // 加载数据方法 必须为 Promise 对象
      loadData: parameter => {
        // 设置查询缓存
        store.dispatch('SetPageQueryParam', {
          path: this.$route.path,
          queryParam: this.queryParam
        });
        const params = Object.assign(parameter, this.queryParam);
        if (Array.isArray(params.rangeDate) && params.rangeDate.length === 2) {
          params.taskStartTime = params.rangeDate[0].format('YYYY-MM-DD');
          params.taskEndTime = params.rangeDate[1].format('YYYY-MM-DD');
        }
        return listTaskInstancePage(params)
          .then(res => res.data)
          .catch(err => {
            console.log('listTaskInstancePage catch ', err);
          });
      },
      inited: false
    };
  },
  activated () {
    if (this.inited) {
      this.$refs.table.refresh();
    } else {
      this.inited = true;
    }
  },
  created () {
    // 初始化组件获取查询缓存
    if (store.getters.pageQueryParam.has(this.$route.path)) {
      this.queryParam = store.getters.pageQueryParam.get(this.$route.path);
    }
  },
  methods: {
    clearQueryParam () {
      this.queryParam = {};
      this.$refs.table.refresh(true);
    },
    handleDetail (record) {
      if (record.businessDetailUrl) {
        this.$router.push({
          path: record.businessDetailUrl,
          query: { businessKey: record.businessKey }
        });
      }
    },
    toggleAdvanced () {
      this.advanced = !this.advanced;
    }
  }
};
</script>
