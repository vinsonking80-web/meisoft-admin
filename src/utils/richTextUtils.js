'use strict'
/**
 * User: Jing.Zou
 * Date: 2020/3/29
 * Time: 15:46
 * Desc:
 */

const HOST_SIGN = 'VUE_APP_FILE_API';
const HOST_ADDRESS = process.env.VUE_APP_FILE_API;

/**
 * 处理富文本里的图片宽度自适应
 * 1.没有style，添加style="max-width:100%;"
 * 2.没有max-width，添加max-width:100%
 * @param html
 * @returns {void|string|*}
 */
export const formatRichImg = html => {
  let imgReg = new RegExp(/<img[^>]*>/, 'gi'),// 匹配img标签
    imgNameMarkReg  = new RegExp(/\<img/, 'gi'),// 匹配img标签名字标记
    styleReg = new RegExp(/style="[^"]+"/, 'gi'), // 匹配style属性
    styleNameMarkReg  = new RegExp(/style="/, 'gi'),// 匹配style名字标记
    maxWidthReg = new RegExp(/max-width/, 'gi'); // 匹配max-width
  return html.replace(imgReg, function(match, capture) {
    if (styleReg.test(match)) {
      match = match.replace(styleReg, function(_match, _capture) {
        // 如果不包含maxWidth，则添加maxWidth
        if (!maxWidthReg.test(_match)) {
          _match = _match.replace(styleNameMarkReg, 'style="max-width:100%;')
        }
        return _match;
      });
    }else {
      // 没有style属性，手动添加style
      match = match.replace(imgNameMarkReg, '<img style="max-width:100%;"');
    }
    return match
  });
};

/**
 * 地址转标志
 * @param richText 富文本内容
 * @param address 地址
 * @returns {string|*}
 */
export const addressToSign = (richText, address = HOST_ADDRESS) => {
  let reg = new RegExp(address, 'gi');
  if (typeof richText == 'string') {
    return richText.replace(reg, `$${HOST_SIGN}$`);
  } else {
    console.error(`addressToSign：请传人有效的富文本内容！`)
    return '';
  }
}

/**
 * 标志转地址
 * @param richText 富文本内容
 * @param sign 标志
 * @returns {string|*}
 */
export const signToAddress = (richText, sign = HOST_SIGN) => {
  let reg = new RegExp(eval(`/\\$${sign}\\$/`), 'gi');
  if (typeof richText == 'string') {
    return richText.replace(reg, HOST_ADDRESS);
  } else {
    console.error(`signToAddress：请传人有效的富文本内容！`)
    return '';
  }
}

/**
 * 转化富文本：把图片地址转化成标志，把图片宽度自适应（兼容小程序与官网显示）
 * @param html
 */
export const formatRichText = html => {
  return formatRichImg(addressToSign(html));
};