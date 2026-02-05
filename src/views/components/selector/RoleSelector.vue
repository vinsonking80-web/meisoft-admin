<template>
  <!--
    -- 支持双向绑定的值 --
    selectedKeys：已选择项的keys
    selected：已选择项的实体
    inputVisible：选择器可见
    - 双向绑定【已选键值，已选实体，选择器可见】 -
    <role-selector
      v-model="selectedKeys"
      :selected.sync="selected"
      :inputVisible.sync="inputVisible"
    />
   -->
  <common-selector
    v-model="localValue"
    :parent-selected.sync="localSelected"
    :parent-input-visible.sync="localInputVisible"
    :data-api="dataApi"
    :input-columns="columns"
    row-key="roleId"
    row-label-key="roleName"
    input-title="角色选择"
    v-bind="$attrs"
    v-on="$listeners"
  >
    <template #searchItem="{slotProps: {queryParam}}">
      <a-form-item label="角色编码">
        <a-input v-model="queryParam.roleCode" />
      </a-form-item>
      <a-form-item label="角色名称">
        <a-input v-model="queryParam.roleName" />
      </a-form-item>
    </template>
    <template #selectedTitle="{slotProps: {data}}">
      {{data.roleName}}{{data.roleCode ? `(${data.roleCode})` : ''}}
    </template>
  </common-selector>
</template>

<script>

/**
 * CommonSelector：通用选择器基础组件
 * createSelectorHelper：帮助选择器实现多字段双向绑定
 */

import CommonSelector, { createSelectorHelper } from '@/components/CommonSelector'
import { listRolePage } from '@/api/iam/role'

export default {
  name: 'RoleSelector',
  mixins: [createSelectorHelper],
  data () {
    return {
      dataApi: listRolePage,
      columns: [
        {
          title: '角色编码',
          dataIndex: 'roleCode',
          width: 140
        },
        {
          title: '角色名称',
          dataIndex: 'roleName',
          width: 140
        },
        {
          title: '描述',
          dataIndex: 'descr',
          width: 140
        }
      ]
    }
  },
  components: {
    CommonSelector
  }
}
</script>

<style scoped>

</style>