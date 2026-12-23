// يرجّع للطالب تقدمه في كوكي على متصفحه فقط، ولا يخزّن شيئًا على الخادم.
// السبب: سفاري يمسح تخزين الصفحات إذا مرت 7 أيام بدون زيارة، والكوكي القادم من الخادم لا يتأثر.
module.exports = async (req, res) => {
  res.setHeader('Cache-Control', 'no-store');
  if (req.method !== 'POST') { res.statusCode = 405; res.setHeader('Allow', 'POST'); return res.end(); }
  let body = req.body;
  if (body === undefined) { body = ''; for await (const part of req) { body += part; if (body.length > 2000) break; } }
  const m = /^v=([0-9a-z.]{0,1000})$/.exec(String(body));
  if (!m) { res.statusCode = 400; return res.end(); }
  res.setHeader('Set-Cookie', `guide-passed=${m[1]}; Path=/; Max-Age=${m[1] ? 34560000 : 0}; SameSite=Lax; Secure`);
  res.statusCode = 204;
  res.end();
};
