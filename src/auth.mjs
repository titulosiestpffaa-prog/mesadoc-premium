import {createHmac,createHash,timingSafeEqual,randomBytes} from 'node:crypto';
export function equalSecret(a,b){return timingSafeEqual(createHash('sha256').update(a).digest(),createHash('sha256').update(b).digest());}
const sign=(v,s)=>createHmac('sha256',s).update(v).digest('hex');
export function issueSession(s,now=Date.now()){const v=`${now+28800000}.${randomBytes(24).toString('hex')}`;return `${v}.${sign(v,s)}`;}
export function validSession(cookie,s,now=Date.now()){const token=cookie.match(/(?:^|;\s*)buscadocs_session=([^;]+)/)?.[1];if(!token)return false;const [exp,nonce,sig,...extra]=token.split('.');return !extra.length&&/^\d+$/.test(exp)&&Number(exp)>now&&/^[a-f0-9]{48}$/.test(nonce||'')&&/^[a-f0-9]{64}$/.test(sig||'')&&equalSecret(sig,sign(`${exp}.${nonce}`,s));}
