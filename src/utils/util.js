import { isPlainObject } from 'lodash'
import axios from 'axios'
import { Base64 } from 'js-base64'

export function timeFix () {
  const time = new Date()
  const hour = time.getHours()
  return hour < 9 ? '早上好' : hour <= 11 ? '上午好' : hour <= 13 ? '中午好' : hour < 20 ? '下午好' : '晚上好'
}

export function welcome () {
  const arr = ['休息一会儿吧', '准备吃什么呢?', '要不要打一把 DOTA', '我猜你可能累了']
  const index = Math.floor(Math.random() * arr.length)
  return arr[index]
}

/**
 * 触发 window.resize
 */
export function triggerWindowResizeEvent () {
  const event = document.createEvent('HTMLEvents')
  event.initEvent('resize', true, true)
  event.eventType = 'message'
  window.dispatchEvent(event)
}

export function handleScrollHeader (callback) {
  let timer = 0

  let beforeScrollTop = window.pageYOffset
  callback = callback || function () {}
  window.addEventListener(
    'scroll',
    event => {
      clearTimeout(timer)
      timer = setTimeout(() => {
        let direction = 'up'
        const afterScrollTop = window.pageYOffset
        const delta = afterScrollTop - beforeScrollTop
        if (delta === 0) {
          return false
        }
        direction = delta > 0 ? 'down' : 'up'
        callback(direction)
        beforeScrollTop = afterScrollTop
      }, 50)
    },
    false
  )
}

/**
 * Remove loading animate
 * @param id parent element id or class
 * @param timeout
 */
export function removeLoadingAnimate (id = '', timeout = 1500) {
  if (id === '') {
    return
  }
  setTimeout(() => {
    document.body.removeChild(document.getElementById(id))
  }, timeout)
}

// 转换大小单位
export const bytesToSize = bytes => {
  if (bytes === 0) return '0 B';
  let k = 1024,
    size = ['B', 'KB', 'MB', 'GB', 'TB', 'PB', 'EB', 'ZB', 'YB'],
    i = Math.floor(Math.log(bytes) / Math.log(k));
  return (bytes / Math.pow(k, i)).toPrecision(3) + '' + size[i];
}

// 判断是否为空
export const isEmpty = (value) => {
  return (
    value == undefined ||
    !value.length
  )
}

// 创建一个从object中选定的对象
export const pick = (object, props, defaultEmpty) => {
  if (isPlainObject(object)) {
    let obj = {};
    if (Array.isArray(props)) {
      props.map(prop => {
        if (typeof prop == 'string') {
          obj[prop] = object[prop]
        }
      })
    }else if (isPlainObject(props)) {
      Object.keys(props).map(prop => {
        let field = props[prop];
        if (object[field] !== undefined && object[field] !== null) {
          obj[prop] = object[field];
        }else if (defaultEmpty) {
          object[prop] = '';
        }
      })
    }
    return obj;
  }else {
    return  {}
  }
}

// 验证属性
export let hasProp = (instance, prop) => {
  let $options = instance.$options || {},
    propsData = $options.propsData || {};
  return prop in propsData;
}

// uuid
export const _uuid = (len=-10, hex=16) => {
  return Math.random().toString(hex).substr(len)
}

// 附件转换：isAddHost一般没有用，只是为了方便加上host使用，千万不要转化后存入数据库
export const attachsFormat = (attachs, isAddHost=false) => {
  return attachs.map(attach => {
    let {path, ..._attach} = attach;
    path = isAddHost ? process.env.VUE_APP_FILE_API+path : path;
    return {
      name: 'default', ..._attach, path, status: 'done', uid: _uuid()
    }
  })
}

// 附件转json字符串
export const attachsToString = (attachs, extraFields) => {
  if (Array.isArray(attachs)) {
    return JSON.stringify(attachs.map(attach => {
      let att = {name: attach.name, path: attach.path};
      if (Array.isArray(extraFields)) {
        extraFields.map(field => att[field] = attach[field])
      }
      return att;
    }))
  }else {
    return attachs;
  }
}

// 附件字符串转Json
export const attachsToJson = (string, isAddHost) => {
  if (typeof string == 'string' && string.trim()) {
    let attachs = JSON.parse(string);
    if (Array.isArray(attachs)) {
      return attachsFormat(attachs, isAddHost)
    }else {
      throw new Error('不是有效的附件Json字符串')
    }
  }else {
    return []
  }
}

// 附件转链接
export const attachsToLink = attachs => {
  if (Array.isArray(attachs)) {
    let paths = attachs.map(attach => attach.path);
    return paths.join(',');
  }else {
    return '';
  }
}

// 链接转附件
export const linkToAttachs = (linkSting, isAddHost) => {
  if (typeof linkSting == 'string' && linkSting.trim()) {
    return attachsFormat(linkSting.split(',').map(path => ({path})), isAddHost);
  }else {
    return [];
  }
}

const dataURLtoBlob = (dataurl) => {
  var arr = dataurl.split(',');
  var mime = arr[0].match(/:(.*?);/)[1] || 'image/png';
  // 去掉url的头，并转化为byte
  var bytes = Base64.atob(arr[1]);
  // 处理异常,将ascii码小于0的转换为大于0
  var ab = new ArrayBuffer(bytes.length);
  // 生成视图（直接针对内存）：8位无符号整数，长度1个字节
  var ia = new Uint8Array(ab);
  for (var i = 0; i < bytes.length; i++) {
    ia[i] = bytes.charCodeAt(i);
  }
  return new Blob([ab], {
    type: mime
  });
}

export const uploadBase64Img = base64Data => {
  let param = new FormData()  // 创建form对象
  param.append('file', dataURLtoBlob(base64Data), 'avatar.jpeg');
  let config = {
    responseType: 'json',
    headers: {
      'X-Requested-With': 'XMLHttpRequest',
      'Content-Type': 'multipart/form-data'
    }
  }
  return axios.post(process.env.VUE_APP_FILE_API + '/group1/upload?output=json', param, config)
}

export const imgToBase64 = (url, callback, outputFormat) => {
  var canvas = document.createElement('CANVAS'),
    ctx = canvas.getContext('2d'),
    img = new Image;
  img.crossOrigin = 'Anonymous';
  img.onload = function(){
    canvas.height = img.height;
    canvas.width = img.width;
    ctx.drawImage(img,0,0);
    var dataURL = canvas.toDataURL(outputFormat || 'image/png');
    callback.call(this, dataURL);
    canvas = null;
  };
  img.src = url;
}

// Map转化Object
export function mapToObj(map) {
  let obj = Object.create(null);
  for (let [k,v] of map) {
    obj[k] = v;
  }
  return obj;
}

// Object转化Map
export function objToMap(obj) {
  let map = new Map();
  for (let k of Object.keys(obj)) {
    map.set(k, obj[k]);
  }
  return map;
}

// 获取FormModel的字段列表
export function getFormModelFields (insForm) {
  if (insForm && insForm.fields) {
    return insForm.fields.map(({ prop }) => prop)
  } else {
    return []
  }
}