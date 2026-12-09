/**
 * 费用分摊页面 - 配置文件
 *
 * 口令以 SHA-256 哈希保存，文件里看不到明文。
 * 当前口令为 18 位复杂口令（大小写字母 + 数字 + 符号），穷举不可行。
 * 更换口令：把新口令的 SHA-256 值替换下面 passwordHash 即可。
 *
 * 生成哈希（任选其一）：
 *   - Node:  node -e "console.log(require('crypto').createHash('sha256').update('你的口令').digest('hex'))"
 *   - 网页： 打开 https://www.sha256online.com/ 之类的工具生成 64 位十六进制
 */
window.APP_CONFIG = {
  passwordHash: '5e5f488d3b48ec67e332fab408345eed76cbfed26a379c0587f0f2c7081d1253'
};
