// Hindi mode. The app draws itself in English; when Hindi is on, every English text on the page is swapped for its Hindi right before it is shown.
import {UI,H,RH} from './tr.js';
const D={...H,...UI},cap=s=>s[0].toUpperCase()+s.slice(1);
export const learnHindi=(en,h)=>{if(h)D[en]??=h};// news lines and news words bring their own Hindi
export const ruleHindi=p=>RH[p];
export const learnRule=(en,h)=>{RH[en]=h};
const t=s=>D[s]??D[cap(s)]??s;
// texts with numbers or names inside
const P=[
[/^(\d+) news stories, (.+)$/,'$1 समाचार, $2'],
[/^Keep your (\d+) day streak today$/,'लगातार $1 दिन हो गए, आज भी एक पाठ कीजिए'],
[/^Level (\d)$/,'स्तर $1'],[/^Unit (\d+)$/,'पाठ $1'],[/^(\d+) of 8 units$/,'8 में से $1 पाठ'],
[/^(\d+) of (\d+)$/,'$2 में से $1'],[/^(\d+) cards$/,'$1 कार्ड'],[/^(\d+)\. (.+)$/,(m,a,b)=>a+'. '+t(b)],
[/^Learn (\d+) new words$/,'$1 नए शब्द सीखें'],
[/^(\d+) words from the news so far\. More are added every day and stay here\.$/,'अब तक समाचार के $1 शब्द। हर रोज़ और जुड़ते हैं और यहीं रहते हैं।'],
[/^(\d+) words learned$/,'$1 शब्द सीख लिए'],[/^(\d+) of (\d+) words learned$/,'$2 में से $1 शब्द सीखे'],[/^(\d+) more to open the chest$/,'संदूक खोलने के लिए $1 और'],
[/^(.+): (\d+) words$/,'$1: $2 शब्द'],[/^(.+)\. Tap a word to see how to say it and what it means\.$/,'$1। मतलब देखने के लिए शब्द दबाइए।'],
[/^(\d+) day streak$/,'लगातार $1 दिन'],[/^Best so far: (\d+) days?$/,'अब तक सबसे ज़्यादा: $1 दिन'],
[/^(\d+) days in a row\.$/,'लगातार $1 दिन।'],[/^(.+)\. (\d+) days in a row\.$/,(m,a,b)=>`${t(a)}। लगातार ${b} दिन।`],[/^Take (\d+) gems$/,'$1 नगीने लें'],[/^You have (\d) of 2$/,'आपके पास 2 में से $1'],
[/^(\d+) in a row!$/,'लगातार $1 सही!'],[/^(.+) says$/,(m,a)=>t(a)+' की बात'],
[/^(?:(\d+) day streak\. )?You also earned 5 gems\.(?: Best run: (\d+) in a row\.)?$/,(m,a,b)=>`${a?`लगातार ${a} दिन। `:''}आपको 5 नगीने भी मिले।${b?` लगातार ${b} सही जवाब।`:''}`],
[/^(.+) level is open!$/,(m,a)=>t(a)+' वाला स्तर खुल गया!'],[/^Refill for 10 gems \(you have (\d+)\)$/,'10 नगीनों में दिल भरिए (आपके पास $1)'],
[/^You found (\d+) gems!$/,'आपको $1 नगीने मिले!'],[/^Answer:$/,'सही जवाब:'],
[/^Say it when:? (.+)\.$/,(m,a)=>`यह तब कहिए जब ${t(a)}।`],[/^And (\d+) more\. Type more letters to narrow it down\.$/,'और $1 शब्द हैं। थोड़े और अक्षर लिखिए।'],
[/^(.+)\. All (\d+) stories from the Akashvani Jammu bulletins, told in easy Gojri.*$/,'$1। आकाशवाणी जम्मू के सारे $2 समाचार, आसान गोजरी में। पूरा पढ़ने के लिए समाचार को दबाइए।'],
[/^(.+)\. (\d+) stories about Kashmir, told in easy Kashmiri.*$/,'$1। कश्मीर के $2 समाचार, आसान कश्मीरी में। पूरा पढ़ने के लिए समाचार को दबाइए।'],[/^(\d+) words recorded by a real speaker$/,'$1 शब्द, असली आवाज़ में'],
[/^New to Gojri\? Watch these (\d+) first, in this order\.$/,'गोजरी में नए हैं? पहले ये $1 वीडियो इसी क्रम से देखिए।'],[/^(\d+) of (\d+) watched$/,'$2 में से $1 देखे'],[/^(\d+) minutes$/,'$1 मिनट'],[/^(\d+) videos$/,'$1 वीडियो'],[/^More on this topic:$/,'इसी विषय पर और:'],
[/^Caught nothing\? .*$/,'कुछ समझ नहीं आया? शुरू में ऐसा ही होता है। वही हिस्सा फिर से चलाइए। अगर वीडियो हटा दिया गया हो, तो'],
[/^The videos open on YouTube\. .*$/,'वीडियो YouTube पर खुलते हैं। इन्हें इनके नाम देखकर चुना गया है, पहले देखा नहीं गया। "आप सीखेंगे" बताता है कि किन बातों पर ध्यान देना है। अगर कोई वीडियो हटा दिया गया हो, तो'],
[/^search for its title$/,'उसका नाम खोजिए'],[/^search for Gojri$/,'गोजरी खोजिए'],
[/^Each word is also written in Hindi letters.*$/,()=>'गोजरी यहाँ हिंदी अक्षरों में लिखी है और साथ में अंग्रेज़ी अक्षरों में भी। दोनों लिखी हुई गोजरी के हिसाब से हैं और किसी गोजरी बोलने वाले ने इन्हें जाँचा नहीं है। असली लहजे के लिए वीडियो में लोगों को सुनकर बोलिए। नियम गोजरी पर हुई दो पढ़ाइयों और जम्मू, राजौरी और पुंछ की छपी किताबों से हैं। अभ्यास के वाक्य और कहानियाँ इस ऐप के लिए लिखी गई हैं। "सुनकर जाँचें" वाले शब्द अभी पक्के नहीं हैं। हिंदी मतलब भी इसी ऐप के लिए लिखे गए हैं।'],
// labels read aloud by the phone
[/^(\d+) day streak, award ready$/,'लगातार $1 दिन, इनाम तैयार'],[/^Daily goal, (\d+) of (\d+) points$/,'आज का लक्ष्य, $2 में से $1 अंक'],[/^(\d+) gems$/,'$1 नगीने'],[/^(\d+) hearts left$/,'$1 दिल बाकी'],[/^Unit (\d+) treasure chest$/,'पाठ $1 का संदूक'],
[/^(.+), done$/,(m,a)=>t(a)+', पूरा'],[/^(.+), locked$/,(m,a)=>t(a)+', बंद'],[/^(\d+), lesson done$/,'$1, पाठ पूरा'],[/^(\d+), rest day used$/,'$1, आराम का दिन'],
[/^Main$/,'मुख्य'],[/^Language$/,'भाषा'],[/^Close lesson$/,'पाठ बंद करें'],[/^Lesson progress$/,'पाठ कहाँ तक हुआ'],[/^Your answer$/,'आपका जवाब'],[/^Two people talking$/,'दो लोग बात कर रहे हैं'],
[/^\((.+)\)$/,(m,a)=>`(${t(a)})`]];
export function toHindi(s){const k=s.replace(/\s+/g,' ').trim();if(!/[a-z]/i.test(k))return s;let r=D[k];if(r===undefined)for(const [re,x] of P)if(re.test(k)){r=k.replace(re,x);break}
 if(r===undefined&&/\.$/.test(k)&&D[k.slice(0,-1)])r=D[k.slice(0,-1)]+'।';
 // the same sentence is known for Gojri
 if(r===undefined&&k.includes('Kashmiri')){const g=k.replace(/Kashmiri/g,'Gojri'),x=toHindi(g);if(x!==g)r=x.replace(/गोजरी/g,'कश्मीरी')}
 return r===undefined?s:s.match(/^\s*/)[0]+r+s.match(/\s*$/)[0]}
const NO='.ro,.sd,[lang],script,style',NO_IN='.ro,.sd,body [lang],script,style';// Gojri itself, titles and text that is already Hindi
function fix(n){if(n.nodeType===3){const p=n.parentElement;if(p&&!p.closest(NO_IN)){const v=toHindi(n.data);if(v!==n.data)n.data=v}return}
 if(n.nodeType!==1||n.matches(NO))return;const a=n.getAttribute('aria-label');if(a){const v=toHindi(a);if(v!==a)n.setAttribute('aria-label',v)}n.childNodes.forEach(fix)}
let on=false;
export function hindiPage(yes){on=yes;document.documentElement.lang=yes?'hi':'en'}
new MutationObserver(l=>{if(on)l.forEach(m=>m.addedNodes.forEach(n=>n.isConnected&&fix(n)))}).observe(document.body,{childList:true,subtree:true});
// How to read the sounds, for people who read Hindi: [letters, what to do, Gojri word, meaning]
export const GUIDE_HI=[['ओ','हिंदी का आ यहाँ अक्सर ओ बन जाता है।','mero','मेरा'],['ण','जीभ ऊपर मोड़कर बोलिए। यह न नहीं है।','pāṇi','पानी'],['ड़','जीभ ऊपर मोड़कर एक बार नीचे झटकिए।','ghoṛo','घोड़ा'],['ं','आवाज़ नाक से निकालिए।','tẽ','से'],['ख़ ग़','गले से, उर्दू की तरह।','khabar','ख़बर'],['क्ख त्त','दो बार लिखा अक्षर थोड़ा रुककर बोलिए।','bukkh','भूख'],['ऐ औ','ऐ को है की तरह और औ को और की तरह बोलिए।','kauṇ','कौन']];
