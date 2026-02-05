<template>
  <div class="app-container">
      <a-button-group style="float: right;">
        <a-button type="primary" @click="handleUndo" icon="left">后退</a-button>
        <a-button type="primary" @click="handleRedo" icon="right">前进</a-button>
        <a-button type="primary" @click="handleZoom(0.2)" icon="zoom-in">放大</a-button>
        <a-button type="primary" @click="handleZoom(-0.2)" icon="zoom-out">缩小</a-button>
        <a-button type="primary" @click="handleSave" :loading="saveState" icon="save">保存</a-button>
        <a-button type="primary" @click="handleClose" icon="arrow-left">返回</a-button>
      </a-button-group>
      <div class="bpmn-main-box">
          <!-- 内容区 -->
          <div ref="bpmn" id="bpmn-container" class="bpmn-container"></div>
          <!-- 右侧控制区 -->
          <div ref="bpmnPanel" id="js-properties-panel"></div>
      </div>
  </div>
</template>

<script>
import 'bpmn-js/dist/assets/diagram-js.css';
import 'bpmn-js/dist/assets/bpmn-font/css/bpmn.css';
import 'bpmn-js/dist/assets/bpmn-js.css';
import 'bpmn-js/dist/assets/bpmn-font/css/bpmn-codes.css';
import 'bpmn-js/dist/assets/bpmn-font/css/bpmn-embedded.css';
import 'bpmn-js-properties-panel/dist/assets/element-templates.css';
import 'bpmn-js-properties-panel/dist/assets/properties-panel.css';
import BpmnModeler from 'bpmn-js/lib/Modeler';
import { BpmnPropertiesPanelModule, BpmnPropertiesProviderModule, CamundaPlatformPropertiesProviderModule } from 'bpmn-js-properties-panel';
import camundaModdleDescriptor from 'camunda-bpmn-moddle/resources/camunda.json';
import { getProcessModelJsonById, saveProcessModelJson } from '@/api/bpm/processmodel';

export default {
  name: 'BpmDesignModeler',
  props: {
    modelId: {
      type: [String],
      default: null
    }
  },
  data () {
    return {
      saveState: false,
      zoomScale: 1,
      bpmnModeler: null
    };
  },
  mounted () {
    this.$nextTick(() => {
      this.initModeler();
    });
  },
  methods: {
    initModeler () {
      // 加markRaw去除双向绑定作用域
      this.bpmnModeler = new BpmnModeler({
        container: '#bpmn-container',
        // 添加控制板
        propertiesPanel: {
          parent: '#js-properties-panel'
        },
        // 右侧属性面板
        additionalModules: [
          BpmnPropertiesPanelModule,
          BpmnPropertiesProviderModule,
          CamundaPlatformPropertiesProviderModule
        ],
        moddleExtensions: {
          camunda: camundaModdleDescriptor
        }
      });
      this.handleBpmnXML(this.bpmnModeler);
    },
    handleBpmnXML (bpmnModeler) {
      getProcessModelJsonById({ modelId: this.modelId }).then((res) => {
        const bpmnXML = res.data.replace(/flowable.org\/bpmn/ig, 'camunda.org/schema/1.0/bpmn').replace(/flowable/ig, 'camunda');
        this.bpmnModeler.importXML(bpmnXML).then((res) => {
          this.bpmnModeler.get('canvas').zoom('fit-viewport', 'auto');
        }).catch((e) => {
          console.error('importXML', e);
        });
      }).catch((e) => {
        console.error('getProcessModelJsonById', e);
      });
    },
    handleZoom (val) {
      // 放大缩小倍数flag可以自行设置
      if (val < 0 && this.zoomScale <= 1) {
        return;
      }
      this.zoomScale += val;
      this.bpmnModeler.get('canvas').zoom(this.zoomScale);
    },
    handleUndo () {
      this.bpmnModeler.get('commandStack').undo();
    },
    handleRedo () {
      this.bpmnModeler.get('commandStack').redo();
    },
    handleClose () {
      this.$emit('close');
    },
    handleSave () {
      this.bpmnModeler.saveXML({ format: true }).then((res) => {
        const bpmnXML = res.xml.replace(/camunda.org\/schema\/1.0\/bpmn/ig, 'flowable.org/bpmn').replace(/camunda/ig, 'flowable');
        this.saveState = true;
        saveProcessModelJson({ id: this.modelId, xmlJson: bpmnXML }).then((res) => {
          this.$notification.success({
            message: '成功',
            description: '流程图保存成功'
          });
        }).catch((e) => {
          console.error('saveProcessModelJson', e);
        }).finally(() => {
          this.saveState = false;
        });
      }).catch((e) => {
        console.error('saveXML', e);
      });
    }
  }
};
</script>
<style>
.app-container {
    background-color: white;
    position: relative;
    height: 100vh;
}

.bpmn-main-box {
    width: 100%;
    height: 100%;
    display: flex;
}
.bpmn-container {
    width: 100%;
    height: 100%;
    background: url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImEiIHdpZHRoPSI0MCIgaGVpZ2h0PSI0MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTTAgMTBoNDBNMTAgMHY0ME0wIDIwaDQwTTIwIDB2NDBNMCAzMGg0ME0zMCAwdjQwIiBmaWxsPSJub25lIiBzdHJva2U9IiNlMGUwZTAiIG9wYWNpdHk9Ii4yIi8+PHBhdGggZD0iTTQwIDBIMHY0MCIgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjZTBlMGUwIi8+PC9wYXR0ZXJuPjwvZGVmcz48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSJ1cmwoI2EpIi8+PC9zdmc+') repeat !important;
}
#js-properties-panel {
    border: 1px solid rgba(0, 0, 0, 0.1);
    width: 250px;
}

/* 右下角logo */
.bjs-powered-by {
    display: none;
}
</style>