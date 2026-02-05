/**
 * @Author: jing.zou
 * @Date: 2020/6/20 17:11
 */

import PreviewImage from './PreviewImage.vue';

export default {
  install(Vue) {
    if (!Vue.prototype.$previewImage) {
      const _PreviewImage = Vue.extend(PreviewImage);
      const previewInstance = new _PreviewImage().$mount();
      document.body.appendChild(previewInstance.$el);
      Vue.prototype.$previewImage = previewInstance;
    }
  }
}