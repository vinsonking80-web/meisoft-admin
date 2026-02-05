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
              @select="categorySelect"
            />
          </div>
        </a-col>
        <a-col :span="19">

          <div class="table-operator">
            <a-button type="primary" shape="round" icon="plus" @click="handleAdd()">新建</a-button>
          </div>

          <s-table
            ref="table"
            size="small"
            rowKey="categoryId"
            :columns="columns"
            :data="loadData"
            bordered
            class="pro-table ellipsis nowrap fixed">

            <span slot="action" slot-scope="text, record">
              <template>
                <a @click="handleEdit(record)">编辑</a>
                <a-divider type="vertical" />
              </template>
              <a-dropdown>
                <a class="ant-dropdown-link">
                  更多 <a-icon type="down" />
                </a>
                <a-menu slot="overlay">
                  <a-menu-item>
                    <a-popconfirm okText="是"
                      cancelText="否"
                      @confirm="handleDelete(record)"
                    >
                      <template slot="title">
                        <p>确认删除 {{record.name}} 吗?子分类也会一并删除!</p>
                      </template>
                      <a href="#">删除</a>
                    </a-popconfirm>
                  </a-menu-item>
                </a-menu>
              </a-dropdown>
            </span>
          </s-table>
        </a-col>
      </a-row>
    </a-card>

    <category-add ref="categoryAdd" @handleOk="() => { $refs.table.refresh(true);initCategoryTree();}"/>

    <category-edit ref="categoryEdit" @handleOk="() => { $refs.table.refresh(true);initCategoryTree();}"/>
  </div>
</template>

<script>
import { STable } from '@/components';
import { listProcessCategoryPage, deleteProcessCategoryById, listProcessCategoryTree } from '@/api/bpm/category';
import CategoryAdd from "@/views/bpm/category/CategoryAdd.vue";
import CategoryEdit from "@/views/bpm/category/CategoryEdit.vue";

export default {
  name: 'CategoryList',
  components: {CategoryEdit, CategoryAdd, STable },
  data () {
    return {
      defaultExpandedKeys: ['0'],
      treeData: [],
      // 查询参数
      queryParam: {},
      // 表头
      columns: [
        {
          title: '分类名称',
          dataIndex: 'name'
        },
        {
          title: '排序号',
          dataIndex: 'sortNumber',
          width: 80,
        },
        {
          title: '创建时间',
          dataIndex: 'createTime',
          width: 160,
        },
        {
          title: '更新时间',
          dataIndex: 'lastUpdateTime',
          width: 160,
        },
        {
          title: '操作',
          dataIndex: 'action',
          width: 120,
          scopedSlots: { customRender: 'action' }
        }
      ],
      // 加载数据方法 必须为 Promise 对象
      loadData: parameter => listProcessCategoryPage(Object.assign(parameter, this.queryParam))
        .then(res => res.data)
        .catch(err => {
          console.log('listProcessCategoryPage catch ', err);
        })
    };
  },
  created () {
    this.initCategoryTree();
  },
  methods: {
    categorySelect (selectedKeys, info) {
      if (info.selected) {
        this.queryParam = { parentCategoryId: selectedKeys[0] };
        this.$refs.table.refresh(true);
      }
    },
    initCategoryTree () {
      listProcessCategoryTree().then(res => {
        this.treeData = [{
          key: '0',
          title: '根分类',
          parentId: '00',
          children: res.data
        }];
      })
        .catch(err => {
          console.log('listProcessCategoryTree catch ', err);
        });
    },
    handleAdd () {
      this.$refs.categoryAdd.open()
    },
    handleDelete (record) {
      deleteProcessCategoryById(record.categoryId).then(res => {
        this.initCategoryTree();
        this.$refs.table.refresh(true);
      })
        .catch(err => {
          console.log('deleteProcessCategoryById catch ', err);
        });
    },
    handleEdit (record) {
      this.$refs.categoryEdit.open(record.categoryId)
    }
  }
};
</script>
