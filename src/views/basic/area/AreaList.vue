<template>
  <a-card :bordered="false">
    <a-row :gutter="16">
      <a-col :span="5">
        <div style="overflow: scroll;height: 700px;">
          <a-tree
            v-if="treeData.length"
            :defaultExpandedKeys="defaultExpandedKeys"
            showLine
            :treeData="treeData"
            @select="areaSelect"
          />
        </div>
      </a-col>
      <a-col :span="19">

        <div class="table-operator">
          <a-button type="primary" icon="sync" :loading="loading" @click="handleAMapArea">同步高德数据</a-button>
        </div>

        <s-table
          ref="table"
          size="small"
          rowKey="areaId"
          bordered
          :columns="columns"
          :data="loadData"
          class="pro-table ellipsis nowrap fixed"
        >
          <span slot="action" slot-scope="text, record">
            <template>
              <a href="javascript: void(0)" @click="handleEdit(record)">编辑</a>
            </template>
          </span>
        </s-table>
      </a-col>
    </a-row>

  </a-card>
</template>

<script>
  import {STable} from '@/components'
  import {listAllAreaTree, listAreaPage, syncAMapArea} from '@/api/basic/area'

  export default {
  name: 'AreaList',
  components: {
    STable
  },
  data () {
    return {
      defaultExpandedKeys: ['0'],
      treeData: [],
      // 查询参数
      queryParam: {},
      loading: false,
      // 表头
      columns: [
        {
          title: '地区名称',
          dataIndex: 'areaName',
          width: 200,
          tooltip: true
        },
        {
          title: '地区编码',
          dataIndex: 'areaId',
          width: 100,
          tooltip: true
        },
        {
          title: '上级地区名称',
          dataIndex: 'parentAreaName',
          width: 200,
          tooltip: true
        },
        {
          title: '操作',
          dataIndex: 'action',
          width: 130,
          fixed: 'right',
          scopedSlots: { customRender: 'action' }
        }
      ],
      // 加载数据方法 必须为 Promise 对象
      loadData: parameter => {
        return listAreaPage(Object.assign(parameter, this.queryParam))
          .then(res => {
            return res.data
          }).catch(err => {
            console.log('listAreaPage catch ', err)
          })
      }
    }
  },
  mounted () {
    this.initAreaTree()
  },
  methods: {
   areaSelect(selectedKeys, info) {
      if (info.selected) {
        this.queryParam.parentAreaId = selectedKeys[0]
        this.$refs.table.refresh(true)
      }
    },
    initAreaTree() {
      listAllAreaTree().then(res => {
        this.treeData = res.data
      }).catch(err => {
        console.log('listAllAreaTree catch ', err)
      })
    },
    handleAMapArea () {
      this.loading = true
      syncAMapArea().then(res => {
        this.loading = false
        this.initAreaTree()
      }).catch(err => {
        this.loading = false
        console.log('syncAMapArea catch ', err)
      })
    },
    handleEdit (record) {
      this.$router.push({path: '/basic/area/edit', query: {areaId: record.areaId}})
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