// src/index.js
export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    
    // 只允许GET请求
    if (request.method !== 'GET') {
      return new Response('Method not allowed', { status: 405 });
    }
    
    // 获取要代理的GitHub Raw路径
    const path = url.pathname;
    const ghPath = path.replace('/gh/', ''); // 使用/gh/作为前缀
    
    if (!ghPath) {
      return new Response('Please provide a GitHub path. Usage: /gh/<user>/<repo>/<branch>/<path>', { status: 400 });
    }
    
    // 构建目标URL
    const targetUrl = `https://raw.githubusercontent.com/${ghPath}`;
    
    try {
      // 转发请求到GitHub
      const response = await fetch(targetUrl, {
        headers: {
          'User-Agent': 'GitHub-Raw-Proxy-Worker'
        }
      });
      
      if (response.status === 200) {
        // 创建新的响应并添加CORS头
        const newResponse = new Response(response.body, response);
        newResponse.headers.set('Access-Control-Allow-Origin', '*');
        newResponse.headers.set('Access-Control-Allow-Methods', 'GET');
        newResponse.headers.set('X-Proxy', 'GitHub-Raw-Proxy-Worker');
        return newResponse;
      } else {
        return new Response('Not found', { status: response.status });
      }
    } catch (error) {
      return new Response(`Error: ${error.message}`, { status: 500 });
    }
  }
};