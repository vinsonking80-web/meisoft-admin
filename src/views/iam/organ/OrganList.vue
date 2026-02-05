<template>
  <div>
  <a-card :bordered="false">
    <a-row :gutter="16">
      <a-col :span="5">
        <div style="overflow: scroll;height: 500px;">
          <a-tree
            v-if="treeData.length"
            :defaultExpandedKeys="defaultExpandedKeys"
            showLine
            :treeData="treeData"
            @select="organSelect"
          />
        </div>
      </a-col>
      <a-col :span="19">

        <div class="table-operator">
          <a-button type="primary" icon="plus" @click="handleAdd()">新建</a-button>
        </div>

        <s-table
          ref="table"
          size="small"
          rowKey="organId"
          bordered
          :columns="columns"
          :data="loadData"
          class="pro-table ellipsis nowrap fixed"
        >
          <span slot="action" slot-scope="text, record">
            <template>
              <a href="javascript: void(0)" @click="handleEdit(record)">编辑</a>
              <a-divider type="vertical" />
            </template>
            <a-dropdown>
              <a class="ant-dropdown-link" href="javascript: void(0)" @click="e => e.stopPropagation()">
                更多 <a-icon type="down" />
              </a>
              <a-menu slot="overlay">
                <a-menu-item>
                   <a-popconfirm @confirm="handleDelete(record)" okText="是" cancelText="否">
                      <template slot="title">
                        <p>确认删除 {{record.name}} 吗?子组织也会一并删除!</p>
                      </template>
                      <a href="javascript: void(0)">删除</a>
                   </a-popconfirm>
                </a-menu-item>
              </a-menu>
            </a-dropdown>
          </span>
        </s-table>
      </a-col>
    </a-row>

  </a-card>

  <OrganAdd ref="organAdd" @handleOk="$refs.table.refresh(true)"/>
  <OrganEdit ref="organEdit" @handleOk="$refs.table.refresh(true)"/>
  </div>
</template>

<script>
import { STable } from '@/components'
import { listOrganTree, listOrganPage, deleteOrganById } from '@/api/iam/organ'
import OrganAdd from "./OrganAdd";
import OrganEdit from "./OrganEdit";

export default {
  name: 'OrganList',
  components: {
    OrganAdd,
    OrganEdit,
    STable
  },
  data () {
    return {
      defaultExpandedKeys: ['0'],
      treeData: [],
      // 查询参数
      queryParam: {},
      // 表头
      columns: [
        {
          title: '排序号码',
          dataIndex: 'sortNumber',
          width: 80,
          tooltip: true
        },
        {
          title: '部门名称',
          dataIndex: 'organName',
          tooltip: true
        },
        {
          title: '上级部门',
          dataIndex: 'parentOrganName',
          tooltip: true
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
        return listOrganPage(Object.assign(parameter, this.queryParam))
          .then(res => {
            return res.data
          }).catch(err => {
            console.log('listOrganPage catch ', err)
          })
      }
    }
  },
  created () {
    this.initOrganTree()
  },
  methods: {
   organSelect(selectedKeys, info) {
      if (info.selected) {
        this.queryParam = {
          parentOrganId: selectedKeys[0]
        }
        this.$refs.table.refresh(true)
      }
    },
    initOrganTree() {
      listOrganTree().then(res => {
        this.treeData = res.data
      }).catch(err => {
        console.log('listOrganTree catch ', err)
      })
    },
    handleAdd () {
      this.$refs.organAdd.open()
    },
    handleEdit (record) {
      this.$refs.organEdit.open(record.organId)
    },
    handleDelete (record) {
      deleteOrganById(record.organId).then(res => {
        this.$notification.success({
          message: '成功',
          description: `组织删除成功`
        })
        this.$refs.table.refresh(true)
      }).catch(err => {
        console.log('deleteOrganById catch ', err)
      })
    },
    onSelectChange (selectedRowKeys, selectedRows) {
      this.selectedRowKeys = selectedRowKeys
      this.selectedRows = selectedRows
    }
  }
}
</script>

<style lang="less">
  .custom-tree {

    /deep/ .ant-menu-item-group-title {
      position: relative;
      &:hover {
        .btn {
          display: block;
        }
      }
    }

    /deep/ .ant-menu-item {
      &:hover {
        .btn {
          display: block;
        }
      }
    }

    /deep/ .btn {
      display: none;
      position: absolute;
      top: 0;
      right: 10px;
      width: 20px;
      height: 40px;
      line-height: 40px;
      z-index: 1050;

      &:hover {
        transform: scale(1.2);
        transition: 0.5s all;
      }
    }
  }
</style>