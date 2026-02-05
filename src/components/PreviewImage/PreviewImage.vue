<template>
  <div class="pro-modal" ref="_modal">
    <div v-show="show" class="pro-modal-mask"></div>
    <div v-show="show"
         class="pro-modal-wrap"
         ref="_modalWrap"
         @click.prevent="stopImagePreview"
         @contextmenu.prevent="hiddenPreviewImg"
    >
      <div class="pro-modal-dialog" ref="_modalDialog" :style="modalDialogStyle"
      ></div>
    </div>
  </div>
</template>

<script>
  export default {
    name: "PreviewImage",
    data() {
      return {
        show: false,  // 是否显示
        eleBody: null, // body
        eleImg: null,  // 图片
        eleImgWidth: 0, // 图片宽度
        eleImgHeight: 0, // 图片高度
        eleImgScale: 0, // 图片比例
        currentScale: 1, // 当前缩放比例
        windowWidth: null, // 窗口的宽度
        windowHeight: null, // 窗口的高度
        currentClientX: null, // 当前相对窗口的x位置
        currentClientY: null, // 当前相对窗口的y位置
        left: 0,
        top: 0
      }
    },
    computed: {
      _modalWrap() {
        return this.$refs._modalWrap;
      },
      _modalDialog() {
        return this.$refs._modalDialog;
      },
      _modal() {
        return this.$refs._modal;
      },
      modalDialogStyle() {
        return {
          position: 'absolute',
          left: this.left + 'px',
          top: this.top + 'px'
        }
      }
    },
    methods: {
      // 初始化
      init() {
        this.eleBody = document.body;
        this.addClass(this.eleBody, 'scroll-hidden');
        this.windowWidth = document.body.clientWidth;
        this.windowHeight = document.body.clientHeight;
      },
      // 初始化图片位置
      initImgPosition() {
        if (this.eleImg) {
          let width = this.eleImgWidth,
              height = this.eleImgHeight;
          // 横图大于屏幕
          if (this.eleImgScale > 1 && this.eleImgWidth > this.windowWidth) {
            width = this.windowWidth;
            height = this.windowWidth / this.eleImgScale;
          }else if (this.eleImgScale < 1 && this.eleImgHeight > this.windowHeight) {
            // 竖图大于屏幕
            width = this.windowHeight * this.eleImgScale;
            height = this.windowHeight;
          }
          this.eleImgWidth = width;
          this.eleImgHeight = height;
          this.currentScale = 1;
          this.setImgAttrs();
        }
      },
      // 初始化对话框位置
      initDialogPosition() {
        this.left = (this.windowWidth - this.eleImgWidth) / 2;
        this.top = (this.windowHeight - this.eleImgHeight) / 2;
      },
      loadImgInit(src) {
        let img = document.createElement('img');
        img.src = src;
        img.onload = ()=> {
          this.eleImg = img;
          this.eleImgWidth = img.width;
          this.eleImgHeight = img.height;
          this.eleImgScale = img.width / img.height;
          this._modalDialog.innerHTML = '';
          this._modal.addEventListener('wheel', this.imgZoom, { passive: false });
          this._modalWrap.addEventListener('mousedown', this.imgStartMove, { passive: false });
          this._modalDialog.appendChild(img);
          this.initImgPosition();
          this.initDialogPosition();
          this.showPreviewImg();
        };
      },
      // 开始移动
      imgStartMove(e) {
        e.preventDefault();
        // 记录开始移动的相对位置
        this.currentClientX = e.clientX;
        this.currentClientY = e.clientY;
        // 添加移动
        this._modalWrap.removeEventListener('mousemove', this.imgMove);
        this._modalWrap.addEventListener('mousemove', this.imgMove, { passive: false });
        // 结束移动
        this._modalWrap.removeEventListener('mouseup', this.imgEndMove);
        this._modalWrap.addEventListener('mouseup', this.imgEndMove, { passive: false });
      },
      // 移动中
      imgMove(e) {
        e.preventDefault();
        // 得到相对窗口的位置
        let clientX = e.clientX,
          clientY = e.clientY;
        this.left += clientX - this.currentClientX;
        this.top += clientY - this.currentClientY;
        this.currentClientX = clientX;
        this.currentClientY = clientY;
      },
      // 移动结束
      imgEndMove(e) {
        e.preventDefault();
        this._modalWrap.removeEventListener('mousemove', this.imgMove);
      },
      // 图片缩放
      imgZoom(e) {
        e.preventDefault();
        let currentScale = this.currentScale;
        currentScale += e.deltaY * - 0.002;
        currentScale = Math.min(Math.max(.2, currentScale), 4);

        let diffScale = (currentScale - this.currentScale);
        this.left -= diffScale*this.eleImgWidth/2;
        this.top -= diffScale*this.eleImgHeight/2;

        this.currentScale = currentScale;
        this.setImgAttrs();
      },
      // 设置图片宽高
      setImgAttrs() {
        this.eleImg.width = `${this.currentScale*this.eleImgWidth}`;
        this.eleImg.height = `${this.currentScale*this.eleImgHeight}`;
      },
      showPreviewImg() {
        this.show = true;
      },
      hiddenPreviewImg() {
        this.show = false;
        this._modal.removeEventListener('wheel', this.imgZoom);
        this._modalDialog.removeChild(this.eleImg);
        this.removeClass(this.eleBody, 'scroll-hidden');
      },
      // 开始预览
      startImagePreview(src) {
        if (src) {
          this.init();
          this.loadImgInit(src);
        }
      },
      // 停止预览
      stopImagePreview(e) {
        if (e.target === e.currentTarget) {
          this.hiddenPreviewImg();
        }
      },
      // dom class
      hasClass(obj, cls) {
        return obj.className.match(new RegExp('(\\s|^)' + cls + '(\\s|$)'));
      },
      addClass(obj, cls) {
        if (!this.hasClass(obj, cls)) obj.className += " " + cls;
      },
      removeClass(obj, cls) {
        if (this.hasClass(obj, cls)) {
          let reg = new RegExp('(\\s|^)' + cls + '(\\s|$)');
          obj.className = obj.className.replace(reg, ' ');
        }
      },
      toggleClass(obj,cls){
        if(this.hasClass(obj,cls)){
          this.removeClass(obj, cls);
        }else{
          this.addClass(obj, cls);
        }
      }
    }
  }
</script>

<style lang="less" scoped>
  .pro-modal {
    .pro-modal-mask,
    .pro-modal-wrap {
      position: fixed;
      left: 0;
      right: 0;
      top: 0;
      bottom: 0;
      z-index: 5000;
    }
    .pro-modal-mask {
      background: rgba(0, 0, 0, 0.65);
    }
    .pro-modal-dialog {
      cursor: move;
    }
  }
</style>
<style lang="less">
  body {
    &.scroll-hidden {
      overflow: hidden;
    }
  }
</style>