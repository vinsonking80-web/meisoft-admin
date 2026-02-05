import Vue from 'vue'
import moment from 'moment'
import { attachsToJson } from '@/utils/util'

const currencyFormat = function(value) {
  if (!value) {
    return '0'
  }
  let nStr = value.toString();
  let x = nStr.split('.');
  let x1 = x[0]
  let x2 = x.length > 1 ? '.' + x[1] : ''
  let rgx = /(\d+)(\d{3})/
  while (rgx.test(x1)) {
    x1 = x1.replace(rgx, '$1' + ',' + '$2')
  }
  return x1 + x2
}

const filters = {
  currencyFormat,
  str2ymd(val) {
    if (!val) {
      return '--'
    }
    return moment(val).format('YYYY-MM-DD')
  },
  str2Hms(val) {
    if (!val) {
      return '--'
    }
    return moment(val).format('HH:mm:ss')
  },
  fileUrl(url) {
    if (url) {
      return url.startsWith('http') ? url : process.env.VUE_APP_FILE_API + url
    } else {
      return ''
    }
  },
  // 手机号安全处理
  mobileSecurity(val) {
    if (val) {
      return val.substring(0, 3) + '****' + val.substring(7, 11)
    }
    return val
  },
  // 身份证安全处理
  idCardSecurity(val) {
    if (typeof val === 'string') {
      return val.replace(/^(.{5})(?:\d+)(.{5})$/, '$1********$2')
    }
    return val
  },
  // 百分数处理
  percentage(val) {
    if (!isNaN(val) && val !== null) {
      return val * 100 + '%'
    }
    return '/'
  },
  // 四舍五入，保留2位数
  toFixed(val) {
    if (!isNaN(val) && val !== null) {
      return val.toFixed(2) * 1
    }
    return 0
  },
  tenThousandCurrencyFormat (value) {
    if (!value) {
      return '0'
    }
    return currencyFormat((value/10000).toFixed(2)*1)
  },
  defaultAvatar (avatars) {
    if (avatars) {
      let avatar = attachsToJson(avatars)
      if (avatar.length > 0) {
        return avatar[0].path.startsWith('http') ? avatar[0].path : process.env.VUE_APP_FILE_API + avatar[0].path
      }
      return '/default-avatar.png'
    } else {
      return '/default-avatar.png'
    }
  },
  defaultCar (car) {
    if (car) {
      return avatar.startsWith('http') ? car : process.env.VUE_APP_FILE_API + car
    } else {
      return '/default-car.png'
    }
  }
}

Vue.filter('CurrencyFormat', filters.currencyFormat)
Vue.filter('toFixed', filters.toFixed)
Vue.filter('tenThousandCurrencyFormat', filters.tenThousandCurrencyFormat)
Vue.filter('str2ymd', filters.str2ymd)
Vue.filter('str2Hms', filters.str2Hms)
Vue.filter('fileUrl', filters.fileUrl)
Vue.filter('mobileSecurity', filters.mobileSecurity)
Vue.filter('idCardSecurity', filters.idCardSecurity)
Vue.filter('percentage', filters.percentage)
Vue.filter('defaultAvatar', filters.defaultAvatar)
Vue.filter('defaultCar', filters.defaultCar)

export default filters