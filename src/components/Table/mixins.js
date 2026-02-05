'use strict'
/**
 * User: Jing.Zou
 * Date: 2020/2/10
 * Time: 10:34
 * Desc:
 */

export const mixinTableClick = {
  methods: {
    // private
    _changeSelectedRow (eventName, selectType, selectedRowKeys, selectedRows) {
      // 更新选择
      typeof this.updateSelect === 'function' && this.updateSelect(selectedRowKeys, selectedRows)
      // 更新父组件的选中
      if (this.rowSelection && typeof this.rowSelection.onChange === 'function') {
        this.rowSelection.onChange(selectedRowKeys, selectedRows)
        this.$emit(`${eventName}Row`, selectType, selectedRowKeys, selectedRows)
      }
    },
    // public
    proxyClickMethod (eventName, record, beforeClickRes) {
      // 判断混入方法是否可用
      if (
        this.rowKey == undefined ||
        this.selectedRowKeys == undefined ||
        this.selectedRows == undefined ||
        !this.rowSelection
      ) {
        return () => {}
      }

      if (typeof beforeClickRes == 'function') {
        let res = beforeClickRes(record)
        // 这里对禁用的行做一个拦截
        if (res && res.props && res.props.disabled) {
          return () => {}
        }
      }

      return e => {
        // 1，不管是单选还是多选，单击都只是选中
        let rowKeyVal = record[this.rowKey],
          tarIndex = this.selectedRowKeys.indexOf(rowKeyVal),
          isChecked = tarIndex !== -1,
          selectedRowKeys = [...this.selectedRowKeys],
          selectedRows = [...this.selectedRows],
          selectType = this.rowSelection.type ? this.rowSelection.type : 'checkbox'

        if (selectType === 'checkbox') {
          if (isChecked) {
            selectedRowKeys.splice(tarIndex, 1)
            selectedRows.splice(tarIndex, 1)
          } else {
            selectedRowKeys.push(rowKeyVal)
            selectedRows.push(record)
          }
        } else if (selectType === 'radio') {
          selectedRowKeys = [rowKeyVal]
          selectedRows = [record]
        }
        this._changeSelectedRow(eventName, selectType, selectedRowKeys, selectedRows)
      }
    },
    onRowSelect (record, selected) {
      let selectedRowKeys = [...this.selectedRowKeys],
        selectedRows = [...this.selectedRows],
        rowKeyVal = record[this.rowKey],
        tarIndex = this.selectedRowKeys.indexOf(rowKeyVal),
        selectType = this.rowSelection.type ? this.rowSelection.type : 'checkbox'
      // 如果是单选，则只选中当前行
      if (selectType === 'radio') {
        selectedRowKeys = [rowKeyVal]
        selectedRows = [record]
      } else {
        // 如果是选中并且不存在
        if (selected && tarIndex === -1) {
          selectedRowKeys.push(rowKeyVal)
          selectedRows.push(record)
        } else if (!selected && tarIndex > -1) {
          selectedRowKeys.splice(tarIndex, 1)
          selectedRows.splice(tarIndex, 1)
        }
      }
      typeof this.updateSelect === 'function' && this.updateSelect(selectedRowKeys, selectedRows)
      if (this.rowSelection && typeof this.rowSelection.onChange == 'function') {
        this.rowSelection.onChange(selectedRowKeys, selectedRows)
      }
    },
    onRowSelectAll (selected, rows, changeRows) {
      // 暂时没有需要多选有禁用行的情况，如需要增加，则全选的时候需要过滤
      let selectedRowKeys = [...this.selectedRowKeys],
        selectedRows = [...this.selectedRows]

      // 如果是选中状态，并且不包含，则依次加入选的key
      if (selected) {
        rows.map(record => {
          let rowKeyVal = record[this.rowKey]
          if (!selectedRowKeys.includes(rowKeyVal)) {
            selectedRowKeys.push(rowKeyVal)
            selectedRows.push(record)
          }
        })
      } else {
        // 如果是非选中状态，则依次移除选中
        changeRows.map(record => {
          let rowKeyVal = record[this.rowKey],
            tarIndex = selectedRowKeys.indexOf(rowKeyVal)

          if (tarIndex > -1) {
            selectedRowKeys.splice(tarIndex, 1)
            selectedRows.splice(tarIndex, 1)
          }
        })
      }
      typeof this.updateSelect === 'function' && this.updateSelect(selectedRowKeys, selectedRows)
      if (this.rowSelection && typeof this.rowSelection.onChange == 'function') {
        this.rowSelection.onChange(selectedRowKeys, selectedRows)
      }
    }
  }
}

export const autoResize = {
  data () {
    return {
      wrappedWidth: undefined,
      resizeTimer: null,
      localColumns: [],
      localScroll: undefined
    }
  },
  props: {
    columns: {
      type: Array,
      default: () => ([])
    },
    scroll: {
      type: Object,
      default: undefined
    }
  },
  watch: {
    columns () {
      this.refreshFixedOrScrollStatus()
    },
    scroll () {
      this.refreshFixedOrScrollStatus()
    }
  },
  mounted () {
    const delay = 300
    window.addEventListener('resize', e => {
      if (this.resizeTimer !== null) {
        clearTimeout(this.resizeTimer)
      }
      this.resizeTimer = setTimeout(() => {
        this.resizeTimer = null
        this.setWrappedWidth()
      }, delay)
    })
    this.setWrappedWidth()
  },
  methods: {
    getScroll (columns) {
      let allFixedWidth = true, scrollWidth = (this.rowSelection ? 62 : 0),
        deepCalc = cols => {
          cols.map(({ children, width }) => {
            if (children) {
              deepCalc(children)
            } else {
              if (isNaN(width)) {
                allFixedWidth = false
              } else {
                scrollWidth += width * 1
              }
            }
          })
        }

      deepCalc(columns)
      return { allFixedWidth, scrollWidth }
    },
    // 刷新本地的columns
    refreshFixedOrScrollStatus () {
      let columns = this.columns.map(col => {
          if (col.tooltip && !col.scopedSlots && !col.customRender) {
            return {
              ...col,
              customRender: (text) => {
                let placement;
                switch (col.align) {
                  case 'right':
                    placement = 'topRight';
                    break;
                  case 'center':
                    placement = 'top';
                    break;
                  default:
                    placement = 'topLeft';
                }
                return (
                  <a-tooltip title={text} placement={placement}>
                    <div style={{width: '100%', overflow: 'hidden', textOverflow: 'ellipsis'}}>{text}</div>
                  </a-tooltip>
                )
              }
            }
          }else {
            return col;
          }
        }),
        { allFixedWidth, scrollWidth } = this.getScroll(columns)
      // 如果table项均为固定宽度，并且没有设置scrollX
      // 如果可视宽度小于设置列的总宽度，才出现滚动条，不过滤固定列；否则，不出现滚动条，过滤固定列
      if (allFixedWidth && (!this.scroll || !this.scroll.x)) {
        if (this.wrappedWidth > scrollWidth) {
          this.localColumns = columns.map(({ fixed, ...col }) => col)
          this.localScroll = (this.scroll && this.scroll.y) ? {y: this.scroll.y} :undefined
        } else {
          this.localColumns = columns
          this.localScroll = Object.assign({}, this.scroll, { x: scrollWidth })
        }
      } else {
        this.localColumns = columns
        this.localScroll = this.scroll
      }
      // console.info(`scrollWidth: ${scrollWidth}`, `wrappedWidth: ${this.wrappedWidth}`)
    },
    setWrappedWidth () {
      // tableWrappedRef绑定为包裹table的dom元素
      setTimeout(()=> {
        if (this.$refs.tableWrappedRef) {
          this.wrappedWidth = this.$refs.tableWrappedRef.offsetWidth
          this.refreshFixedOrScrollStatus()
        }
      }, 200);
    }
  }
}