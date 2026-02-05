import Vue from 'vue'
import VueStorage from 'vue-ls'
import config from '@/config/defaultSettings'

// base library
import Antd from 'ant-design-vue'
import Viser from 'viser-vue'
import VueCropper from 'vue-cropper'
import 'ant-design-vue/dist/antd.less'
import directive from "@/directives"
import PreviewImage from "@/components/PreviewImage"
import FooterToolBar from '@/components/FooterToolbar'
import filters from '@/utils/filter' // global filter
import {
  KFormDesign,
  KFormBuild
} from "@/components/FormDesign"
import '@/assets/css/global.less'
import 'quill/dist/quill.core.css'
import 'quill/dist/quill.snow.css'
import 'quill/dist/quill.bubble.css'
import busiCompUse from '@/views/components/use'

// ext library
import VueClipboard from 'vue-clipboard2'
import PermissionHelper from '@/utils/helper/permission'
// import '@/components/use'
import './directives/action'
import VueAMap from 'vue-amap'
import plugins from '@/plugins'
//大屏展示
import dataV from '@jiaminghi/data-view'
VueClipboard.config.autoSetContainer = true

Vue.use(directive)
Vue.use(Antd)
Vue.use(Viser)
Vue.use(VueStorage, config.storageOptions)
Vue.use(VueClipboard)
Vue.use(PermissionHelper)
Vue.use(VueCropper)
Vue.use(PreviewImage);
Vue.use(KFormDesign);
Vue.use(KFormBuild);
Vue.use(busiCompUse);
Vue.component(FooterToolBar.name, FooterToolBar);

Vue.use(VueAMap);

Vue.use(dataV)

Vue.prototype.$filters = filters;

// moment汉化
import moment from 'moment';
import 'moment/locale/zh-cn';
moment.locale('zh-cn');