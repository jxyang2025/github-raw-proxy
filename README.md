\# GitHub Raw Proxy



一个Cloudflare Worker，用于代理访问raw.githubusercontent.com内容。



\## 使用方法



访问: `https://your-worker.workers.dev/gh/user/repo/branch/path/to/file`



示例:

\- 原始URL: `https://raw.githubusercontent.com/octocat/hello-world/master/README.md`

\- 代理URL: `https://your-worker.workers.dev/gh/octocat/hello-world/master/README.md`



\## 部署



1\. 安装依赖: `npm install`

2\. 登录Cloudflare: `npm run login`

3\. 部署: `npm run deploy`

