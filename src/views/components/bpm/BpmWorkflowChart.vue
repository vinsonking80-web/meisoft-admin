<template>
  <div class="bpm-chart">
    <img class="bpm-chart-img" :src="chartUrl" />
  </div>
</template>

<script>

export default {
  name: 'BpmWorkflowChart',
  props: {
    businessKey: {
      type: [String],
      default: null
    },
    definitionKey: {
      type: [String],
      default: null
    }
  },
  data () {
    return {
      chartUrl: null
    };
  },
  created () {
    this.showProcessChart();
  },
  computed: {
    // 业务主键
    _businessKey () {
      return this.businessKey || this.$route.query.businessKey;
    }
  },
  methods: {
    getProcessChart (url) {
      return new Promise((resolve, reject) => {
        const img = document.createElement('img');
        img.crossOrigin = '*';
        img.onload = async () => {
          try {
            const cvs = document.createElement('canvas');
            const ctx = cvs.getContext('2d');
            const width = img.width;
            const height = img.height;
            // 设置宽高
            cvs.setAttribute('width', width + 'px');
            cvs.setAttribute('height', height + 'px');
            // 清空画布
            ctx.clearRect(0, 0, width, height);
            // 把图片放到canvas 画布上
            ctx.drawImage(img, 0, 0, width, height);
            resolve(cvs.toDataURL('image/png', 1));
          } catch (e) {
            reject(e);
          }
        }
        img.src = url;
        img.onerror = reject;
      });
    },
    showProcessChart () {
      const token = this.$store.getters.token;
      const url = `/bpm/processResource/getProcessTraceImageByBusinessKey?businessKey=${this._businessKey}&${token.tokenName}=${token.tokenValue}`;
      this.getProcessChart(`${process.env.VUE_APP_BASE_API}${url}`).then(dataUrl => {
        this.chartUrl = dataUrl;
      }).catch(e => {
        console.error('getProcessChart', e);
      });
    }
  },
  watch: {
    _businessKey () {
      this.showProcessChart();
    },
    definitionKey () {
      this.showProcessChart();
    }
  }
};
</script>
<style lang="less">
.bpm-chart {
  position: relative;

  &-img {
    max-width: 100%;
    height: auto;
  }
}
</style>
