module.exports = {
  presets: [
    '@vue/app',
    [
      '@babel/preset-env',
      {
        'useBuiltIns': 'entry'
      }
    ]
  ],
  plugins: [
    // 添加ES2020+语法支持
    '@babel/plugin-proposal-optional-chaining',
    '@babel/plugin-proposal-nullish-coalescing-operator',
    "transform-class-properties"
  ],
  // 明确指定需要转换的语法
  assumptions: {
    setPublicClassFields: true
  }
}
