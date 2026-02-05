/**
 * @Author: jing.zou
 * @Date: 2020/7/9 15:12
 */
import Upload from "./Upload";
import UploadInForm from "./UploadInForm";
import ClassifyUpload from "./ClassifyUpload";
import ClassifyUploadInForm from "./ClassifyUploadInForm";

export default {
  install(Vue) {
    Vue.components(Upload.name, Upload);
    Vue.components(UploadInForm.name, UploadInForm);
    Vue.components(ClassifyUpload.name, ClassifyUpload);
    Vue.components(ClassifyUploadInForm.name, ClassifyUploadInForm);
  }
}