// netlify/functions/bond-proxy.js
exports.handler = async (event) => {
  // 1. (可選) 檢查請求來源，只允許您的 Netlify 網站存取
  const origin = event.headers.origin || event.headers.referer;
  const allowedOrigins = ['https://effervescent-bublanina-6626ef.netlify.app', 'http://localhost:5500'];

  if (!allowedOrigins.some(allowed => origin?.includes(allowed))) {
    return {
      statusCode: 403,
      body: JSON.stringify({ error: 'Forbidden' })
    };
  }

  // 2. 從環境變數中讀取真正的密碼
  const GAS_PWD = process.env.GAS_PWD;
  const GAS_URL = `https://script.google.com/macros/s/AKfycbxkLiMjnriHwsMGN2jDPWJDeCmoYoE7XeAEnjCNfu28KX6PjnZ0s6-oEFHj3RbKzefN/exec?pwd=${GAS_PWD}`;

  try {
    const response = await fetch(GAS_URL);
    const data = await response.json();
    
    return {
      statusCode: 200,
      headers: {
        'Content-Type': 'application/json',
        'Access-Control-Allow-Origin': origin || '*'
      },
      body: JSON.stringify(data)
    };
  } catch (error) {
    return {
      statusCode: 500,
      body: JSON.stringify({ error: 'Failed to fetch data' })
    };
  }
};