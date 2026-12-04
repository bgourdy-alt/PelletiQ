const {createClient}=require('@supabase/supabase-js');const Stripe=require('stripe');
const reply=(statusCode,body)=>({statusCode,headers:{'Content-Type':'application/json','Cache-Control':'no-store'},body:JSON.stringify(body)});
function config(){const {SUPABASE_URL,SUPABASE_SERVICE_ROLE_KEY,STRIPE_SECRET_KEY,SITE_URL}=process.env;if(!SUPABASE_URL||!SUPABASE_SERVICE_ROLE_KEY||!STRIPE_SECRET_KEY||!SITE_URL)throw Error('Configuration serveur manquante');return {db:createClient(SUPABASE_URL,SUPABASE_SERVICE_ROLE_KEY,{auth:{persistSession:false,autoRefreshToken:false}}),stripe:new Stripe(STRIPE_SECRET_KEY),site:SITE_URL.replace(/\/$/,'')}}
async function user(db,event){const token=(event.headers.authorization||event.headers.Authorization||'').replace(/^Bearer /i,'');if(!token)return null;const {data,error}=await db.auth.getUser(token);return error?null:data.user}
function assert(r){if(r.error)throw r.error;return r.data}module.exports={reply,config,user,assert};
