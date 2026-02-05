'use strict'

/**
 * User: Jing.Zou
 * Date: 2020/2/13
 * Time: 15:12
 * Desc: 枚举值定义
 */

const commonDefine = {
  yesOrNo: {
    yes: ['是', '1'],
    no: ['否', '0']
  },
  activity: {
    enable: ['启用', '1'],
    disable: ['禁用', '0']
  },
  gender: {
    man: ['男', '1'],
    woman: ['女', '2']
  },
  userType: {
    internal: ['内部用户', '1'],
    external: ['外部用户', '2']
  },
  organType: {
    company: ['公司', '1'],
    dept: ['部门', '2']
  },
  // 审批状态
  bpmCheck: {
    un_submit: ['未提交', '1'],
    check: ['审批中', '2'],
    finish: ['已审批', '3']/* ,
     back_start: ['驳回至发起人', '4'] */
  },
  taskStatus: {
    accept: ['通过', 'accept'],
    reject: ['驳回', 'reject'],
    back: ['退回', 'back'],
    backStart: ['退回到发起人', 'backStart'],
    agree: ['同意', 'agree'],
    disagree: ['不同意', 'disagree'],
    create: ['创建流程', 'create'],
    delegate: ['委托', 'delegate'],
    transfer: ['转办', 'transfer'],
    withdraw: ['撤回流程', 'withdraw']
  },
  instanceStatus: {
    run: ['运行中', 'run'],
    end: ['已结束', 'end']
  }
}

// 定义 name：[descr: 描述, type: 值(默认序号)]
const enumDefine = {
  yesOrNo: {
    types: commonDefine.yesOrNo,
    desc: '是否'
  },
  activity: {
    types: commonDefine.activity,
    desc: '活动状态'
  },
  gender: {
    types: commonDefine.gender,
    desc: '性别'
  },
  userType: {
    types: commonDefine.userType,
    desc: '用户类型'
  },
  organType: {
    types: commonDefine.organType,
    desc: '组织类型'
  },
  taskStatus: {
    types: commonDefine.taskStatus,
    desc: '工作流任务状态'
  },
  instanceStatus: {
    types: commonDefine.instanceStatus,
    desc: '工作流状态'
  },
  bpmCheck: {
    types: commonDefine.bpmCheck,
    desc: '流程审核状态'
  },
  variableType: {
    types: {
      loginUser: ["登录用户", "1"],
      selectUsers: ["选择固定用户", "2"],
      loginOrgan: ["登录用户组织", "3"],
      loginOrganChilds: ["登录用户组织及下级组织", "4"],
      selectOrgans: ["选择固定组织", "5"],
      selectOrganChilds: ["选择固定组织及下级组织", "6"],
      bizInterface: ["业务接口", "99"],
    },
    desc: '数据权限变量类型'
  },
  wxMsgType: {
    types: {
      text: ['文本消息', 'text'],
      image: ['图片消息', 'image'],
      voice: ['语音消息', 'voice'],
      video: ['视频消息', 'video'],
      music: ['音乐消息', 'music'],
      news: ['文章链接', 'news'],
      mpnews: ['公众号图文消息', 'mpnews'],
      wxcard: ['卡券消息', 'wxcard'],
      miniprogrampage: ['小程序消息', 'miniprogrampage'],
      msgmenu: ['菜单消息', 'msgmenu']
    },
    desc: '微信消息类型'
  },
  questionStatus: {
    types: {
      submit: ['未提交', '1'],
      plan: ['待安排', '2'],
      handle: ['待处理', '3'],
      check: ['待审核', '4'],
      end: ['已完成', '5'],
      back: ['打回', '6']
    },
    desc: '问题状态'
  },
  checkStatus: {
    types: {
      un_check: ['未审核', '0'],
      check: ['已审核', '1'],
      back: ['未通过', '2']
    },
    desc: '审核状态'
  },
  freezeStatus: {
    types: {
      un_confirm: ['正常', '0'],
      confirm: ['冻结', '1']
    },
    desc: '冻结状态'
  },
  serialType: {
    types: {
      goods_source: ['货源订单', '1'],
      goods_order: ['发货订单', '2'],
      assgin_car: ['派车订单', '3'],
      car_source: ['车源订单', '4'],
      assgin_contract: ['派车订单合同编号', '5']
    },
    desc: '流水号类型'
  },
  goodsSourceStatus: {
    types: {
      wait_check: ['待审', '1'],
      grab_order: ['抢单', '2'],
      assign: ['派遣', '3'],
      end: ['完结', '4']
    },
    desc: '货源状态'
  },
  assginStatus: {
    types: {
      not_scene: ['未进场', '1'],
      in_scene: ['已进场', '2'],
      transit: ['已在途', '3'],
      arrive: ['已到车', '4'],
      receipt: ['已回单', '5'],
      settle: ['已结算', '6']
    },
    desc: '派车状态'
  },
  goodsOrderStatus: {
    types: {
      not_assign: ['未派遣', '1'],
      assign: ['已派遣', '2'],
      transit: ['已在途', '3'],
      arrive: ['已到达', '4'],
      receipt: ['已回单', '5']
    },
    desc: '订单状态'
  },
  staffType: {
    types: {
      cargo: ['货主', '1'],
      carrier: ['承运商', '2']
    },
    desc: '员工类型'
  }
}

const mapEnumState = function() {
  let state = {}, enumList = []
  Object.keys(enumDefine).map(key => {
    let Enum = enumDefine[key].types,
      desc = enumDefine[key].desc,
      // 翻译所用 {descr: value, value: descr}
      stateMapName = `${key}Map`,
      // 下拉列表所用 [{name, value}]
      stateOptsName = `${key}Opts`,
      // 枚举值 enumKey: {descr, type}
      stateEnumName = `${key}Enum`,
      stateMap = {}, stateOpts = [], stateEnum = {};
    Object.keys(Enum).map((EnumKey, index) => {
      let [name, value] = Enum[EnumKey], opt = {};
      opt.name = name;
      opt.label = name;
      opt.value = value || (index + 1).toString();
      stateMap[opt.name] = opt.value;
      stateMap[opt.value] = opt.name;
      stateOpts.push(opt);
      stateEnum[EnumKey] = {
        descr: opt.name,
        type: opt.value
      }
    })
    // 生成map后缀：一般用于翻译
    state[stateMapName] = stateMap;
    // 生成Opts后缀：一般用于下拉框
    state[stateOptsName] = stateOpts;
    // 生成Enum后缀：一般用于判断
    state[stateEnumName] = stateEnum;

    enumList.push({label: desc, value: key})
  });
  // 枚举值集合
  state.enumList = enumList;
  return state;
}

const mapEnumGetters = () => {
  let getters = {};
  Object.keys(enumDefine).map(key => {
    let stateMapName = `${key}Map`,
      stateOptsName = `${key}Opts`,
      stateEnumName = `${key}Enum`;
    getters[stateMapName] = state => state[stateMapName];
    getters[stateOptsName] = state => state[stateOptsName];
    getters[stateEnumName] = state => state[stateEnumName];
    getters.enumList = state => state.enumList;
  });
  getters.getEnumOptsByName = state => enumName => {
    return state[`${enumName}Opts`];
  };
  return getters;
}

export default {
  state: mapEnumState(),
  getters: mapEnumGetters()
}