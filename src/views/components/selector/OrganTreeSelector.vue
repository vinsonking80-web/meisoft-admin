<template>
  <a-tree-select
    show-search
    v-model="localValue"
    allow-clear
    :multiple="multiple"
    :dropdown-style="{
      maxHeight: '400px', overflow: 'auto'
    }"
    :tree-data="treeData"
    treeNodeFilterProp="title"
    placeholder="请选择"
    style="width: 100%"
  />
</template>

<script>

import vModel from '@/mixins/vModel'
import { listOrganTree } from '@/api/iam/organ'

export default {
  name: 'OrganTreeSelector',
  mixins: [vModel],
  data() {
    return {
      treeData: []
    }
  },
  props: {
    mode: {
      type: String,
      default: 'select',
      validator (val) {
        return ['select'].includes(val)
      }
    },
    multiple: {
      type: Boolean,
      default: true
    }
  },
  created () {
    this.getOrganTreeData()
  },
  methods: {
    /**
     * 获取组织树
     */
    getOrganTreeData () {
      listOrganTree().then(res => {
        this.treeData = this.createTreeData(res.data);
      }).catch(e => {
        console.error('listOrganTree', e)
      })
    },
    createTreeData (data) {
      for (let i = 0; i < data.length; i++) {
        let datum = data[i];
        datum.value = datum.key
        if (Array.isArray(datum.children)) {
          datum.children = this.createTreeData(datum.children)
        }
      }
      return data
    }
  }
}
</script>

<style scoped>

</style>