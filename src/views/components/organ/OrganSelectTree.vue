<template>
  <a-card :bordered="false">
    <a-modal
      title="组织选择"
      style="top: 50px;"
      :width="500"
      v-model="visible"
      @ok="handleOk">

      <a-tree
        v-if="treeData.length"
        defaultExpandAll
        @select="onOrganSelect"
        :showLine="this.showLine"
        :multiple="this.multiple"
        :selectedKeys="selectedKeys"
        :treeData="treeData"
      />
    </a-modal>
  </a-card>
</template>

<script>
import { listOrganTree } from '@/api/iam/organ'

export default {
  name: 'OrganSelectTree',
  props: {
    multiple: {
      type: [Boolean],
      default: false
    },
    showLine: {
      type: [Boolean],
      default: true
    },
    parentSelectedTrees: {
      type: Array,
      default: () => []
    }
  },
  data () {
    return {
      visible: false,
      treeData: [],
      selectedKeys: this.parentSelectedTrees
    }
  },
  mounted () {
    this.$nextTick(() => {
      listOrganTree().then(res => {
        this.treeData = res.data
      }).catch(err => {
        console.log('listOrganTree catch ', err)
      })
    })
  },
  methods: {
    handleOk () {
      if (this.selectedKeys.length !== 0) {
        this.close()
        this.$emit('change', this.selectedKeys)
      }
    },
    onOrganSelect (selectedKeys, info) {
      this.selectedKeys = selectedKeys
    },
    open() {
      this.visible = true
    },
    close() {
      this.visible = false
    }
  }
}
</script>
