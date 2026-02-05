// import Vue from 'vue'
import { deviceEnquire, DEVICE_TYPE } from '@/utils/device'
import { mapState } from 'vuex'
import { isPlainObject } from 'lodash'
import FooterToolBar from '@/components/FooterToolbar'
import STable from '@/components/Table'

// const mixinsComputed = Vue.config.optionMergeStrategies.computed
// const mixinsMethods = Vue.config.optionMergeStrategies.methods

const mixin = {
  computed: {
    ...mapState({
      layoutMode: state => state.app.layout,
      navTheme: state => state.app.theme,
      primaryColor: state => state.app.color,
      colorWeak: state => state.app.weak,
      fixedHeader: state => state.app.fixedHeader,
      fixSiderbar: state => state.app.fixSiderbar,
      fixSidebar: state => state.app.fixSiderbar,
      contentWidth: state => state.app.contentWidth,
      autoHideHeader: state => state.app.autoHideHeader,
      sidebarOpened: state => state.app.sidebar,
      multiTab: state => state.app.multiTab
    })
  },
  methods: {
    isTopMenu () {
      return this.layoutMode === 'topmenu'
    },
    isSideMenu () {
      return !this.isTopMenu()
    }
  }
}

const mixinDevice = {
  computed: {
    ...mapState({
      device: state => state.app.device
    })
  },
  methods: {
    isMobile () {
      return this.device === DEVICE_TYPE.MOBILE
    },
    isDesktop () {
      return this.device === DEVICE_TYPE.DESKTOP
    },
    isTablet () {
      return this.device === DEVICE_TYPE.TABLET
    }
  }
}

const AppDeviceEnquire = {
  mounted () {
    const { $store } = this
    deviceEnquire(deviceType => {
      switch (deviceType) {
        case DEVICE_TYPE.DESKTOP:
          $store.commit('TOGGLE_DEVICE', 'desktop')
          $store.dispatch('setSidebar', true)
          break
        case DEVICE_TYPE.TABLET:
          $store.commit('TOGGLE_DEVICE', 'tablet')
          $store.dispatch('setSidebar', false)
          break
        case DEVICE_TYPE.MOBILE:
        default:
          $store.commit('TOGGLE_DEVICE', 'mobile')
          $store.dispatch('setSidebar', true)
          break
      }
    })
  }
}

const mixinDictionary = {
  created() {
    // 如果有字典查询的定义字段（dictionaryQueryDefine）,则辅助查询字典
    if (this.dictionaryQueryDefine) {
      let categorys = Object.keys(this.dictionaryQueryDefine);
      this.getDictionaryCache(categorys, this.dictionaryQueryDefine, true);
    }
  },
  methods: {
    // 获取字典缓存
    getDictionaryCache(params, dictionaryQueryDefine, createMap = false) {
      return new Promise((resolve, reject) => {
        let categorys = [], busiBodyId, busiUnitId;
        if (typeof params == 'string') {
          categorys = [params]
        }else if (Array.isArray(params)) {
          categorys = params;
        }else if (isPlainObject(params)) {
          categorys = params.categorys;
          busiBodyId = params.busiBodyId;
          busiUnitId = params.busiUnitId;
        }
        this.$store.dispatch('GetDictionary', {categorys, busiBodyId, busiUnitId}).then(dictionarys => {
          categorys.map(category => {
            let dictionary = dictionarys[category],
              optFiled = dictionaryQueryDefine[category];
            if (dictionary) {
              this[optFiled] = dictionary;
              if (createMap) {
                let optFiledMap = {};
                for (let i = 0; i < dictionary.length; i++) {
                  const opt = dictionary[i];
                  optFiledMap[opt.value] = opt;
                }
                // 存一个map值，方便查找
                this[`${optFiled}Map`] = optFiledMap;
              }
            }else {
              this[optFiled] = [];
            }
            resolve()
          })
        }).catch(reject)
      })
    }
  }
}

const mixinDestroyRouter = {
  beforeRouteLeave (to, from, next) {
    // 增加离开路由时清除keep-alive
    if (from && !from.meta.keepAlive) {
      if (this.$vnode && this.$vnode.data.keepAlive) {
        if (this.$vnode.parent && this.$vnode.parent.componentInstance && this.$vnode.parent.componentInstance.cache) {
          if (this.$vnode.componentOptions) {
            let key = this.$vnode.key == null ? this.$vnode.componentOptions.Ctor.cid + (this.$vnode.componentOptions.tag ? `::${this.$vnode.componentOptions.tag}` : '') : this.$vnode.key
            let cache = this.$vnode.parent.componentInstance.cache
            let keys = this.$vnode.parent.componentInstance.keys
            if (cache[key]) {
              if (keys.length) {
                let index = keys.indexOf(key)
                if (index > -1) {
                  keys.splice(index, 1)
                }
              }
              delete cache[key]
            }
          }
        }
      }
      this.$destroy()
    }
    next()
  }
}

const mixinFooterBar = {
  mixins: [mixin, mixinDevice],
  components: { FooterToolBar },
  methods: {
    handleGoBack () {
      this.$router.back()
    }
  }
}

const mixinSTableSearch = {
  data () {
    return {
      // 主键：必须覆盖申明
      primaryKey: null,
      // 新增修改所用Form，必须用ant的FormModal，且ref为同名
      dataForm: {},
      // 搜索修改所用Form，必须用ant的FormModal，且ref为同名
      searchForm: {},
      // 新增修改可见
      visible: false,
      // 以下为stable所需
      selectedRowKeys: [],
      selectedRows: [],
      options: {
        alert: {
          show: true,
          clear: () => {
            this.selectedRowKeys = []
            this.selectedRows = []
          }
        },
        rowSelection: {
          selectedRowKeys: this.selectedRowKeys,
          selectedRows: this.selectedRows,
          onChange: this.onSelectChange
        }
      },
      loadData: parameter => {
        //设置查询缓存
        this.$store.dispatch('SetPageQueryParam', { path: this.$route.path, queryParam: this.searchForm })
        let queryParams = Object.assign({}, parameter, this.searchForm)
        // 搜索前处理参数
        if (typeof this.beforeListSearch == 'function') {
          queryParams = this.beforeListSearch(queryParams)
        }
        return this.listService(queryParams)
          .then(res => res.data)
          .catch(err => {
            console.error('loadData catch ', err)
          })
      },
      saving: false
    }
  },
  created() {
    //初始化组件获取查询缓存
    if (this.$store.getters.pageQueryParam.has(this.$route.path)) {
      this.searchForm = this.$store.getters.pageQueryParam.get(this.$route.path)
    }
  },
  components: {
    STable
  },
  computed: {
    // 列表服务
    listService () {
      return this.listApi || Promise.reject
    },
    // 新增服务
    saveService () {
      return this.saveApi || Promise.reject
    },
    // 获取服务
    getService () {
      return this.getApi || Promise.reject
    },
    // 修改服务
    updateService () {
      return this.updateApi || Promise.reject
    },
    // 删除服务
    deleteService () {
      return this.deleteApi || Promise.reject
    },
    // 批量删除服务
    deletesService () {
      return this.deletesApi || Promise.reject
    },
    // 是否是更新操作
    isUpdated () {
      return !!this.dataForm[this.primaryKey]
    },
    title () {
      return this.isUpdated ? '修改' : '新增'
    },
    submitMessage () {
      return this.isUpdated ? '修改成功' : '新增成功'
    }
  },
  methods: {
    /**
     * 处理选项改变
     * @param selectedRowKeys
     * @param selectedRows
     */
    onSelectChange (selectedRowKeys, selectedRows) {
      this.selectedRowKeys = selectedRowKeys
      this.selectedRows = selectedRows
    },
    /**
     * 处理列表刷新
     */
    handleRefreshSearch () {
      try {
        this.$refs.table.refresh(false)
      } catch (e) {
        console.error('handleRefreshSearch', e)
      }
    },
    /**
     * 处理重置刷新
     */
    handleResetSearch () {
      try {
        this.$refs.table.refresh(true)
      } catch (e) {
        console.error('handleResetSearch', e)
      }
    },
    /**
     * 处理搜索重置
     */
    handleRest () {
      this.searchForm = {}
      this.handleResetSearch()
    },
    /**
     * 处理提交
     */
    handlerSubmit () {
      try {

        if (this.saving) {
          return
        } else {
          this.saving = true
        }

        this.$refs.dataForm.validate().then((...arg) => {
          let formData = { ...this.dataForm }, service = this.saveService

          // 如果是更新操作
          if (this.isUpdated) {
            service = this.updateService
          }

          // 提交前处理参数
          if (typeof this.beforeSubmit == 'function') {
            formData = this.beforeSubmit(formData)
          }

          // 提交服务
          return service(formData)
            .then(res => {
              // 提交前处理参数
              if (typeof this.afterSubmit == 'function') {
                this.afterSubmit(res)
              }

              if (this.isUpdated) {
                this.handleRefreshSearch()
              }else {
                this.handleResetSearch()
              }

              this.visible = false

              this.$notification.success({
                message: '操作成功',
                description: this.submitMessage
              })
            })
        }).finally(() => {
          setTimeout(() => {
            this.saving = false
          }, 200)
        })
      } catch (e) {
        console.error('handlerSubmit', e)
      }
    },
    handlerAdd () {
      this.dataForm = {};
      this.$nextTick(() => {
        this.visible = true
      })
    },
    async handlerEdit (data) {
      let dataForm = { ...data }
      if (dataForm[this.primaryKey] && typeof this.getApi == 'function') {
        let { data } = await this.getApi(
          typeof this.beforeGetterData == 'function' ? this.beforeGetterData(dataForm) : dataForm[this.primaryKey]
        )
        dataForm = data
      }
      this.dataForm = typeof this.beforeSetFieldsValue == 'function' ? this.beforeSetFieldsValue(dataForm) : dataForm
      this.$nextTick(() => {
        this.visible = true
      })
    },
    handlerDelete (data) {
      if (data[this.primaryKey]) {
        this.$confirm({
          title: '是否删除所选记录',
          onOk: () => {
            this.deleteService(data[this.primaryKey]).then(() => {
              this.$notification.success({
                message: '操作成功',
                description: '删除成功'
              })
              this.$refs.table.clearSelected()
              this.handleResetSearch()
            })
          }
        })
      }
    },
    handlerDeletes () {
      if (this.selectedRowKeys.length) {
        this.$confirm({
          title: '是否批量删除所选记录',
          onOk: () => {
            this.deletesService(this.selectedRowKeys).then(() => {
              this.$notification.success({
                message: '操作成功',
                description: '批量删除成功'
              })
              this.$refs.table.clearSelected()
              this.handleResetSearch()
            })
          }
        })
      }
    },
    handlerClose () {
      this.visible = false
    }
  }
}

export { mixin, AppDeviceEnquire, mixinDevice, mixinDictionary, mixinDestroyRouter, mixinFooterBar, mixinSTableSearch }
