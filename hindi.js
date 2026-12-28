// Gojri in Hindi (Devanagari) letters, worked out from the Roman spelling. Used everywhere in the app, so new words and news need nothing extra.
// FIX = whole words the rules below get wrong, or that have a fixed Hindi spelling. Add a word there when check-news.mjs shows a bad one.
const FIX=Object.fromEntries(`allah=अल्लाह|ahmed=अहमद|eid=ईद|poonch=पुंछ|pūnch=पुंछ|daldal=दलदल|daldalā̃=दलदलां|jhoṇpṛī=झोंपड़ी|jhoṇpṛiyā̃=झोंपड़ियां|jānkārī=जानकारी|chempian=चैंपियन|kilometar=किलोमीटर|number=नंबर|july=जुलाई|dramā̃=ड्रामां|daryā=दरिया|bismillāh=बिस्मिल्लाह|bismika=बिस्मिका|masjid=मस्जिद|kirdār=किरदार|gawarnar=गवर्नर|qurbānī=क़ुर्बानी|pārking=पार्किंग|abdullāh=अब्दुल्लाह|rābto=राब्तो|khatro=ख़तरो|nigrān=निगरान|nigrānī=निगरानी|singh=सिंह|bafliaz=बफ़लियाज़|surankote=सुरनकोट|srinagar=श्रीनगर|kaṭṛā=कटरा|bank=बैंक|society=सोसाइटी|welfare=वेलफ़ेयर|tribal=ट्राइबल|world=वर्ल्ड|vaishno=वैष्णो|road=रोड|unesco=यूनेस्को|ram=राम|vb-g=वीबी-जी|haqq=हक़|muslim=मुस्लिम|islām=इस्लाम|khānabadosh=ख़ानाबदोश|kāmyāb=कामयाब|kāmyābī=कामयाबी|bunyādī=बुनियादी|gojri=गोजरी|mahor=माहौर|baisakh=बैसाख|asambliyā̃=असेंबलियां|asamblī=असेंबली|dr=डॉ|mm=मिमी|ānlāin=ऑनलाइन|iqtisādī=इक़्तिसादी|subhānallāh=सुब्हानल्लाह|rahmatullāhi=रहमतुल्लाही|husūlyābī=हुसूलयाबी|tilkaṇ=तिलकण|tahsīldār=तहसीलदार|tankhwā=तनख़्वा|zakhmī=ज़ख़्मी|workshāp=वर्कशॉप|wārning=वॉर्निंग|taʼalluq=तअल्लुक़|ṭrefik=ट्रैफ़िक|subhāna=सुब्हाना|izāz=एज़ाज़|barādrī=बिरादरी`.split('|').filter(Boolean).map(x=>x.normalize('NFC').split('=')));
const CO={kh:'ख',k:'क',gh:'घ',g:'ग',chh:'छ',ch:'च',c:'क',jh:'झ',j:'ज',Th:'ठ',T:'ट',Dh:'ढ',D:'ड',N:'ण',th:'थ',t:'त',dh:'ध',d:'द',n:'न',ph:'फ',p:'प',bh:'भ',b:'ब',m:'म',y:'य',r:'र',l:'ल',w:'व',v:'व',sh:'श',s:'स',h:'ह',Rh:'ढ़',R:'ड़',q:'क़',X:'ख़',G:'ग़',z:'ज़',f:'फ़',x:'क्स'};
const VO={a:['अ',''],A:['आ','ा'],i:['इ','ि'],I:['ई','ी'],u:['उ','ु'],U:['ऊ','ू'],e:['ए','े'],E:['ए','े'],o:['ओ','ो'],ai:['ऐ','ै'],au:['औ','ौ']};
// kh and gh from the throat, as in Urdu
const KH=/^(?=khabar|khabrA|khatam|khatr|khat$|kharAb|khAs|khAtir|khAn|khAk|khAl|khAb|khud|khush|khusU|khw|khidm|khilAf|khit|khirAj|khauf|khalal|khayA|khyA)/;
const pre=w=>w.normalize('NFD').toLowerCase().replace(/([tdnr])\u0323/g,(_,c)=>c.toUpperCase()).replace(/n\u0307/g,'n').replace(/([aeiou])\u0304/g,(_,c)=>c.toUpperCase()).replace(/\u0301/g,'').replace(/\u0303/g,'~').replace(/a['ʼ](?![aeiouAIUE])/g,'A').replace(/['ʼ]/g,'')
 .replace(KH,'X').replace(/^Xkh/,'X').replace(/(sa(?=kht)|za(?=khm)|tArI|dA(?=khl)|^i(?=kht)|fa(?=khar)|faro|^A(?=khr)|tan)kh/,'$1X').replace(/i(?=[aAo])/g,'iy').replace(/aa/g,'A').replace(/oo/g,'U').replace(/ee/g,'I').replace(/agh$/,'aG').replace(/Agh$/,'AG').replace(/^(gh)(?=air|arIb|us[as])|(ba|pai|ma|mu|asta)gh/,(m,a,b)=>(b||'')+'G');
const twin=(a,b)=>a===b||b===a+'h'||a===b||a+'h'===b||a==='kh'&&b==='kh'||(a[0]===b[0]&&a.length>1&&b.length>1&&a!=='sh');
function joins(a,b){if(twin(a,b)||b==='y')return true;if(b==='h')return 'nml'.includes(a);if(b==='r')return ['t','T','p','g','sh'].includes(a);
 if(a==='s')return ['t','T','k','p','q','ch','th'].includes(b);if(a==='sh')return ['t','T','k','m','q'].includes(b);if(a==='r')return ['m','d','D','z','f','j','ch','sh','s','kh','X','p','th','dh'].includes(b);
 if(a==='l')return ['d','k'].includes(b);if(a==='f'||a==='X')return b==='t';return false}
function one(w){if(FIX[w])return FIX[w];const s=pre(w),p=[];
 for(let i=0;i<s.length;){const r=s.slice(i);let m=r.match(/^(ai|au|[aAiIuUeEo])(~?)/);if(m){p.push({v:m[1],n:m[2]});i+=m[0].length;continue}m=r.match(/^(chh|[kgcjtdpbsTDR]h|ch|[kgcjTDNtdnpbmyrlwvshRqXGzfx])/);if(m){p.push({c:m[1]});i+=m[0].length}else i++}
 let o='',first=p.findIndex(x=>x.v);p.forEach((x,i)=>{const a=p[i-1],b=p[i+1],c=p[i+2];
  if(x.v){const last=i===p.length-1,k=last&&(x.v==='i'&&p.length>1||p.length>2&&'ua'.includes(x.v))||a?.v&&x.n&&'iu'.includes(x.v)?x.v.toUpperCase():x.v;o+=VO[k][a?.c?1:0]+(x.n?'ं':'');return}
  if(b?.c&&i>first&&(x.c==='n'&&/^([gjTDds]|kh?|ch|th|dh|z|t)/.test(b.c)&&!(b.c==='t'&&c?.v&&i+3===p.length)||x.c==='N'&&/^[TDg]/.test(b.c)||x.c==='m'&&/^[pb]/.test(b.c)))return void(o+='ं');
  // two of the same sound: the first loses its puff of air
  let h=CO[x.c];if(b?.c){if(twin(x.c,b.c)&&x.c.length>1&&x.c!=='sh')h=CO[x.c==='chh'?'ch':x.c==='ch'?'ch':x.c[0]];if(i<first||joins(x.c,b.c)||(i+2===p.length&&x.c!=='h'))h+='्'}o+=h});
 return o}
const CAP={A:'ए',B:'बी',C:'सी',D:'डी',E:'ई',F:'एफ़',G:'जी',H:'एच',I:'आई',J:'जे',K:'के',L:'एल',M:'एम',N:'एन',O:'ओ',P:'पी',Q:'क्यू',R:'आर',S:'एस',T:'टी',U:'यू',V:'वी',W:'डब्ल्यू',X:'एक्स',Y:'वाई',Z:'ज़ेड'};
const seen={};
export const hi=t=>t.normalize('NFC').replace(/[\p{L}\p{M}'ʼ]+/gu,w=>seen[w]??=/^[A-Z]{2,}$|^[B-Z]$/.test(w)&&!FIX[w.toLowerCase()]?[...w].map(c=>CAP[c]).join(''):one(w.toLowerCase())).replace(/\.(?=\s|$)/g,'।');
// The grammar rules mix Gojri into English. parts() cuts such a text into [text, is it Gojri]. known = the course words.
// A few Gojri words look English: LEAD ones count only right before another Gojri word, SKIP ones never.
const SKIP=new Set('in do so an am to has go is us old road k re gojri poonch surankote ahmed many mil much par it'.split(' ')),LEAD={do:/./,us:/./,poonch:/./,surankote:/./,has:/^ke$/,is:/^wāste$/,much:/./},MORE=new Set('bole reo sak basākh jidhar udhar liyo diyo ge ham par'.split(' '));
export function parts(t,known){const k=w=>w.normalize('NFC').toLowerCase().replace(/[.,:;?!()]/g,''),W=t.split(' '),is=W.map(w=>{const x=k(w);return !!x&&!/^[-(]/.test(w)&&(MORE.has(x)||!SKIP.has(x)&&(known.has(x)||/[^a-z'"-]/.test(x)&&!/\d/.test(x)))}),end=w=>/[.,:;?!]$/.test(w);
 for(let i=W.length-2;i>=0;i--)if(!is[i]&&is[i+1]&&!end(W[i])&&LEAD[k(W[i])]?.test(k(W[i+1])))is[i]=true;
 for(let i=1;i<W.length;i++)if(k(W[i])==='go'&&is[i-1]&&!end(W[i-1])&&/(ũ|e)$/.test(k(W[i-1])))is[i]=true;
 const o=[];W.forEach((w,i)=>{const l=o.at(-1);if(l&&l[1]===is[i]&&!(is[i]&&end(W[i-1])))l[0]+=' '+w;else o.push([w,is[i]])});return o}
