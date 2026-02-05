/*
 * author kcz
 * date 2019-11-20
 * description 默认导入json数据格式
 */
export default `{
    "list": [
        {
            "type": "card",
            "label": "输入框",
            "list": [
                {
                    "type": "grid",
                    "label": "栅格布局",
                    "icon": "icon-zhage",
                    "columns": [
                        {
                            "span": 12,
                            "list": [
                                {
                                    "type": "input",
                                    "label": "必填+默认值",
                                    "icon": "icon-write",
                                    "options": {
                                        "type": "text",
                                        "width": "100%",
                                        "defaultValue": "这里有一些内容zzz",
                                        "placeholder": "请输入",
                                        "clearable": true,
                                        "maxLength": null,
                                        "hidden": false,
                                        "disabled": false,
                                        "readonly": false
                                    },
                                    "model": "input_1600931533811",
                                    "key": "input_1600931533811",
                                    "rules": [
                                        {
                                            "required": true,
                                            "message": "必填项"
                                        }
                                    ]
                                },
                                {
                                    "type": "input",
                                    "label": "禁用",
                                    "icon": "icon-write",
                                    "options": {
                                        "type": "text",
                                        "width": "100%",
                                        "defaultValue": "",
                                        "placeholder": "请输入",
                                        "clearable": true,
                                        "maxLength": null,
                                        "hidden": false,
                                        "disabled": true,
                                        "readonly": true
                                    },
                                    "model": "input_1600933522023",
                                    "key": "input_1600933522023",
                                    "rules": [
                                        {
                                            "required": false,
                                            "message": "必填项"
                                        }
                                    ]
                                }
                            ]
                        },
                        {
                            "span": 12,
                            "list": [
                                {
                                    "type": "input",
                                    "label": "只读",
                                    "icon": "icon-write",
                                    "options": {
                                        "type": "text",
                                        "width": "100%",
                                        "defaultValue": "这里有一些内容zzz",
                                        "placeholder": "请输入",
                                        "clearable": false,
                                        "maxLength": null,
                                        "hidden": false,
                                        "disabled": false,
                                        "readonly": true
                                    },
                                    "model": "input_1600931534863",
                                    "key": "input_1600931534863",
                                    "rules": [
                                        {
                                            "required": false,
                                            "message": "必填项"
                                        }
                                    ]
                                }
                            ]
                        }
                    ],
                    "options": {
                        "gutter": 24
                    },
                    "key": "grid_1600931532189"
                }
            ],
            "key": "card_1600931521176"
        },
        {
            "type": "card",
            "label": "文本框",
            "list": [
                {
                    "type": "textarea",
                    "label": "最小4行，最多6行",
                    "icon": "icon-edit",
                    "options": {
                        "width": "100%",
                        "minRows": 4,
                        "maxRows": 6,
                        "maxLength": null,
                        "defaultValue": "",
                        "clearable": true,
                        "hidden": false,
                        "disabled": false,
                        "readonly": false,
                        "placeholder": "请输入"
                    },
                    "model": "textarea_1600933401445",
                    "key": "textarea_1600933401445",
                    "rules": [
                        {
                            "required": true,
                            "message": "必填项"
                        }
                    ]
                },
                {
                    "type": "textarea",
                    "label": "最小3行，高度自适应",
                    "icon": "icon-edit",
                    "options": {
                        "width": "100%",
                        "minRows": 3,
                        "maxRows": null,
                        "maxLength": null,
                        "defaultValue": "",
                        "clearable": true,
                        "hidden": false,
                        "disabled": false,
                        "readonly": true,
                        "placeholder": "请输入"
                    },
                    "model": "textarea_1600933453758",
                    "key": "textarea_1600933453758",
                    "rules": [
                        {
                            "required": false,
                            "message": "必填项"
                        }
                    ]
                }
            ],
            "key": "card_1600933364709"
        },
        {
            "type": "card",
            "label": "数字输入框",
            "list": [
                {
                    "type": "grid",
                    "label": "栅格布局",
                    "icon": "icon-zhage",
                    "columns": [
                        {
                            "span": 12,
                            "list": [
                                {
                                    "type": "number",
                                    "label": "步长为1",
                                    "icon": "icon-number",
                                    "options": {
                                        "width": "100%",
                                        "defaultValue": 0,
                                        "min": null,
                                        "max": null,
                                        "precision": null,
                                        "step": 1,
                                        "hidden": false,
                                        "disabled": false,
                                        "placeholder": "请输入"
                                    },
                                    "model": "number_1600933863411",
                                    "key": "number_1600933863411",
                                    "rules": [
                                        {
                                            "required": true,
                                            "message": "必填项"
                                        }
                                    ]
                                },
                                {
                                    "type": "number",
                                    "label": "数值精度2",
                                    "icon": "icon-number",
                                    "options": {
                                        "width": "100%",
                                        "defaultValue": 10,
                                        "min": 10,
                                        "max": 100,
                                        "precision": 2,
                                        "step": 1,
                                        "hidden": false,
                                        "disabled": false,
                                        "placeholder": "请输入"
                                    },
                                    "model": "number_1600933963053",
                                    "key": "number_1600933963053",
                                    "rules": [
                                        {
                                            "required": true,
                                            "message": "必填项"
                                        }
                                    ]
                                }
                            ]
                        },
                        {
                            "span": 12,
                            "list": [
                                {
                                    "type": "number",
                                    "label": "最小值10，最大值100",
                                    "icon": "icon-number",
                                    "options": {
                                        "width": "100%",
                                        "defaultValue": 1,
                                        "min": 10,
                                        "max": 100,
                                        "precision": null,
                                        "step": 1,
                                        "hidden": false,
                                        "disabled": false,
                                        "placeholder": "请输入"
                                    },
                                    "model": "number_1600933913048",
                                    "key": "number_1600933913048",
                                    "rules": [
                                        {
                                            "required": true,
                                            "message": "必填项"
                                        }
                                    ]
                                }
                            ]
                        }
                    ],
                    "options": {
                        "gutter": 24
                    },
                    "key": "grid_1600933845747"
                }
            ],
            "key": "card_1600933832631"
        },
        {
            "type": "card",
            "label": "下拉选择器",
            "list": [
                {
                    "type": "grid",
                    "label": "栅格布局",
                    "icon": "icon-zhage",
                    "columns": [
                        {
                            "span": 12,
                            "list": [
                                {
                                    "type": "select",
                                    "label": "静态数据+多选+搜索",
                                    "icon": "icon-xiala",
                                    "options": {
                                        "width": "100%",
                                        "multiple": true,
                                        "disabled": false,
                                        "clearable": true,
                                        "hidden": false,
                                        "placeholder": "请选择",
                                        "dynamicKey": "",
                                        "dynamic": false,
                                        "dynamicType": "2",
                                        "options": [
                                            {
                                                "value": "1",
                                                "label": "选项1"
                                            },
                                            {
                                                "value": "2",
                                                "label": "选项2"
                                            },
                                            {
                                                "value": "3",
                                                "label": "选项3"
                                            }
                                        ],
                                        "showSearch": true,
                                        "defaultValue": "3"
                                    },
                                    "model": "select_1600935606053",
                                    "key": "select_1600935606053",
                                    "rules": [
                                        {
                                            "required": true,
                                            "message": "必填项"
                                        }
                                    ]
                                },
                                {
                                    "type": "select",
                                    "label": "字典数据",
                                    "icon": "icon-xiala",
                                    "options": {
                                        "width": "100%",
                                        "multiple": false,
                                        "disabled": false,
                                        "clearable": true,
                                        "hidden": false,
                                        "placeholder": "请选择",
                                        "dynamicKey": "0000",
                                        "dynamic": true,
                                        "dynamicType": "2",
                                        "options": [],
                                        "showSearch": true
                                    },
                                    "model": "select_1600935622377",
                                    "key": "select_1600935622377",
                                    "rules": [
                                        {
                                            "required": true,
                                            "message": "必填项"
                                        }
                                    ]
                                }
                            ]
                        },
                        {
                            "span": 12,
                            "list": [
                                {
                                    "type": "select",
                                    "label": "枚举数据",
                                    "icon": "icon-xiala",
                                    "options": {
                                        "width": "100%",
                                        "multiple": false,
                                        "disabled": false,
                                        "clearable": true,
                                        "hidden": false,
                                        "placeholder": "请选择",
                                        "dynamicKey": "userType",
                                        "dynamic": true,
                                        "dynamicType": "1",
                                        "options": [],
                                        "showSearch": true,
                                        "defaultValue": "4"
                                    },
                                    "model": "select_1600935612850",
                                    "key": "select_1600935612850",
                                    "rules": [
                                        {
                                            "required": true,
                                            "message": "必填项"
                                        }
                                    ]
                                }
                            ]
                        }
                    ],
                    "options": {
                        "gutter": 24
                    },
                    "key": "grid_1600935602365"
                },
                {
                    "type": "grid",
                    "label": "栅格布局",
                    "icon": "icon-zhage",
                    "columns": [
                        {
                            "span": 12,
                            "list": []
                        },
                        {
                            "span": 12,
                            "list": []
                        }
                    ],
                    "options": {
                        "gutter": 24
                    },
                    "key": "grid_1600937075369"
                }
            ],
            "key": "card_1600935594555"
        },
        {
            "type": "card",
            "label": "多选框",
            "list": [
                {
                    "type": "grid",
                    "label": "栅格布局",
                    "icon": "icon-zhage",
                    "columns": [
                        {
                            "span": 12,
                            "list": [
                                {
                                    "type": "checkbox",
                                    "label": "静态数据",
                                    "icon": "icon-duoxuan1",
                                    "options": {
                                        "disabled": false,
                                        "hidden": false,
                                        "defaultValue": [],
                                        "dynamicKey": "",
                                        "dynamic": false,
                                        "dynamicType": "2",
                                        "options": [
                                            {
                                                "value": "1",
                                                "label": "多选选项1"
                                            },
                                            {
                                                "value": "2",
                                                "label": "多选选项2"
                                            },
                                            {
                                                "value": "3",
                                                "label": "多选选项3"
                                            }
                                        ]
                                    },
                                    "model": "checkbox_1600935946565",
                                    "key": "checkbox_1600935946565",
                                    "rules": [
                                        {
                                            "required": true,
                                            "message": "必填项"
                                        }
                                    ]
                                },
                                {
                                    "type": "checkbox",
                                    "label": "字典数据",
                                    "icon": "icon-duoxuan1",
                                    "options": {
                                        "disabled": false,
                                        "hidden": false,
                                        "defaultValue": [],
                                        "dynamicKey": "0000",
                                        "dynamic": true,
                                        "dynamicType": "2",
                                        "options": []
                                    },
                                    "model": "checkbox_1600936051587",
                                    "key": "checkbox_1600936051587",
                                    "rules": [
                                        {
                                            "required": false,
                                            "message": "必填项"
                                        }
                                    ]
                                }
                            ]
                        },
                        {
                            "span": 12,
                            "list": [
                                {
                                    "type": "checkbox",
                                    "label": "枚举数据",
                                    "icon": "icon-duoxuan1",
                                    "options": {
                                        "disabled": false,
                                        "hidden": false,
                                        "defaultValue": [],
                                        "dynamicKey": "yesOrNo",
                                        "dynamic": true,
                                        "dynamicType": "1",
                                        "options": []
                                    },
                                    "model": "checkbox_1600936076990",
                                    "key": "checkbox_1600936076990",
                                    "rules": [
                                        {
                                            "required": true,
                                            "message": "必填项"
                                        }
                                    ]
                                }
                            ]
                        }
                    ],
                    "options": {
                        "gutter": 24
                    },
                    "key": "grid_1600935602365"
                }
            ],
            "key": "card_160093559452255"
        },
        {
            "type": "card",
            "label": "单选框",
            "list": [
                {
                    "type": "grid",
                    "label": "栅格布局",
                    "icon": "icon-zhage",
                    "columns": [
                        {
                            "span": 12,
                            "list": [
                                {
                                    "type": "radio",
                                    "label": "静态数据",
                                    "icon": "icon-danxuan-cuxiantiao",
                                    "options": {
                                        "disabled": false,
                                        "hidden": false,
                                        "defaultValue": "",
                                        "dynamicKey": "",
                                        "dynamic": false,
                                        "dynamicType": "2",
                                        "options": [
                                            {
                                                "value": "1",
                                                "label": "单选选项1"
                                            },
                                            {
                                                "value": "2",
                                                "label": "单选选项2"
                                            }
                                        ]
                                    },
                                    "model": "radio_1600937099052",
                                    "key": "radio_1600937099052",
                                    "rules": [
                                        {
                                            "required": true,
                                            "message": "必填项"
                                        }
                                    ]
                                }
                            ]
                        },
                        {
                            "span": 12,
                            "list": [
                                {
                                    "type": "radio",
                                    "label": "字典数据",
                                    "icon": "icon-danxuan-cuxiantiao",
                                    "options": {
                                        "disabled": false,
                                        "hidden": false,
                                        "defaultValue": "",
                                        "dynamicKey": "0001",
                                        "dynamic": true,
                                        "dynamicType": "2",
                                        "options": []
                                    },
                                    "model": "radio_1600937104067",
                                    "key": "radio_1600937104067",
                                    "rules": [
                                        {
                                            "required": false,
                                            "message": "必填项"
                                        }
                                    ]
                                }
                            ]
                        }
                    ],
                    "options": {
                        "gutter": 24
                    },
                    "key": "grid_1600937075369"
                },
                {
                    "type": "radio",
                    "label": "枚举数据",
                    "icon": "icon-danxuan-cuxiantiao",
                    "options": {
                        "disabled": false,
                        "hidden": false,
                        "defaultValue": "",
                        "dynamicKey": "task",
                        "dynamic": true,
                        "dynamicType": "1",
                        "options": []
                    },
                    "model": "radio_1600937105529",
                    "key": "radio_1600937105529",
                    "rules": [
                        {
                            "required": true,
                            "message": "必填项"
                        }
                    ]
                }
            ],
            "key": "card_1600937067065"
        },
        {
            "type": "card",
            "label": "日期选择框",
            "list": [
                {
                    "type": "grid",
                    "label": "栅格布局",
                    "icon": "icon-zhage",
                    "columns": [
                        {
                            "span": 12,
                            "list": [
                                {
                                    "type": "date",
                                    "label": "时间格式YYYY-MM-DD",
                                    "icon": "icon-calendar",
                                    "options": {
                                        "width": "100%",
                                        "defaultValue": "",
                                        "rangeDefaultValue": [],
                                        "range": false,
                                        "showTime": false,
                                        "disabled": false,
                                        "hidden": false,
                                        "clearable": true,
                                        "placeholder": "请选择",
                                        "rangePlaceholder": [
                                            "开始时间",
                                            "结束时间"
                                        ],
                                        "format": "YYYY-MM-DD"
                                    },
                                    "model": "date_1600937564839",
                                    "key": "date_1600937564839",
                                    "rules": [
                                        {
                                            "required": true,
                                            "message": "必填项"
                                        }
                                    ]
                                },
                                {
                                    "type": "date",
                                    "label": "支持时间选择",
                                    "icon": "icon-calendar",
                                    "options": {
                                        "width": "100%",
                                        "defaultValue": "",
                                        "rangeDefaultValue": [],
                                        "range": false,
                                        "showTime": true,
                                        "disabled": false,
                                        "hidden": false,
                                        "clearable": true,
                                        "placeholder": "请选择",
                                        "rangePlaceholder": [
                                            "开始时间",
                                            "结束时间"
                                        ],
                                        "format": "YYYY-MM-DD HH:mm:ss"
                                    },
                                    "model": "date_1600937633198",
                                    "key": "date_1600937633198",
                                    "rules": [
                                        {
                                            "required": true,
                                            "message": "必填项"
                                        }
                                    ]
                                }
                            ]
                        },
                        {
                            "span": 12,
                            "list": [
                                {
                                    "type": "date",
                                    "label": "日期格式YYYY-MM-DD HH:mm",
                                    "icon": "icon-calendar",
                                    "options": {
                                        "width": "100%",
                                        "defaultValue": "",
                                        "rangeDefaultValue": [],
                                        "range": false,
                                        "showTime": false,
                                        "disabled": false,
                                        "hidden": false,
                                        "clearable": true,
                                        "placeholder": "请选择",
                                        "rangePlaceholder": [
                                            "开始时间",
                                            "结束时间"
                                        ],
                                        "format": "YYYY-MM-DD HH:mm"
                                    },
                                    "model": "date_1600937566122",
                                    "key": "date_1600937566122",
                                    "rules": [
                                        {
                                            "required": true,
                                            "message": "必填项"
                                        }
                                    ]
                                }
                            ]
                        }
                    ],
                    "options": {
                        "gutter": 24
                    },
                    "key": "grid_1600937562187"
                },
                {
                    "type": "grid",
                    "label": "栅格布局",
                    "icon": "icon-zhage",
                    "columns": [
                        {
                            "span": 24,
                            "list": [
                                {
                                    "type": "date",
                                    "label": "范围选择",
                                    "icon": "icon-calendar",
                                    "options": {
                                        "width": "100%",
                                        "defaultValue": "",
                                        "rangeDefaultValue": [
                                            ""
                                        ],
                                        "range": true,
                                        "showTime": false,
                                        "disabled": false,
                                        "hidden": false,
                                        "clearable": true,
                                        "placeholder": "请选择",
                                        "rangePlaceholder": [
                                            "开始时间",
                                            "结束时间"
                                        ],
                                        "format": "YYYY-MM-DD"
                                    },
                                    "model": "date_1600937730937",
                                    "key": "date_1600937730937",
                                    "rules": [
                                        {
                                            "required": true,
                                            "message": "必填项"
                                        }
                                    ]
                                }
                            ]
                        }
                    ],
                    "options": {
                        "gutter": 0
                    },
                    "key": "grid_1600937712162"
                }
            ],
            "key": "card_1600937539651"
        },
        {
            "type": "card",
            "label": "评分",
            "list": [
                {
                    "type": "grid",
                    "label": "栅格布局",
                    "icon": "icon-zhage",
                    "columns": [
                        {
                            "span": 12,
                            "list": [
                                {
                                    "type": "rate",
                                    "label": "评分",
                                    "icon": "icon-pingfen_moren",
                                    "options": {
                                        "defaultValue": 0,
                                        "max": 5,
                                        "disabled": false,
                                        "hidden": false,
                                        "allowHalf": false
                                    },
                                    "model": "rate_1600938145229",
                                    "key": "rate_1600938145229",
                                    "rules": [
                                        {
                                            "required": true,
                                            "message": "必填项"
                                        }
                                    ]
                                }
                            ]
                        },
                        {
                            "span": 12,
                            "list": []
                        }
                    ],
                    "options": {
                        "gutter": 24
                    },
                    "key": "grid_1600938184840"
                }
            ],
            "key": "card_1600938136086"
        },
        {
            "type": "card",
            "label": "滑动输入条",
            "icon": "icon-qiapian",
            "list": [
                {
                    "type": "slider",
                    "label": "显示输入框",
                    "icon": "icon-menu",
                    "options": {
                        "width": "100%",
                        "defaultValue": 1,
                        "disabled": false,
                        "hidden": false,
                        "min": 0,
                        "max": 100,
                        "step": 1,
                        "showInput": true
                    },
                    "model": "slider_1600938147859",
                    "key": "slider_1600938147859",
                    "rules": [
                        {
                            "required": true,
                            "message": "必填项"
                        }
                    ]
                },
                {
                    "type": "slider",
                    "label": "默认值300，步长20，200-500",
                    "icon": "icon-menu",
                    "options": {
                        "width": "100%",
                        "defaultValue": 300,
                        "disabled": false,
                        "hidden": false,
                        "min": 200,
                        "max": 500,
                        "step": 20,
                        "showInput": false
                    },
                    "model": "slider_1600938371178",
                    "key": "slider_1600938371178",
                    "rules": [
                        {
                            "required": true,
                            "message": "必填项"
                        }
                    ]
                }
            ],
            "key": "card_1600938319157"
        },
        {
            "type": "card",
            "label": "开关",
            "list": [
                {
                    "type": "switch",
                    "label": "开关",
                    "icon": "icon-kaiguan3",
                    "options": {
                        "defaultValue": false,
                        "hidden": false,
                        "disabled": false
                    },
                    "model": "switch_1600938159033",
                    "key": "switch_1600938159033",
                    "rules": [
                        {
                            "required": true,
                            "message": "必填项"
                        }
                    ]
                }
            ],
            "key": "card_1600938281635"
        },
        {
            "type": "card",
            "label": "文件上传大小",
            "list": [
                {
                    "type": "upload",
                    "label": "限制最大上传大小：1k",
                    "icon": "icon-upload",
                    "options": {
                        "defaultValue": "[]",
                        "multiple": false,
                        "disabled": false,
                        "hidden": false,
                        "width": "100%",
                        "text": "上传",
                        "maxFileSize": 1024,
                        "maxFileNum": null,
                        "includesFileSuffix": [],
                        "listType": "text",
                        "allowUpload": true,
                        "allowRemove": true,
                        "showUploadList": true,
                        "isHeaders": false,
                        "customFileUploadApi": null
                    },
                    "model": "upload_1600938519544",
                    "key": "upload_1600938519544",
                    "rules": [
                        {
                            "required": true,
                            "message": "必填项"
                        }
                    ]
                },
                {
                    "type": "upload",
                    "label": "限制最大上传数量：1",
                    "icon": "icon-upload",
                    "options": {
                        "defaultValue": "[]",
                        "multiple": false,
                        "disabled": false,
                        "hidden": false,
                        "width": "100%",
                        "text": "上传",
                        "maxFileSize": null,
                        "maxFileNum": 1,
                        "includesFileSuffix": [],
                        "listType": "text",
                        "allowUpload": true,
                        "allowRemove": true,
                        "showUploadList": true,
                        "isHeaders": false,
                        "customFileUploadApi": null
                    },
                    "model": "upload_1600938520825",
                    "key": "upload_1600938520825",
                    "rules": [
                        {
                            "required": true,
                            "message": "必填项"
                        }
                    ]
                },
                {
                    "type": "upload",
                    "label": "限制文件后缀：png",
                    "icon": "icon-upload",
                    "options": {
                        "defaultValue": "[]",
                        "multiple": false,
                        "disabled": false,
                        "hidden": false,
                        "width": "100%",
                        "text": "上传",
                        "maxFileSize": null,
                        "maxFileNum": null,
                        "includesFileSuffix": [
                            "png"
                        ],
                        "listType": "text",
                        "allowUpload": true,
                        "allowRemove": true,
                        "showUploadList": true,
                        "isHeaders": false,
                        "customFileUploadApi": null
                    },
                    "model": "upload_1600938522044",
                    "key": "upload_1600938522044",
                    "rules": [
                        {
                            "required": true,
                            "message": "必填项"
                        }
                    ]
                },
                {
                    "type": "upload",
                    "label": "上传文件列表",
                    "icon": "icon-upload",
                    "options": {
                        "defaultValue": "[{\\"name\\":\\"图片1\\",\\"status\\":\\"done\\",\\"uid\\":\\"sdasdsad\\",\\"url\\":\\"https://ss0.bdstatic.com/70cFuHSh_Q1YnxGkpoWK1HF6hhy/it/u=1479437882,1763879786&fm=26&gp=0.jpg\\",\\"path\\":\\"https://ss0.bdstatic.com/70cFuHSh_Q1YnxGkpoWK1HF6hhy/it/u=1479437882,1763879786&fm=26&gp=0.jpg\\"},{\\"name\\":\\"图片2\\",\\"status\\":\\"done\\",\\"uid\\":\\"事实上搜索\\",\\"url\\":\\"https://timgsa.baidu.com/timg?image&quality=80&size=b9999_10000&sec=1600949390252&di=e89e631f01b710d124bf18b984e4541e&imgtype=0&src=http%3A%2F%2Fpic.fxxz.com%2Fup%2F2018-6%2F201862617100764860.jpg\\",\\"path\\":\\"https://timgsa.baidu.com/timg?image&quality=80&size=b9999_10000&sec=1600949390252&di=e89e631f01b710d124bf18b984e4541e&imgtype=0&src=http%3A%2F%2Fpic.fxxz.com%2Fup%2F2018-6%2F201862617100764860.jpg\\"}]",
                        "multiple": false,
                        "disabled": false,
                        "hidden": false,
                        "width": "200px",
                        "text": "上传",
                        "maxFileSize": null,
                        "maxFileNum": null,
                        "includesFileSuffix": [],
                        "listType": "text",
                        "allowUpload": true,
                        "allowRemove": true,
                        "showUploadList": true,
                        "isHeaders": false,
                        "customFileUploadApi": null
                    },
                    "model": "upload_1600940053116",
                    "key": "upload_1600940053116",
                    "rules": [
                        {
                            "required": true,
                            "message": "必填项"
                        }
                    ]
                },
                {
                    "type": "upload",
                    "label": "图片上传+默认值",
                    "icon": "icon-upload",
                    "options": {
                        "defaultValue": "[{\\"name\\":\\"default\\",\\"status\\":\\"done\\",\\"uid\\":\\"sdasdsad\\",\\"url\\":\\"https://ss3.bdstatic.com/70cFv8Sh_Q1YnxGkpoWK1HF6hhy/it/u=2616162458,988088275&fm=26&gp=0.jpg\\",\\"path\\":\\"https://ss3.bdstatic.com/70cFv8Sh_Q1YnxGkpoWK1HF6hhy/it/u=2616162458,988088275&fm=26&gp=0.jpg\\"}]",
                        "multiple": false,
                        "disabled": false,
                        "hidden": false,
                        "width": "100%",
                        "text": "上传",
                        "maxFileSize": null,
                        "maxFileNum": null,
                        "includesFileSuffix": [],
                        "listType": "picture-card",
                        "allowUpload": true,
                        "allowRemove": true,
                        "showUploadList": true,
                        "isHeaders": false,
                        "customFileUploadApi": null
                    },
                    "model": "upload_1600938523511",
                    "key": "upload_1600938523511",
                    "rules": [
                        {
                            "required": true,
                            "message": "必填项"
                        }
                    ]
                },
                {
                    "type": "upload",
                    "label": "不允许上传+不允许删除",
                    "icon": "icon-upload",
                    "options": {
                        "defaultValue": "[{\\"name\\":\\"default\\",\\"status\\":\\"done\\",\\"uid\\":\\"sdasdsad\\",\\"url\\":\\"https://ss3.bdstatic.com/70cFv8Sh_Q1YnxGkpoWK1HF6hhy/it/u=2616162458,988088275&fm=26&gp=0.jpg\\",\\"path\\":\\"https://ss3.bdstatic.com/70cFv8Sh_Q1YnxGkpoWK1HF6hhy/it/u=2616162458,988088275&fm=26&gp=0.jpg\\"}]",
                        "multiple": false,
                        "disabled": false,
                        "hidden": false,
                        "width": "100%",
                        "text": "上传",
                        "maxFileSize": null,
                        "maxFileNum": null,
                        "includesFileSuffix": [],
                        "listType": "picture-card",
                        "allowUpload": false,
                        "allowRemove": false,
                        "showUploadList": true,
                        "isHeaders": false,
                        "customFileUploadApi": null
                    },
                    "model": "upload_1600939170965",
                    "key": "upload_1600939170965",
                    "rules": [
                        {
                            "required": true,
                            "message": "必填项"
                        }
                    ]
                },
                {
                    "type": "upload",
                    "label": "图片上传+默认值+限制图片上传数量",
                    "icon": "icon-upload",
                    "options": {
                        "defaultValue": "[{\\"name\\":\\"default\\",\\"status\\":\\"done\\",\\"uid\\":\\"sdasdsad\\",\\"url\\":\\"https://timgsa.baidu.com/timg?image&quality=80&size=b9999_10000&sec=1600949210883&di=8fc2bb1fc6e96a75aa97182c54fc7be2&imgtype=0&src=http%3A%2F%2Fimg.jpjww.com%2Fimg%2F36f66632597ee05e.jpg\\",\\"path\\":\\"https://timgsa.baidu.com/timg?image&quality=80&size=b9999_10000&sec=1600949210883&di=8fc2bb1fc6e96a75aa97182c54fc7be2&imgtype=0&src=http%3A%2F%2Fimg.jpjww.com%2Fimg%2F36f66632597ee05e.jpg\\"}]",
                        "multiple": false,
                        "disabled": false,
                        "hidden": false,
                        "width": "100%",
                        "text": "上传",
                        "maxFileSize": null,
                        "maxFileNum": 1,
                        "includesFileSuffix": [],
                        "listType": "picture-card",
                        "allowUpload": true,
                        "allowRemove": true,
                        "showUploadList": true,
                        "isHeaders": false,
                        "customFileUploadApi": null
                    },
                    "model": "upload_1600939068812",
                    "key": "upload_1600939068812",
                    "rules": [
                        {
                            "required": true,
                            "message": "必填项"
                        }
                    ]
                },
                {
                    "type": "upload",
                    "label": "图片上传列表",
                    "icon": "icon-upload",
                    "options": {
                        "defaultValue": "[{\\"name\\":\\"图片1\\",\\"status\\":\\"done\\",\\"uid\\":\\"sdasdsad\\",\\"url\\":\\"https://ss0.bdstatic.com/70cFuHSh_Q1YnxGkpoWK1HF6hhy/it/u=1479437882,1763879786&fm=26&gp=0.jpg\\",\\"path\\":\\"https://ss0.bdstatic.com/70cFuHSh_Q1YnxGkpoWK1HF6hhy/it/u=1479437882,1763879786&fm=26&gp=0.jpg\\"},{\\"name\\":\\"图片2\\",\\"status\\":\\"done\\",\\"uid\\":\\"事实上搜索\\",\\"url\\":\\"https://timgsa.baidu.com/timg?image&quality=80&size=b9999_10000&sec=1600949390252&di=e89e631f01b710d124bf18b984e4541e&imgtype=0&src=http%3A%2F%2Fpic.fxxz.com%2Fup%2F2018-6%2F201862617100764860.jpg\\",\\"path\\":\\"https://timgsa.baidu.com/timg?image&quality=80&size=b9999_10000&sec=1600949390252&di=e89e631f01b710d124bf18b984e4541e&imgtype=0&src=http%3A%2F%2Fpic.fxxz.com%2Fup%2F2018-6%2F201862617100764860.jpg\\"}]",
                        "multiple": false,
                        "disabled": false,
                        "hidden": false,
                        "width": "100%",
                        "text": "上传",
                        "maxFileSize": null,
                        "maxFileNum": null,
                        "includesFileSuffix": [],
                        "listType": "picture",
                        "allowUpload": true,
                        "allowRemove": true,
                        "showUploadList": true,
                        "isHeaders": false,
                        "customFileUploadApi": null
                    },
                    "model": "upload_1600939286730",
                    "key": "upload_1600939286730",
                    "rules": [
                        {
                            "required": true,
                            "message": "必填项"
                        }
                    ]
                }
            ],
            "key": "card_1600938482837"
        },
        {
            "type": "card",
            "label": "树选择器",
            "list": [
                {
                    "type": "grid",
                    "label": "栅格布局",
                    "icon": "icon-zhage",
                    "columns": [
                        {
                            "span": 12,
                            "list": [
                                {
                                    "type": "treeSelect",
                                    "label": "静态数据",
                                    "icon": "icon-tree",
                                    "options": {
                                        "disabled": false,
                                        "multiple": false,
                                        "hidden": false,
                                        "clearable": true,
                                        "showSearch": true,
                                        "treeCheckable": false,
                                        "placeholder": "请选择",
                                        "dynamicKey": "",
                                        "dynamic": false,
                                        "options": [
                                            {
                                                "value": "1",
                                                "label": "选项1",
                                                "children": [
                                                    {
                                                        "value": "11",
                                                        "label": "选项11"
                                                    }
                                                ]
                                            },
                                            {
                                                "value": "2",
                                                "label": "选项2",
                                                "children": [
                                                    {
                                                        "value": "22",
                                                        "label": "选项22"
                                                    }
                                                ]
                                            }
                                        ]
                                    },
                                    "model": "treeSelect_1600940271945",
                                    "key": "treeSelect_1600940271945",
                                    "rules": [
                                        {
                                            "required": true,
                                            "message": "必填项"
                                        }
                                    ]
                                },
                                {
                                    "type": "treeSelect",
                                    "label": "可勾选",
                                    "icon": "icon-tree",
                                    "options": {
                                        "disabled": false,
                                        "multiple": true,
                                        "hidden": false,
                                        "clearable": true,
                                        "showSearch": true,
                                        "treeCheckable": true,
                                        "placeholder": "请选择",
                                        "dynamicKey": "",
                                        "dynamic": false,
                                        "options": [
                                            {
                                                "value": "1",
                                                "label": "选项1",
                                                "children": [
                                                    {
                                                        "value": "11",
                                                        "label": "选项11"
                                                    }
                                                ]
                                            },
                                            {
                                                "value": "2",
                                                "label": "选项2",
                                                "children": [
                                                    {
                                                        "value": "22",
                                                        "label": "选项22"
                                                    }
                                                ]
                                            }
                                        ]
                                    },
                                    "model": "treeSelect_1600940325056",
                                    "key": "treeSelect_1600940325056",
                                    "rules": [
                                        {
                                            "required": true,
                                            "message": "必填项"
                                        }
                                    ]
                                }
                            ]
                        },
                        {
                            "span": 12,
                            "list": [
                                {
                                    "type": "treeSelect",
                                    "label": "多选",
                                    "icon": "icon-tree",
                                    "options": {
                                        "disabled": false,
                                        "multiple": true,
                                        "hidden": false,
                                        "clearable": true,
                                        "showSearch": true,
                                        "treeCheckable": false,
                                        "placeholder": "请选择",
                                        "dynamicKey": "",
                                        "dynamic": false,
                                        "options": [
                                            {
                                                "value": "1",
                                                "label": "选项1",
                                                "children": [
                                                    {
                                                        "value": "11",
                                                        "label": "选项11"
                                                    }
                                                ]
                                            },
                                            {
                                                "value": "2",
                                                "label": "选项2",
                                                "children": [
                                                    {
                                                        "value": "22",
                                                        "label": "选项22"
                                                    }
                                                ]
                                            }
                                        ]
                                    },
                                    "model": "treeSelect_1600940297055",
                                    "key": "treeSelect_1600940297055",
                                    "rules": [
                                        {
                                            "required": true,
                                            "message": "必填项"
                                        }
                                    ]
                                },
                                {
                                    "type": "treeSelect",
                                    "label": "动态数据",
                                    "icon": "icon-tree",
                                    "options": {
                                        "disabled": false,
                                        "multiple": false,
                                        "hidden": false,
                                        "clearable": true,
                                        "showSearch": true,
                                        "treeCheckable": false,
                                        "placeholder": "请选择",
                                        "dynamicKey": "treeSelectData",
                                        "dynamic": true,
                                        "options": []
                                    },
                                    "model": "treeSelect_1600940243414",
                                    "key": "treeSelect_1600940243414",
                                    "rules": [
                                        {
                                            "required": true,
                                            "message": "必填项"
                                        }
                                    ]
                                }
                            ]
                        }
                    ],
                    "options": {
                        "gutter": 24
                    },
                    "key": "grid_1600940261065"
                }
            ],
            "key": "card_1600940227561"
        },
        {
            "type": "card",
            "label": "级联选择器",
            "list": [
                {
                    "type": "alert",
                    "label": "",
                    "icon": "icon-zu",
                    "options": {
                        "type": "info",
                        "description": "静态数据不好设置选项，建议使用动态数据，一般也是接口",
                        "showIcon": false,
                        "banner": false,
                        "hidden": false,
                        "closable": false
                    },
                    "key": "alert_1600940944795"
                },
                {
                    "type": "grid",
                    "label": "栅格布局",
                    "icon": "icon-zhage",
                    "columns": [
                        {
                            "span": 12,
                            "list": [
                                {
                                    "type": "cascader",
                                    "label": "静态数据",
                                    "icon": "icon-guanlian",
                                    "options": {
                                        "disabled": false,
                                        "hidden": false,
                                        "showSearch": true,
                                        "placeholder": "请选择",
                                        "clearable": true,
                                        "dynamicKey": "",
                                        "dynamic": false,
                                        "options": [
                                            {
                                                "value": "1",
                                                "label": "选项1"
                                            },
                                            {
                                                "value": "2",
                                                "label": "选项2"
                                            }
                                        ]
                                    },
                                    "model": "cascader_1600940776546",
                                    "key": "cascader_1600940776546",
                                    "rules": [
                                        {
                                            "required": true,
                                            "message": "必填项"
                                        }
                                    ]
                                }
                            ]
                        },
                        {
                            "span": 12,
                            "list": [
                                {
                                    "type": "cascader",
                                    "label": "动态数据",
                                    "icon": "icon-guanlian",
                                    "options": {
                                        "disabled": false,
                                        "hidden": false,
                                        "showSearch": true,
                                        "placeholder": "请选择",
                                        "clearable": true,
                                        "dynamicKey": "cascaderData",
                                        "dynamic": true,
                                        "options": [
                                            {
                                                "value": "1",
                                                "label": "选项1",
                                                "children": [
                                                    {
                                                        "value": "11",
                                                        "label": "选项11"
                                                    }
                                                ]
                                            },
                                            {
                                                "value": "2",
                                                "label": "选项2",
                                                "children": [
                                                    {
                                                        "value": "22",
                                                        "label": "选项22"
                                                    }
                                                ]
                                            }
                                        ]
                                    },
                                    "model": "cascader_1600940806985",
                                    "key": "cascader_1600940806985",
                                    "rules": [
                                        {
                                            "required": true,
                                            "message": "必填项"
                                        }
                                    ]
                                }
                            ]
                        }
                    ],
                    "options": {
                        "gutter": 24
                    },
                    "key": "grid_1600940850317"
                }
            ],
            "key": "card_1600940768494"
        },
        {
            "type": "card",
            "label": "富文本编辑器",
            "list": [
                {
                    "type": "editor",
                    "label": "富文本",
                    "icon": "icon-LC_icon_edit_line_1",
                    "list": [],
                    "options": {
                        "placeholder": "请输入",
                        "defaultValue": "",
                        "hidden": false,
                        "disabled": false,
                        "showLabel": false,
                        "width": "100%"
                    },
                    "model": "editor_1600942640204",
                    "key": "editor_1600942640204",
                    "rules": [
                        {
                            "required": true,
                            "message": "必填项"
                        }
                    ]
                }
            ],
            "key": "card_1600942632477"
        },
        {
            "type": "card",
            "label": "警告提示",
            "list": [
                {
                    "type": "alert",
                    "label": "警告提示",
                    "icon": "icon-zu",
                    "options": {
                        "type": "success",
                        "description": "",
                        "showIcon": false,
                        "banner": false,
                        "hidden": false,
                        "closable": false
                    },
                    "key": "alert_1600942924775"
                },
                {
                    "type": "alert",
                    "label": "警告提示",
                    "icon": "icon-zu",
                    "options": {
                        "type": "info",
                        "description": "显示图标",
                        "showIcon": true,
                        "banner": false,
                        "hidden": false,
                        "closable": false
                    },
                    "key": "alert_1600942926743"
                },
                {
                    "type": "alert",
                    "label": "警告提示",
                    "icon": "icon-zu",
                    "options": {
                        "type": "warning",
                        "description": "无边框",
                        "showIcon": false,
                        "banner": true,
                        "hidden": false,
                        "closable": false
                    },
                    "key": "alert_1600942923330"
                },
                {
                    "type": "alert",
                    "label": "警告提示",
                    "icon": "icon-zu",
                    "options": {
                        "type": "error",
                        "description": "可关闭",
                        "showIcon": false,
                        "banner": false,
                        "hidden": false,
                        "closable": true
                    },
                    "key": "alert_1600942933143"
                }
            ],
            "key": "card_1600942914623"
        },
        {
            "type": "card",
            "label": "Html",
            "list": [
                {
                    "type": "html",
                    "label": "HTML",
                    "icon": "icon-ai-code",
                    "options": {
                        "hidden": false,
                        "defaultValue": "<blockquote>\\n<h2 id=\\"_1\\">预渲染</h2>\\n</blockquote>\\n<h3 id=\\"_2\\">预渲染原理</h3>\\n<p>在webpack打包结束并生成文件后（after-emit hook），启动一个server模拟网站的运行，用puppeteer（google官方的headless chrome浏览器）访问指定的页面route，得到相应的html结构，并将结果输出到指定目录，过程类似于爬虫。</p>\\n<p>所以CDN配置预渲染失败原因很简单：在启用puppeteer爬虫时，你的资源在CDN上根本就没有（其他诸如图片资源还好说，但是js资源都没有，咋渲染啊）。</p>\\n<h3 id=\\"_3\\">预渲染暂时发现的缺点</h3>\\n<ol>\\n<li><strong>无法实时生成内容</strong>，<code>prerender-spa-plugin</code>+<code>vue-meta-info</code>可以自定义meta与title，但是如果是异步数据，生成的又是静态html，无法实时得到meta与title，比如因为异步获取的文章内容是无法被爬虫获取到的</li>\\n<li><strong>路由刷新会多一个<code>/</code></strong>，例如<code>/about</code>变成<code>/about/</code>，<code>/detail?p1=111</code>变成<code>/detail/?p1=111</code>，但是不影响路由参数获取</li>\\n</ol>"
                    },
                    "key": "html_1600944058661"
                }
            ],
            "key": "card_1600944046250"
        },
        {
            "type": "card",
            "label": "按钮",
            "list": [
                {
                    "type": "alert",
                    "label": "警告提示",
                    "icon": "icon-zu",
                    "options": {
                        "type": "info",
                        "description": "按钮布局无法自由，受限与栅格",
                        "showIcon": true,
                        "banner": false,
                        "hidden": false,
                        "closable": false
                    },
                    "key": "alert_1600944430144"
                },
                {
                    "type": "grid",
                    "label": "栅格布局",
                    "columns": [
                        {
                            "span": 3,
                            "list": [
                                {
                                    "type": "button",
                                    "label": "btn1",
                                    "icon": "icon-button-remove",
                                    "options": {
                                        "type": "primary",
                                        "handle": "dynamic",
                                        "dynamicFun": "btn1",
                                        "hidden": false,
                                        "disabled": false
                                    },
                                    "key": "button_1600944264981"
                                }
                            ]
                        },
                        {
                            "span": 3,
                            "list": [
                                {
                                    "type": "button",
                                    "label": "btn2",
                                    "icon": "icon-button-remove",
                                    "options": {
                                        "type": "default",
                                        "handle": "dynamic",
                                        "dynamicFun": "btn2",
                                        "hidden": false,
                                        "disabled": false
                                    },
                                    "key": "button_1600944266549"
                                }
                            ]
                        },
                        {
                            "span": 3,
                            "list": [
                                {
                                    "type": "button",
                                    "label": "btn3",
                                    "icon": "icon-button-remove",
                                    "options": {
                                        "type": "danger",
                                        "handle": "dynamic",
                                        "dynamicFun": "btn3",
                                        "hidden": false,
                                        "disabled": false
                                    },
                                    "key": "button_1600944297979"
                                }
                            ]
                        },
                        {
                            "span": 3,
                            "list": [
                                {
                                    "type": "button",
                                    "label": "btn4",
                                    "icon": "icon-button-remove",
                                    "options": {
                                        "type": "dashed",
                                        "handle": "dynamic",
                                        "dynamicFun": "btn4",
                                        "hidden": false,
                                        "disabled": false
                                    },
                                    "key": "button_1600944305290"
                                }
                            ]
                        }
                    ],
                    "options": {
                        "gutter": 0
                    },
                    "key": "grid_1600944503257"
                }
            ],
            "key": "card_1600944253966"
        }
    ],
    "config": {
        "layout": "vertical",
        "labelCol": {
            "span": 10
        },
        "wrapperCol": {
            "span": 14
        },
        "hideRequiredMark": false,
        "customStyle": "",
        "exportFileName": "Design1600931515237",
        "apiPath": "@/api/iam/user",
        "apiName": "listUserPage"
    }
}`