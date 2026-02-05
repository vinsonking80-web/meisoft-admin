<template>
  <!--
    -- 支持双向绑定的值 --
    selectedKeys：已选择项的keys
    selected：已选择项的实体
    inputVisible：选择器可见
    - 双向绑定【已选键值，已选实体，选择器可见】 -
    <user-selector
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
    row-key="userId"
    row-label-key="userName"
    input-title="用户选择"
    v-bind="$attrs"
    v-on="$listeners"
  >
    <template #searchItem="{slotProps: {queryParam}}">
      <a-form-item label="用户名称">
        <a-input v-model="queryParam.userName" />
      </a-form-item>
      <a-form-item label="登录名">
        <a-input v-model="queryParam.loginName" />
      </a-form-item>
      <a-form-item label="所属机构">
        <organ-tree-selector
          v-model="queryParam.organId"
          :multiple="false"
          style="width: 180px"
        />
      </a-form-item>
    </template>
    <template #selectedTitle="{slotProps: {data}}">
      {{ data.userName }}{{ data.loginName ? `(${data.loginName})` : '' }}
    </template>
  </common-selector>
</template>

<script>

/**
 * CommonSelector：通用选择器基础组件
 * createSelectorHelper：帮助选择器实现多字段双向绑定
 */

import CommonSelector, { createSelectorHelper } from '@/components/CommonSelector'
import OrganTreeSelector from './OrganTreeSelector'
import { listUserPage } from '@/api/iam/user'

export default {
  name: 'UserSelector',
  components: {
    CommonSelector,
    OrganTreeSelector
  },
  mixins: [createSelectorHelper],
  data () {
    return {
      dataApi: listUserPage,
      columns: [
        {
          title: '用户名称',
          dataIndex: 'userName',
          width: 140
        },
        {
          title: '登录名',
          dataIndex: 'loginName',
          width: 140
        },
        {
          title: '所属机构',
          dataIndex: 'organName'
        }
      ]
    }
  }
}
</script>

<style scoped>

</style>