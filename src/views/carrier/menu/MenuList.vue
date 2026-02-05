<template>
  <div>
  <a-card class="card" :bordered="false">
    <a-row :gutter="16">
      <a-col :span="5" style="height:100%">
        <div style="overflow: scroll;height: 700px;">
          <a-tree
            v-if="treeData.length"
            :defaultExpandedKeys="defaultExpandedKeys"
            showLine
            :treeData="treeData"
            @select="menuSelect"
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
          rowKey="menuId"
          bordered
          :columns="columns"
          :data="loadData"
          class="pro-table ellipsis nowrap fixed"
        >
          <span slot="serial" slot-scope="text, record, index">
            {{ index + 1 }}
          </span>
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
                <a-menu-item v-if="record.isEnable === '1'">
                  <a-popconfirm @confirm="handleDisable(record)" okText="是" cancelText="否">
                      <template slot="title">
                        <p>确认禁用 {{record.name}} 吗?子菜单也会一并禁用!</p>
                      </template>
                      <a href="#">禁用</a>
                   </a-popconfirm>
                </a-menu-item>
                <a-menu-item v-if="record.isEnable === '0'">
                  <a-popconfirm @confirm="handleEnable(record)" okText="是" cancelText="否">
                      <template slot="title">
                        <p>确认启用 {{record.name}} 吗?子菜单也会一并启用!</p>
                      </template>
                      <a href="#">启用</a>
                   </a-popconfirm>
                </a-menu-item>
                <a-menu-item>
                  <a-popconfirm @confirm="handleDelete(record)" okText="是" cancelText="否">
                    <template slot="title">
                      <p>确认删除 {{record.name}} 吗?子菜单也会一并删除!</p>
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

  <MenuAdd ref="menuAdd" @handleOk="$refs.table.refresh(true)"/>
  <MenuEdit ref="menuEdit" @handleOk="$refs.table.refresh(true)"/>
  </div>
</template>

<script>
  import { STable } from '@/components'
  import { listMenuTree, listMenuPage, deleteMenuById, enableMenu, disableMenu } from '@/api/carrier/menu'
  import SIcon from '@/components/IconSelector/Icon'
  import MenuAdd from "./MenuAdd";
  import MenuEdit from "./MenuEdit";

  export default {
    name: 'MenuList',
    components: {
      MenuAdd,
      MenuEdit,
      STable, SIcon
    },
    data () {
      return {
        defaultExpandedKeys: ['0'],
        treeData: [],
        // 查询参数
        queryParam: {
          parentMenuId : '0'
        },
        // 表头
        columns: [
          { title: '序号',
            dataIndex: 'sortNumber',
            width: 50,
            fixed: 'left',
            align: 'center'
          },
          {
            title: '菜单编码',
            dataIndex: 'menuCode',
            width: 150,
            fixed: 'left',
            tooltip: true
          },
          {
            title: '菜单名称',
            dataIndex: 'name',
            width: 120,
            fixed: 'left',
            tooltip: true
          },
          {
            title: '菜单布局',
            dataIndex: 'layoutDescr',
            width: 100
          },
          {
            title: '图标',
            dataIndex: 'iconAddress',
            customRender: (text) => {
              return <s-icon name={text} />
            },
            width: 80,
            align: 'center'
          },
          {
            title: '创建人',
            dataIndex: 'createPerson',
            width: 100
          },
          {
            title: '创建时间',
            dataIndex: 'createTime',
            width: 160,
            tooltip: true,
            align: 'center'
          },
          {
            title: '隐藏',
            dataIndex: 'isHidden',
            fixed: 'right',
            customRender: (text, record) => {
              if (record.isHidden === '0') {
                return <a-tag color="blue">否</a-tag>
              }
              return <a-tag color="red">是</a-tag>
            },
            align: 'center',
            width: 50
          },
          {
            title: '状态',
            dataIndex: 'isEnable',
            fixed: 'right',
            customRender: (text) => {
              if (text === '0') {
                return <a-tag color="red">禁用</a-tag>
              }
              return <a-tag color="blue">启用</a-tag>
            },
            width: 50,
            align: 'center'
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
          return listMenuPage(Object.assign(parameter, this.queryParam))
            .then(res => {
              return res.data
            }).catch(err => {
              console.log('listMenuPage catch ', err)
            })
        }
      }
    },
    created () {
      this.initMenuTree()
    },
    methods: {
      menuSelect(selectedKeys, info) {
        if (info.selected) {
          this.queryParam = {
            parentMenuId: selectedKeys[0]
          }
          this.$refs.table.refresh(true)
        }
      },
      initMenuTree() {
        listMenuTree().then(res => {
          this.treeData = [{
            key: '0',
            title: '根菜单',
            children: res.data
          }]
        }).catch(err => {
          console.log('listMenuTree catch ', err)
        })
      },
      handleAdd () {
        this.$refs.menuAdd.open()
      },
      handleEdit (record) {
        this.$refs.menuEdit.open(record.menuId)
      },
      handleDelete (record) {
        deleteMenuById(record.menuId).then(res => {
          this.initMenuTree()
          this.$refs.table.refresh(true)
        }).catch(err => {
          console.log('deleteMenuById catch ', err)
        })
      },
      handleDisable (record) {
        disableMenu(record.menuId).then(res => {
          this.$notification.success({
            message: '成功',
            description: `菜单禁用成功`
          })
          this.$refs.table.refresh(true)
        }).catch(err => {
          console.log('disableMenu catch ', err)
        })
      },
      handleEnable (record) {
        enableMenu(record.menuId).then(res => {
          this.$notification.success({
            message: '成功',
            description: `菜单启用成功`
          })
          this.$refs.table.refresh(true)
        }).catch(err => {
          console.log('enableMenu catch ', err)
        })
      }
    }
  }
</script>