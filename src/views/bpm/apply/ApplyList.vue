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
								<a-form-item label="流程状态">
									<a-select v-model="queryParam.processType" style="width: 100%" placeholder="请选择">
                    <a-select-option v-for="item in instanceStatusOpts" :key="item.value">{{item.name}}</a-select-option>
                  </a-select>
								</a-form-item>
							</a-col>
							<a-col :md="8" :sm="24">
								<a-form-item label="申请日期">
									<a-range-picker v-model="queryParam.applyRangeDate" style="width: 100%" format="YYYY-MM-DD"/>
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
				rowKey="instanceId"
				:columns="columns"
				:data="loadData"
        bordered
				class="pro-table ellipsis nowrap fixed"
			>
				<span slot="action" slot-scope="text, record">
					<template>
						<a @click="handleTask(record)">查看</a>
						<a-divider v-if="!record.processEndTime" type="vertical"/>
						<a v-if="!record.processEndTime" @click="handleReTask(record)">处理</a>

						<a-divider v-if="!record.processEndTime" type="vertical"/>
						<a-popconfirm v-if="!record.processEndTime" okText="是" cancelText="否" @confirm="handleDelTask(record)">
							<template slot="title">
								<p>确认删除 {{record.processInstanceTitle}} 吗?</p>
							</template>
							<a href="#">删除</a>
						</a-popconfirm>

						<a-divider v-if="!record.processEndTime" type="vertical"/>
						<a-popconfirm v-if="!record.processEndTime" okText="是" cancelText="否" @confirm="handleWithdraw(record)">
							<template slot="title">
								<p>确认撤回 {{record.processInstanceTitle}} 吗?</p>
							</template>
							<a href="#">撤回</a>
						</a-popconfirm>
					</template>
				</span>
			</s-table>
		</a-card>
	</div>
</template>

<script>
import store from '@/store';
import { STable } from '@/components';
import { listApplyTaskPage } from '@/api/bpm/taskInstance';
import { withdrawInstance, removeInstance } from '@/api/bpm/instance';
import { mapGetters } from 'vuex'

export default {
  name: 'ApplyList',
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
          title: '流程状态',
          width: 100,
          tooltip: true,
          dataIndex: 'statusName',
          customRender: (v, r) => {
            if (!r.processEndTime) {
              return <a-tag color="red">运行中</a-tag>;
            }
            return <a-tag color="blue">已结束</a-tag>;
          }
        },
        {
          title: '当前处理环节',
          width: 150,
          tooltip: true,
          dataIndex: 'currentHandlerTask'
        },
        {
          title: '当前处理人',
          width: 120,
          tooltip: true,
          dataIndex: 'currentHandlerAssignee'
        },
        {
          title: '环节开始时间',
          width: 160,
          tooltip: true,
          dataIndex: 'currentHandlerTime'
        },
        {
          title: '申请时间',
          width: 160,
          tooltip: true,
          dataIndex: 'processStartTime'
        },
        {
          title: '操作',
          dataIndex: 'action',
          width: 160,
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
        if (Array.isArray(params.applyRangeDate) && params.applyRangeDate.length === 2) {
          params.processStartTime = params.applyRangeDate[0].format('YYYY-MM-DD');
          params.processEndTime = params.applyRangeDate[1].format('YYYY-MM-DD');
        }
        return listApplyTaskPage(params)
          .then(res => res.data)
          .catch(err => {
            console.log('listApplyTaskPage catch ', err);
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
  computed: {
    ...mapGetters(['instanceStatusOpts'])
  },
  methods: {
    clearQueryParam () {
      this.queryParam = {};
      this.$refs.table.refresh(true);
    },
    handleTask (record) {
      if (record.businessDetailUrl) {
        this.$router.push({
          path: record.businessDetailUrl,
          query: { businessKey: record.businessKey }
        });
      }
    },
    handleWithdraw (record) {
      if (record.instanceId) {
        withdrawInstance({ instanceId: record.instanceId }).then(res => {
          this.$refs.table.refresh(true);
        })
          .catch(err => {
            console.log('withdrawInstance catch ', err);
          });
      }
    },
    handleReTask (record) {
      if (record.businessEditUrl) {
        this.$router.push({
          path: record.businessEditUrl,
          query: { businessKey: record.businessKey }
        });
      }
    },
    handleDelTask (record) {
      if (record.businessDelUrl) {
        removeInstance(record.businessDelUrl, record.businessKey).then(res => {
          this.$refs.table.refresh(true);
        })
          .catch(err => {
            console.log('removeInstance catch ', err);
          });
      }
    },
    toggleAdvanced () {
      this.advanced = !this.advanced;
    }
  }
};
</script>
