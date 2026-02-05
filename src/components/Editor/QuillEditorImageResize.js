'use strict'
/**
 * User: Jing.Zou
 * Date: 2020/3/29
 * Time: 14:43
 * Desc: 解决img属性变化无法响应事件，非白名单属性被过滤
 */

if (window.Quill) {
  // 忽略属性白名单
  const ImageFormatAttributesList = [
    'alt',
    'height',
    'width',
    'style'
  ];
  let BaseImageFormat = window.Quill.import('formats/image');
  class ImageFormat extends BaseImageFormat {
    static formats (domNode) {
      return ImageFormatAttributesList.reduce(function(formats, attribute) {
        if (domNode.hasAttribute(attribute)) {
          formats[attribute] = domNode.getAttribute(attribute);
        }
        return formats;
      }, {});
    }
    format (name, value) {
      if (ImageFormatAttributesList.indexOf(name) > -1) {
        if (value) {
          this.domNode.setAttribute(name, value);
        } else {
          this.domNode.removeAttribute(name);
        }
      } else {
        super.format(name, value);
      }
    }
  }
  window.Quill.register(ImageFormat, true);
}
