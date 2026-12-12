export default async function handler(req, res){
  res.setHeader('Access-Control-Allow-Origin','*');
  res.setHeader('Access-Control-Allow-Methods','POST,OPTIONS');
  res.setHeader('Access-Control-Allow-Headers','Content-Type');
  if(req.method==='OPTIONS') return res.status(200).end();
  if(req.method!=='POST') return res.status(405).json({success:false});
  try{
    const { paymentId, txid } = req.body;
    const r = await fetch(`https://api.testnet.minepi.com/v2/payments/${paymentId}/complete`,{
      method:'POST',
      headers:{'Authorization':`Key ${process.env.PI_API_KEY}`,'Content-Type':'application/json'},
      body: JSON.stringify({txid})
    });
    const data = await r.json();
    if(!r.ok) return res.status(r.status).json({success:false, error:data});
    return res.status(200).json({success:true});
  }catch(e){ return res.status(500).json({success:false, error:e.message}); }
}
