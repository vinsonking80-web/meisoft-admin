<template>
	<div>
		<a-card class="card" :bordered="false">
			<div class="table-page-search-wrapper">
				<a-form layout="inline">
					<a-row :gutter="48">
						<a-col :md="8" :sm="24">
							<a-form-item label="流程分类">
								<a-tree-select
									v-model="queryParam.categoryId"
									:dropdownStyle="{ maxHeight: '400px', overflow: 'auto' }"
									allowClear
									treeDefaultExpandAll
									:treeData="treeData"
									treeNodeLabelProp="title"
								/>
							</a-form-item>
						</a-col>
						<a-col :md="8" :sm="24">
							<a-form-item label="流程定义key">
								<a-input v-model="queryParam.modelKey" placeholder=""/>
							</a-form-item>
						</a-col>

						<template v-if="advanced">
							<a-col :md="8" :sm="24">
								<a-form-item label="流程名称">
									<a-input v-model="queryParam.name" placeholder=""/>
								</a-form-item>
							</a-col>
						</template>
						<a-col :md="!advanced && 8 || 24" :sm="24">
							<span class="table-page-search-submitButtons" :style="advanced && { float: 'right', overflow: 'hidden' } || {} ">
								<a-button type="primary" shape="round" icon='search' @click="$refs.table.refresh(true)">查询</a-button>
								<a-button style="margin-left: 8px" shape="round" icon='reload' @click="clearQueryParam">重置</a-button>
								<a style="margin-left: 8px" @click="toggleAdvanced">
									{{ advanced ? '收起' : '展开' }}
									<a-icon :type="advanced ? 'up' : 'down'"/>
								</a>
							</span>
						</a-col>
					</a-row>
				</a-form>
			</div>
		</a-card>

		<a-card class="card" :bordered="false" style="margin-top: 10px">
			<div class="table-operator">
				<a-button type="primary" shape="round" icon="plus" @click="handleAdd()">新建</a-button>
        <a-button icon="import" @click="openUpload" :loading="loading" shape="round">导入</a-button>
			</div>

			<s-table
				ref="table"
				size="small"
				rowKey="id"
				:columns="columns"
				:data="loadData"
        bordered
				class="pro-table ellipsis nowrap fixed">
				<span slot="action" slot-scope="text, record">
					<template>
						<a @click="handleOpenDesigner(record)">管理</a>
						<a-divider type="vertical" />
            <a-dropdown>
              <a class="ant-dropdown-link">
                更多 <a-icon type="down" />
              </a>
              <a-menu slot="overlay">
                <a-menu-item>
                  <a-popconfirm okText="是" cancelText="否" @confirm="handleDelete(record)">
                    <template slot="title">
                      <p>确认删除 {{record.name}} 吗?</p>
                    </template>
                    <a href="#">删除</a>
                  </a-popconfirm>
                </a-menu-item>
                <a-menu-item>
                  <a href="#" @click="handleClone(record)">克隆</a>
                </a-menu-item>
                <a-menu-item>
                  <a-popconfirm okText="是" cancelText="否" @confirm="handleExport(record)">
                    <template slot="title">
                      <p>确认导出 {{record.name}} 吗?</p>
                    </template>
                    <a href="#">导出</a>
                  </a-popconfirm>
                </a-menu-item>
              </a-menu>
            </a-dropdown>
					</template>
				</span>
			</s-table>
		</a-card>

    <upload
      ref="upload"
      v-model="fileList"
      :customFileUploadApi="fileApi"
      :isHeaders="true"
      style="display: none"
      :includes-file-suffix="['zip']"
      @changeDone="handleChangeDone"
    />

    <process-definition-add ref="processDefinitionAdd" @handleOk="$refs.table.refresh(true)"/>

    <process-definition-clone ref="processDefinitionClone" @handleOk="$refs.table.refresh(true)"/>

    <a-drawer title="流程设计与配置" placement="right" :visible="drawerVisible" width="70%" @close="handleCloseDrawer" :destroyOnClose="true">
      <process-definition-edit :model-id="modelId" @close="handleCloseDrawer"/>
    </a-drawer>
	</div>
</template>

<script>
import store from '@/store';
import { STable } from '@/components';
import { listProcessModelPage, exportProcessModel, deleteProcessModelById } from '@/api/bpm/processmodel';
import { downloadZip } from '@/utils/download';
import { listProcessCategoryTreeSelect } from '@/api/bpm/category';
import Upload from '@views/components/upload/Upload';
import ProcessDefinitionAdd from "@/views/bpm/processdefinition/ProcessDefinitionAdd.vue";
import ProcessDefinitionClone from "@/views/bpm/processdefinition/ProcessDefinitionClone.vue";
import ProcessDefinitionEdit from "@/views/bpm/processdefinition/ProcessDefinitionEdit.vue";

export default {
  name: 'ProcessDefinitionList',
  components: {
    ProcessDefinitionEdit,
    ProcessDefinitionClone,
    ProcessDefinitionAdd,
    Upload,
    STable
  },
  data () {
    return {
      mdl: {},
      treeData: [],
      // 高级搜索 展开/关闭
      advanced: false,
      // 查询参数
      queryParam: {},
      // 表头
      columns: [
        {
          title: '流程名称',
          width: 230,
          tooltip: true,
          fixed: 'left',
          dataIndex: 'name'
        },
        {
          title: '流程定义Key',
          width: 200,
          tooltip: true,
          fixed: 'left',
          dataIndex: 'modelKey'
        },
        {
          title: '流程分类',
          width: 150,
          tooltip: true,
          dataIndex: 'categoryName'
        },
        {
          title: '流程定义ID',
          width: 200,
          tooltip: true,
          dataIndex: 'processDefinitionId'
        },
        {
          title: '流程版本',
          width: 90,
          dataIndex: 'version'
        },
        {
          title: '部署人',
          width: 120,
          dataIndex: 'deployPersonName'
        },
        {
          title: '部署时间',
          width: 160,
          dataIndex: 'deployTime'
        },
        {
          title: '创建时间',
          width: 160,
          dataIndex: 'createTime'
        },
        {
          title: '更新时间',
          width: 160,
          dataIndex: 'lastUpdateTime'
        },
        {
          title: '操作',
          dataIndex: 'action',
          width: 120,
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
        return listProcessModelPage(params)
          .then(res => res.data)
          .catch(err => {
            console.log('listProcessModelPage catch ', err);
          });
      },
      fileList: [],
      fileApi: `${process.env.VUE_APP_BASE_API}/bpm/processModel/importProcessModel`,
      loading: false,
      drawerVisible: false,
      modelId: ''
    };
  },
  created () {
    // 初始化组件获取查询缓存
    if (store.getters.pageQueryParam.has(this.$route.path)) {
      this.queryParam = store.getters.pageQueryParam.get(this.$route.path);
    }
  },
  mounted () {
    this.$nextTick(() => {
      this.loadCategoryTree();
    });
  },
  methods: {
    openUpload() {
      // 清空上传列表
      this.fileList = [];
      this.$nextTick(() => {
        this.$refs.upload && this.$refs.upload.openUpload();
      });
    },
    clearQueryParam () {
      this.queryParam = {};
      this.$refs.table.refresh(true);
    },
    handleAdd () {
      this.$refs.processDefinitionAdd.open()
    },
    handleOpenDesigner (record) {
      this.drawerVisible = true;
      this.modelId = record.id
    },
    handleCloseDrawer () {
      this.drawerVisible = false;
    },
    handleClone (record) {
      this.$refs.processDefinitionClone.open(record.id)
    },
    handleChangeDone (fileList) {
      this.loading = false;
      if (fileList.length > 0) {
        this.fileList = [];
        this.$refs.table.refresh(true);
      }
    },
    handleDelete (record) {
      deleteProcessModelById({ modelId: record.id }).then(res => {
        this.$refs.table.refresh(true);
      })
        .catch(err => {
          console.log('deleteProcessModelById catch ', err);
        });
    },
    handleExport (record) {
      exportProcessModel({ modelId: record.id }).then(res => {
        downloadZip(res);
      }).catch(err => {
          console.log('exportProcessModel catch ', err);
      });
    },
    onSelectChange (selectedRowKeys, selectedRows) {
      this.selectedRowKeys = selectedRowKeys;
      this.selectedRows = selectedRows;
    },
    toggleAdvanced () {
      this.advanced = !this.advanced;
    },
    loadCategoryTree () {
      listProcessCategoryTreeSelect().then(res => {
        this.treeData = res.data;
      }).catch(err => {
          console.log('listProcessCategoryTreeSelect catch ', err);
      });
    }
  }
};
</script>
