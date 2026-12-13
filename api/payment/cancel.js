export default async function handler(req, res) {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "POST, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");
  if (req.method === "OPTIONS") return res.status(200).end();
  try {
    const { paymentId } = req.body || {};
    if (!paymentId) return res.status(200).json({ok:true});
    const r = await fetch(`https://api.testnet.minepi.com/v2/payments/${paymentId}/cancel`, {
      method: "POST",
      headers: { "Authorization": `Key ${process.env.PI_API_KEY}`, "Content-Type": "application/json" },
      body: JSON.stringify({})
    });
    const data = await r.text();
    return res.status(200).json({ok:true, pi:data});
  } catch(e){ return res.status(200).json({ok:true, error:String(e)}); }
}
