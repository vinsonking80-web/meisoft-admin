import { BasicLayout, RouteView, PageView } from '@/layouts'
import { constantRouterMap } from '@/config/router.config'

/**
 * 过滤账户是否拥有某一个权限，并将菜单从加载列表移除
 *
 * @param permission
 * @param route
 * @returns {boolean}
 */
function hasPermission (permission, route) {
  if (route.meta && route.meta.permission) {
    let flag = false
    for (let i = 0, len = permission.length; i < len; i++) {
      flag = route.meta.permission.includes(permission[i])
      if (flag) {
        return true
      }
    }
    return false
  }
  return true
}

/**
 * 单账户多角色时，使用该方法可过滤角色不存在的菜单
 *
 * @param roles
 * @param route
 * @returns {*}
 */
// eslint-disable-next-line
function hasRole(roles, route) {
  if (route.meta && route.meta.roles) {
    return route.meta.roles.includes(roles.id)
  } else {
    return true
  }
}

function filterAsyncRouter (routers) {
  if (!routers) {
    return []
  }
  const accessedRouters = routers.filter(router => {
    if (router.component) {
      if (router.component === 'PageView') { // Layout组件特殊处理
        router.component = PageView
      } else if(router.component === 'RouteView') {
        router.component = RouteView
      } else if(router.component === 'Page') {
        router.component = RouteView
      } else {
        const component = router.component
        router.component = loadView(component)
      }
    }

    if (router.children && router.children.length) {
      router.children = filterAsyncRouter(router.children);
      //非隐藏的才做判断
      if (!router.hidden) {
        // 如果存在非页面子节点，则只要子节点都隐藏了，则当前节点就隐藏
        if (router.isLeafNode.type !== '1') {
          router.hidden = router.children.every(({hidden}) => !!hidden)
        }else if (router.redirect) {
          // 如果当前是菜单叶子节点，并且配置重定向地址，则表示当前菜单配置了多个页面，只有在不包含重定向地址的页面才隐藏
          router.hidden = router.children.every(({path}) => path !== router.redirect)
        }
      }
    }
    return true
  })
  return accessedRouters
}


function loadView(view){ // 路由懒加载
  return resolve=>(require([`@/views${view}`],resolve))
}


const permission = {
  state: {
    routers: constantRouterMap,
    addRouters: []
  },
  mutations: {
    SET_ROUTERS: (state, routers) => {
      state.addRouters = routers
      state.routers = constantRouterMap.concat(routers)
    }
  },
  actions: {
    GenerateRoutes ({ commit }, routers) {
      return new Promise(resolve => {
        const { menuRouters, pageRouters } = routers
        const accessedRouters = filterAsyncRouter(menuRouters)
        const ignoreRouters = [
          {
            path: '/index',
            name: 'index',
            component: () => import('@/views/dashboard/Analysis'),
            hidden: false,
            hideChildrenInMenu: false,
            meta: {
              title: '首页',
              keepAlive: false,
              hidden: false,
              hiddenHeaderContent: false,
              icon: 'cstmHome'
            },
            children: null
          },
          {
            path: '/accountcenter',
            name: 'accountcenter',
            component: PageView,
            hidden: true,
            hideChildrenInMenu: false,
            meta: {
              title: '个人中心',
              keepAlive: false,
              hidden: false,
              hiddenHeaderContent: false,
              icon: 'cstmUser'
            },
            children: [
              {
                path: '/accountcenter/accountsetting',
                name: 'accountsetting',
                component: () => import('@/views/account/settings/Index'),
                hidden: true,
                hideChildrenInMenu: false,
                meta: {
                  title: '个人设置',
                  keepAlive: false,
                  hidden: false,
                  hiddenHeaderContent: false
                },
                children: null
              }
            ]
          }
        ]
        let asyncAllRouterMap = [
          {
            path: '/',
            name: 'index',
            component: BasicLayout,
           /* meta: {title: '广电计量云配供应链管理平台'},*/
            meta: {title: '美软网络货运平台'},
            redirect: '/index',
            children: ignoreRouters.concat(accessedRouters)
          },
          { path: '*', redirect: '/404', hidden: true }
        ]
        commit('SET_ROUTERS', asyncAllRouterMap)
        resolve()
      })
    }
  }
}

export default permission
