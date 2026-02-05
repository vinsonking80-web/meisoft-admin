const getters = {
  device: state => state.app.device,
  theme: state => state.app.theme,
  color: state => state.app.color,
  currentPageTab: state => state.app.currentPageTab,
  token: state => state.user.token,
  avatar: state => state.user.avatar,
  nickname: state => state.user.name,
  welcome: state => state.user.welcome,
  elements: state => state.user.elements,
  userInfo: state => state.user.info,
  pageQueryParam: state => state.user.pageQueryParam,
  addRouters: state => state.permission.addRouters,
  multiTab: state => state.app.multiTab,
  fileUploadApi: state => state.app.fileUploadApi,
  excludesFileSuffix: state => state.app.excludesFileSuffix,
  maxFileSize: state => state.app.maxFileSize,
  dictionaryMap: state => state.dictionary.dictionaryMap,
}

export default getters
