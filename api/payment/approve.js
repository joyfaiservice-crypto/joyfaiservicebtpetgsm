export default async function handler(req, res) {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "POST, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");
  if (req.method === "OPTIONS") return res.status(200).end();
  if (req.method !== "POST") return res.status(405).json({error:"Method not allowed"});
  try {
    const { paymentId } = req.body;
    if (!paymentId) return res.status(400).json({error:"paymentId manquant"});
    const r = await fetch(`https://api.testnet.minepi.com/v2/payments/${paymentId}/approve`, {
      method: "POST",
      headers: { "Authorization": `Key ${process.env.PI_API_KEY}`, "Content-Type": "application/json" },
      body: JSON.stringify({})
    });
    const data = await r.text();
    return res.status(200).json({ok:true, pi:data});
  } catch(e){ return res.status(500).json({error:String(e)}); }
}
