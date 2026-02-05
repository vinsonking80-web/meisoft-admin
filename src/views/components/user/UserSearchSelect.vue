<template>
  <div>
    <a-input
      :placeholder="placeholder"
      readOnly
      style="width: 100%"
      :value="getValueText()"
      :disabled="readOnly"
      v-bind="$attrs"
    />
    <user-select-list
      :allowEmpty="true"
      :type="userSelectType"
      :rowKey="optKey"
      ref="userSelect"
      @change="handleUserChange"
    />
  </div>
</template>

<script>

  import UserSelectList from './UserSelectList'

  export default {
    name: 'UserSearchSelect',
    components: {
      UserSelectList
    },
    props: {
      value: [Array, String],
      // 单选或者多选，与a-select组件一致
      mode: {
        type: String,
        default: 'default'
      },
      // 允许清空
      allowClear: {
        type: Boolean,
        default: false
      },
      defaultUserList: {
        type: Array,
        default: ()=> ([])
      },
      optKey: {
        type: String,
        default: 'userId'
      },
      readOnly: Boolean,
      placeholder: {
        type: String,
        default: '请选择用户'
      },
      sign: String
    },
    model: {
      prop: 'value',
      event: 'change'
    },
    data() {
      return {
        // 可选的用户列表
        userList: []
      }
    },
    computed: {
      userSelectType() {
        return this.mode === 'multiple' ? 'checkbox' : 'radio';
      }
    },
    methods: {
      getValueText() {
        if (this.value) {
          let value = typeof this.value === 'string' ? [this.value] : this.value;
          let selectedUser = this.userList.filter(user => value.includes(user[this.optKey]));
          return selectedUser.map(user => user.name).join('，');
        }else {
          return null
        }
      },
      changeVal(val) {
        let node = this.userList.map(user => {
          return {data: {attrs: {data: user}}}
        });
        this.$emit('change', val, node);
      },
      openUserSelect() {
        if (this.readOnly) {
          return;
        }
        this.$refs.userSelect.open();
        if (this.value) {
          let selectedRowKeys = typeof this.value === 'string' ? [this.value] : this,value;
          this.$refs.userSelect.updateSelect(selectedRowKeys, this.userList.filter(user => {
            selectedRowKeys.includes(user[this.optKey])
          }))
        }else {
          this.$refs.userSelect.updateSelect([], []);
        }
      },
      handleUserChange(selectedRows) {
        let value;
        if (selectedRows.length) {
          this.userList = selectedRows;
          value = this.mode === 'multiple' ? selectedRows.map(user => user[this.optKey]) : selectedRows[0][this.optKey];
        }else {
          this.userList = [];
          value = this.mode === 'multiple' ? [] : '';
        }
        this.changeVal(value);
      },
      setDefaultUserList(defaultUserList) {
        this.userList = defaultUserList;
      }
    },
    watch: {
      defaultUserList: {
        handler(defaultUserList) {
          this.userList = defaultUserList || [];
        },
        immediate: true,
        deep: true
      }
    }
  }
</script>

<style scoped>

</style>