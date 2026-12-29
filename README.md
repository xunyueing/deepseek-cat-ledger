# Deepseek小猫记账本 · Deepseek Cat Ledger

> 养一只住在 DSH 窗口里的梨形奶猫：它会扭动，也会自动记录你今天的 DeepSeek 花费。

已上架 [dshopen.org](https://dshopen.org/plugins/dsh-deepseek-cat-ledger/) · MIT 开源 · DSH `0.4.0-rc.1` / Windows Desktop 实测

![Deepseek小猫记账本实机预览：梨形奶猫和 DeepSeek 自动账单](https://raw.githubusercontent.com/xunyueing/deepseek-cat-ledger/main/docs/images/hero.png)

<p align="center">
  <img src="https://raw.githubusercontent.com/xunyueing/deepseek-cat-ledger/main/docs/images/demo.gif" alt="梨形奶猫在 DSH 窗口里扭动，脚下的今日已花标签实时更新" width="360">
</p>

**自动记账**（按 DeepSeek 账户余额下降估算） · **月预算与超支提醒** · **真会扭的梨形奶猫** · **数据只存本机**

上面的动图和面板截图都来自插件在 DSH 桌面窗口中运行时的真实录屏，没有使用静态 mock 页面。奶猫照着提供的参考图重绘：圆滚滚的黄色梨形身体、淡黄绿眼圈、黑色圆眼、小小的微笑、尖耳朵和两只小爪。它默认停靠窗口右上角，大小和小鲸鱼插件接近，拖一拖就能换位置。

## 安装

- **从插件商店**：上架后，在 DSH 的「插件 → 发现」中找到 **Deepseek小猫记账本**（包名 `dsh-deepseek-cat-ledger`）并安装。
- **本地安装**：打开 DSH 的「插件 → 添加插件」，选择本目录或发布包 `dsh-deepseek-cat-ledger-1.0.1.tgz`。
- 安装后请确认 `@deepseek-ai/dsh-api-remotes` 与 `@deepseek-ai/dsh-deepseek-account` 处于启用状态（当前 DSH 桌面默认配置已经启用）。

## 自动记录 DeepSeek 花费

1. 在 DSH 里登录 DeepSeek 账号。插件通过 DSH 已有的官方账户接口 `ctx.remote.account.getBalance` 读取钱包余额，不接触密码、登录令牌或支付凭据。
2. 插件首次读到余额时只建立基线；之后每 60 秒、窗口重新获得焦点或回到页面时同步一次，也可以点面板里的「刷新」。
3. **余额减少多少，就记作花费多少**。变化会立刻累计到「今日已花」、月合计和进度条里，奶猫也会马上扭起来提醒。钱包的普通余额和赠送余额都计入可花费总额。
4. 充值、赠送额度增加或切换到其他 DeepSeek 账号时只会更新基线，不会把增加额算成负数花费，也不会把上一个账号的差额算给新账号。
5. 金额以百万分之一元（微元）精度解析，支持 `0E-16`、多位小数和科学计数法；界面显示到分，不足一分钱时显示更多小数位。

**这是按余额变化做的估算**：在两次同步之间充值再消费、赠送额度到期，或者你在 DSH 以外使用同一个 DeepSeek 账号，都会影响估算。非 DSH 的 DeepSeek 消费会被计入，充值或赠送增加不计为花费；插件不会读取官方账单明细。

如果未登录或余额暂时不可用，面板会明确显示原因，奶猫不会把未知金额伪装成 `¥0.00`，也不会清空已经记录的历史。

## 其他功能

- 点奶猫或「今日已花」标签打开钱袋面板；拖动奶猫可换位置。
- 支持手动记其他日常花费（默认折叠在「顺手记一笔其他花费（可选）」里），以及删除手动记录。
- 可设置月预算，预算按「DeepSeek 自动花费 + 手动花费」的月合计计算。用到 80% 时进度条变黄，超支时变红并立即在气泡里提醒；留空或填 0 再保存即可清除预算。
- 奶猫会一直轻轻扭动，并每隔约 25 秒更起劲地扭一下，报出 DeepSeek 今日花费；若系统开启「减少动态效果」，扭动和自动提醒都会停下。
- 打开面板时焦点进入面板，按 `Esc` 关闭后焦点回到奶猫或花费标签；按钮、金额错误、同步状态和进度条都有可访问名称。

## 数据与边界

- 余额、按日汇总的自动花费、手动账本、预算和奶猫位置保存在浏览器 `localStorage`，只存在当前设备，不会上传或写入 DSH 会话。
- 插件只保存经过筛选的账户 ID 作为切换账号的标记，以及钱包余额总额和按日花费汇总；不保存姓名、手机号、头像或余额响应原文。
- 自动记录依赖本机已登录的 DeepSeek 账户和 DSH 的官方余额接口；账户退出登录或断网时会暂停，恢复后继续。
- 清除此应用的站点数据会清空本地余额基线和账本。
- 关闭插件后，奶猫、面板、同步和定时提醒都会消失；重新启用后从本地保存的基线继续。

## 兼容性

面向当前已安装的 DeepSeek Harness Web 界面，使用公开的 `shell.overlay` 插槽、主题变量，以及 `@deepseek-ai/dsh-api-remotes` 暴露的官方 `account.getBalance` / `account.getProfile` 接口，不读取或修改其他插件的界面。需要 `@deepseek-ai/dsh-deepseek-account` 和 `@deepseek-ai/dsh-api-remotes` 处于启用状态（当前 DSH 桌面配置默认启用）。当前版本的 `engines.dsh` 声明为 `^0.4.0-rc.1`，并已使用 `remote:account` 注入键。

奶猫是对用户提供的「奶猫」参考图重新绘制的原创矢量同人形象，不包含官方图片、商标或字体资源；与《奶龙》权利方没有关联，也未获其背书。

代码与原创矢量图标采用 [MIT License](LICENSE)。
