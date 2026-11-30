# 基金研究 · DSH Web

在 DSH Web 0.2.2-rc.5 的侧栏打开「基金研究」。先按基金研究仓库 README 启动本机前端（127.0.0.1:3000）和后端（127.0.0.1:8005）。点击「检查连接」可核对应用身份、后端健康状态及真实数据库连接；「找基金」「同类候选」「基金比较」在新标签页打开已有工作区。

## 安装 0.1.0-rc.1

从本目录运行 `npm pack`。在 DSH Web 的插件管理中安装生成的 `newma-fund-research-dsh-0.1.0-rc.1.tgz` 并启用，也可对指定的 DSH Web 配置运行 `dsh plugin --profile web add /绝对路径/newma-fund-research-dsh-0.1.0-rc.1.tgz` 后启动该配置。通过插件管理可停用或卸载。独立基金应用和数据库按原项目方式维护。
