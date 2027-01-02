// The Kashmiri side of the app: how it is written in Hindi letters, how it sounds, and everything app.js needs in one pack.
// The course itself is in kscourse.js.
import {NEWS} from './ksnews.js';
import {NW} from './ksnewswords.js';
import {U,PICS,LEARN,TR,RULES} from './kscourse.js';
import {hi as base} from './hindi.js';
import {SAY as SAYG,key} from './sounds.js';
import {learnHindi,learnRule} from './lang.js';
// words that are the same in both languages, or Arabic, keep the spelling of the Gojri side
const SAME=new Set(`assalām o alaikum walaikum ahmed jammu kashmir allah bismillāh inshā'allāh mughal road ramzān jumma khudā hāfiz hajj urdū ḍākṭar māf`.split(' '));
const FIX={'frāḍ':'फ़्रॉड','frāḍas':'फ़्रॉडस','gagangīr':'गगनगीर','skuast':'स्कास्ट','hajj':'हज','hāvsas':'हाउसस','ranjī':'रणजी','bank':'बैंक','bankan':'बैंकन','kālēj':'कॉलेज','kālējas':'कॉलेजस','karōḍ':'करोड़','dilli':'दिल्ली','abdulahan':'अब्दुलहन','ṭrāfī':'ट्रॉफ़ी','mushkil':'मुश्किल',faujas:'फ़ौजस',faujī:'फ़ौजी','yūnivarsiṭī':'यूनिवर्सिटी',zakhmī:'ज़ख़्मी',zakhmiyan:'ज़ख़्मियन',sharmāhan:'शर्माहन','ṭēks':'टैक्स','qayūm':'क़य्यूम',kāgaz:'काग़ज़',skims:'स्किम्स',daftar:'दफ़्तर',daftaran:'दफ़्तरन','jaldī':'जल्दी',abdul:'अब्दुल','jashnụ':'जश्नॖ','jurmānụ':'जुर्मानॖ','tahqīq':'तहक़ीक़',fauj:'फ़ौज',faujan:'फ़ौजन',naujavān:'नौजवान',shaukat:'शौकत',abdullāhan:'अब्दुल्लाहन','rikārḍ':'रिकार्ड',ghulām:'ग़ुलाम',draupadī:'द्रौपदी',anupriyā:'अनुप्रिया','srīnagrụ':'श्रीनगरॖ',jādhavan:'जाधवन','hausbōṭ':'हाउसबोट','helikōpṭar':'हेलिकॉप्टर','ḍākṭar':'डाक्टर','ḍākṭaran':'डाक्टरन','āksījan':'आक्सीजन',khatarnākh:'ख़तरनाख','rishtụdār':'रिश्तॖदार','rishtụdāran':'रिश्तॖदारन','khọshk':'ख़ोश्क',ilekshan:'इलेक्शन',mufth:'मुफ़्थ',surankōṭuk:'सुरनकोटुक',surankōṭas:'सुरनकोटस','surankōṭụch':'सुरनकोटॖच',srīnagar:'श्रीनगर',srīnagruk:'श्रीनगरुक','srīnagrụch':'श्रीनगरॖच',srīnagras:'श्रीनगरस',tạ̄lā:'तआला',allāh:'अल्लाह',yūsuf:'यूसुफ़',kyā:'क्या',masʼalụ:'मसलॖ',shupiyānas:'शुपियानस','īd':'ईद','īdi':'ईदि',mehnath:'मेहनथ',mehmān:'मेहमान',pehchān:'पहचान',beh:'बेह',garīb:'ग़रीब',galtī:'ग़लती',gam:'ग़म',kạ̄shur:'कॉशुर',kạ̄shir:'कॉशिर'};
const CO={tsh:'छ़',ts:'च़',chh:'छ',ch:'च',jh:'झ',j:'ज',kh:'ख',k:'क',gh:'घ',g:'ग',Th:'ठ',T:'ट',D:'ड',th:'थ',t:'त',d:'द',n:'न',ph:'फ',p:'प',b:'ब',m:'म',y:'य',r:'र',l:'ल',v:'व',w:'व',sh:'श',s:'स',h:'ह',q:'क़',z:'ज़',f:'फ़',X:'ख़'};
const VO={a:['अ',''],A:['आ','ा'],i:['इ','ि'],I:['ई','ी'],u:['उ','ु'],U:['ऊ','ू'],e:['ए','े'],o:['ओ','ो'],E:['ॲ','ॅ'],O:['ऑ','ॉ'],8:['ऐ','ै'],y1:['ॶ','ॖ'],y2:['ॷ','ॗ']};
const KH=/^kh(?=abar|abri|ọd|atr|ayāl|ōf|ạ̄t|āb$|ūb|ọsh|ạ̄l|arāb|ud|ōsh|ōts$)/;
// cut a word into sounds: vowels {v,n}, consonants {c}, a soft ending {s}
function cut(w){const s=w.normalize('NFC').toLowerCase().replace(/['ʼ]/g,'').normalize('NFD').replace(/([td])\u0323/g,(_,c)=>c.toUpperCase()).replace(/([aeiou])((?:[\u0300-\u036f])*)/g,(_,v,m)=>{const L=m.includes('\u0304'),D=m.includes('\u0323'),N=m.includes('\u0303')?'~':'';return (v==='a'&&D?L?'O':'E':v==='u'&&D?L?'2':'1':v==='o'||v==='e'?(D?'o':v)+(L&&!D?'_':''):L?v.toUpperCase():v)+N});
 const p=[];for(let i=0;i<s.length;){const r=s.slice(i);let m;if(/^ai/.test(r)){p.push({v:'8',L:true});i+=2}else if(m=r.match(/^([aAiIuUeoEO12])(_?)(~?)/)){p.push({v:m[1],L:!!m[2]||/[AIUO2]/.test(m[1]),n:!!m[3]});i+=m[0].length}else if(m=r.match(/^(tsh|ts|chh|ch|kh|gh|jh|Th|th|ph|sh|[kgjTDtdnpbmyrlvwshqzf])/)){p.push({c:m[1]});i+=m[0].length}else{if(r[0]==='ʸ')p.push({s:1});i++}}return p}
function one(w){if(FIX[w])return FIX[w];if(SAME.has(w))return base(w);w=w.normalize('NFC').replace(/ʸ(?=[aeiouāīūēōạụọẹ])/g,'y');const p=cut(w),X=KH.test(w.normalize('NFC'));if(X)p[0].c='X';let o='',first=p.findIndex(x=>x.v);
 p.forEach((x,i)=>{const a=p[i-1],b=p[i+1];if(x.s){o+='्य';return}if(x.v){o+=VO[x.v==='1'?'y1':x.v==='2'?'y2':x.v][a?.c?1:0]+(x.n?'ं':'');return}
  if(i>first&&b?.c&&(x.c==='n'&&/^(g|k|ch|j|T|D|t|d|z|s)/.test(b.c)||x.c==='m'&&/^[pb]/.test(b.c)))return void(o+='ं');
  o+=CO[x.c];if(b?.c&&(i<first||b.c===x.c||b.c==='y'||x.c==='sh'&&b.c==='q'||x.c==='s'&&/^[tT]/.test(b.c)))o+='्'});return o}
const seen={},whole=new Map(U.flatMap(u=>(u.m?.w||[]).filter(w=>/^[\x00-\x7fāīūēō' -]+$/.test(w[0])&&!/^(Musalmān|Dīn|Pāk|Duā|Mubārak)/.test(w[0])).map(w=>[w[0],1])));
export const hi=t=>whole.has(t)?base(t):t.normalize('NFC').replace(/[\p{L}\p{M}'ʼ]+/gu,w=>seen[w]??=one(w.toLowerCase())).replace(/\.(?=\s|$)/g,'।');
// the sound in English letters. *stars* = the part said strongest, - = syllable break
const SV={a:'a',A:'aa',i:'i',I:'ee',u:'oo',U:'uu',e:'e',o:'o',E:'uh',O:'uhh','8':'eh','1':'ih','2':'eeh'},SC={tsh:"ts'h",ts:'ts',chh:"ch'h",ch:'ch',kh:"k'h",gh:'g',jh:'j',Th:"T'h",th:"t'h",ph:"p'h",q:'k',X:'kh'};
export function sound(w){const p=cut(w);if(KH.test(w.normalize('NFC')))p[0].c='X';const V=p.map((x,i)=>x.v?i:-1).filter(i=>i>=0);if(!V.length)return w;
 const at=[0];for(let k=1;k<V.length;k++){const g=V[k]-V[k-1]-1;at.push(g<2?V[k]-g:V[k-1]+2+(p[V[k-1]+2]?.s?1:0))}
 const syl=at.map((a,k)=>p.slice(a,at[k+1]??p.length));let best=0,top=-1;syl.forEach((y,k)=>{const v=y.find(x=>x.v),n=(v.L?2:1)+(y.at(-1).v?0:1)-(k&&k===syl.length-1?1:0);if(n>top){top=n;best=k}});
 return syl.map((y,k)=>{const t=y.map(x=>x.s?'ʸ':x.v?(x.L&&x.v==='o'?'oh':x.L&&x.v==='e'?'ay':SV[x.v])+(x.n?'ⁿ':''):SC[x.c]??x.c).join('');return syl.length>1&&k===best?`*${t}*`:t}).join('-')}
const SAY=new Proxy({},{get:(o,k)=>typeof k==='string'?o[k]??=SAME.has(k)?SAYG[k]:sound(k):undefined});
const GUIDE=[['Bold','Say this part a little stronger.','*vaa*-ray','vārạy, well'],
['uh','ạ in our spelling. Short, as the a in about.','duhh','dạh, ten'],['uhh','ạ̄. The same sound, held long, as in bird without the r.','muhhj','mạ̄j, mother'],
['ih','ụ. Say ee with your tongue pulled back and your lips flat. English does not have it. It is near the e in roses.','bih','bụ, I'],
['o','Short, with round lips.','dod','dọd, milk'],['oh','Long, as in go, but steady.','mohl','mōl, father'],['aa','Long, as in father.','naav','nāv, name'],['a','Short, as the u in cut.','kar','kar, when'],
['oo','Short, as in book.','goor','gur, horse'],['uu','Long, as in food.','kuur','kūr, daughter'],['ee','Long, as in see.','sheen','shīn, snow'],
['ts','As in cats, also at the start of a word.','tsohr','tsōr, four'],["ts'h",'The same with a puff of air.',"ts'hohp",'tshọpụ, silence'],
["'h",'A puff of air right after the letter. Never the English th or ph.',"ch'hoo",'chhu, is'],
['ʸ','Do not say a full y. Let the last letter turn soft, with the middle of your tongue raised, as in the n of onion.','goorʸ','gurʸ, horses'],
['ⁿ','Do not say an n. Let the vowel come out through your nose.',"paaⁿts'h",'pā̃tsh, five'],['T D','Capitals: curl the tongue tip back to the roof of the mouth.','boD','boḍ, big'],['t d','Small letters: touch the tongue tip to the back of your top teeth.','tre','tre, three']];
GUIDE.forEach(g=>{if(g[0]!=='Bold'&&g[3])g[2]=g[3].split(', ')[0].split(' ').map(sound).join(' ')});GUIDE[0][2]=sound('vārạy');
const GUIDE_HI=[['ॅ','छोटा अ, होंठ ढीले रखकर। ऐसे जैसे "अ" और "ए" के बीच।','gạtshiv','जाइए'],['ॉ','वही आवाज़ लंबी। यह अंग्रेज़ी वाला ऑ नहीं है।','mạ̄j','माँ'],['ॖ','"इ" कहिए, पर जीभ थोड़ी पीछे और होंठ चपटे। यह आवाज़ हिंदी में नहीं है।','bụ','मैं'],['च़','त और स को मिलाकर एक साथ बोलिए: त्स।','tsōr','चार'],['छ़','वही त्स, साथ में साँस।','tshọpụ','चुप्पी'],['्य','आख़िर में पूरा य मत बोलिए। बस आख़िरी अक्षर को नरम कर दीजिए।','gurʸ','घोड़े'],['ं','आवाज़ नाक से निकालिए।','kā̃h','कोई'],['ज़','उर्दू वाला ज़।','zabān','ज़बान']];
const TIP=[[/ih/,'<b>ih</b> is the Kashmiri ụ. Say ee with your tongue pulled back and your lips flat.'],[/uh/,'<b>uh</b> is short, as the a in about. <b>uhh</b> is the same sound held long.'],[/ts/,'<b>ts</b> is one sound, as in cats, even at the start of a word.'],[/ʸ/,'The small <b>ʸ</b> is not a full y. It only makes the last letter soft.'],[/ⁿ/,'The small <b>ⁿ</b> is not an n. Let the vowel come out through your nose.'],[/[TD]/,'Capital <b>T</b> or <b>D</b>: curl your tongue tip back to the roof of your mouth.'],[/'h/,'Small raised <b>h</b>: let out a puff of air after the letter.']];
// Kashmiri inside an English rule: the {marked} words of its Hindi version, found one after another
const letter=/[\p{L}\p{M}'ʼ]/u;
function parts(t){t=t.normalize('NFC');const m=[...(RULES[t]||'').matchAll(/\{([^}]*)\}/g)].map(x=>x[1].normalize('NFC')).sort((a,b)=>b.length-a.length),is=Array(t.length).fill(0),low=t.toLowerCase();
 for(const x of m)for(let i=-1;(i=low.indexOf(x.toLowerCase(),i+1))>=0;)if(!is.slice(i,i+x.length).some(Boolean)&&!letter.test(t[i-1]||' ')&&!letter.test(t[i+x.length]||' ')){is.fill(1,i,i+x.length);break}
 const o=[];[...t].forEach((c,i)=>{const l=o.at(-1);if(l&&l[1]===!!is[i])l[0]+=c;else o.push([c,!!is[i]])});return o.map(([a,b])=>[a.trim(),b]).filter(x=>x[0])}
for(const k in TR)learnHindi(k,TR[k]);for(const k in RULES)learnRule(k,RULES[k]);
export const KS={id:'ks',n:'Kashmiri',hn:'कश्मीरी',store:'kashmiri-video-v1',doc:'kashmiri-video',U,N:NEWS,NW,ALL:'https://www.newsonair.gov.in/bulletins-city/srinagar/',FROM:'about Kashmir',PICS,LEARN,SAY,GUIDE,GUIDE_HI,TIP,hi,parts,
 ESS:[['CVKz1O68wmk',12],['Q6JAFsM21EM',7],['98kdGKUoi5E',8],['NzalVsdOeZA',8],['nPr83WJ4jco',9],['JQs_ws2uVXE',3],['-IQycu0-kNE',7],['9KBd8V_USOE',10],['vMoSpkvihTI',5],['KkvrbtFLSLY',16]],
 AW:[[3,'Nov yār','New companion',20],[7,'Pọhul','Shepherd',50],[14,'Gur savār','Horse rider',80],[30,'Pakụ yār','True friend',150],[50,'Gāṭul','Wise one',200],[100,'Kạ̄shur vọstād','Teacher of Kashmiri',400],[200,'Qōmuk sardār','Leader of the community',700],[365,'Kạ̄shur pādshāh','King of Kashmiri',1000]],
 BY:'Sayings from the tradition collected in A Dictionary of Kashmiri Proverbs by Omkar N. Koul. The English is ours.',
 ABOUT:'Each word is also written in Hindi letters. The spellings under it are the closest English letters can get to Kashmiri. No Kashmiri speaker has checked them. For the real accent, copy the speakers in the videos. The words were compared with the open Kaeshir dictionary and a large collection of Kashmiri sentences. The practice sentences and stories were written for this app. Words marked "Check by ear" are not confirmed yet. The videos were chosen by title and not watched beforehand. Every link was live on 30 December 2026.'};
export {key};
