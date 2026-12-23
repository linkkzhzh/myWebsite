/**
 * 费用分摊页面 - 配置文件
 *
 * 口令以 SHA-256 哈希保存，文件里看不到明文。
 * 更换口令：把新口令的 SHA-256 值替换下面 passwordHash 即可。
 *
 * 生成哈希（任选其一）：
 *   - Node:  node -e "console.log(require('crypto').createHash('sha256').update('你的口令').digest('hex'))"
 *   - 网页： 打开 https://www.sha256online.com/ 之类的工具生成 64 位十六进制
 */
window.APP_CONFIG = {
  passwordHash: '54bb6a0d2ea7d49744e886aa20859d70b6fc4ee0b9f144353ecb4b39195767f3'
};
