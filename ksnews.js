// The Kashmiri news that ships with the app. Replaced every morning.
// d = date, mp3 = [label, address] of the real Kashmiri radio bulletins of Akashvani Srinagar, yt = newest DD Kashir bulletin,
// src = newspapers the facts come from, stories = [{h:[Kashmiri, English, Hindi], l:[[Kashmiri, English, Hindi], ...]}]. The new words go in ksnewswords.js
const M='https://newsonair.gov.in/wp-content/uploads/2026/12/';
export const NEWS={
 d:'2026-12-31',
 mp3:[['Yesterday evening',M+'sri-kas-sy1930.mp3'],['Midday news',M+'midday-kashmiri-news.mp3'],['Morning news',M+'MORNING-KASHMIRI-1.mp3']],
 yt:'JmQ_RlCHrZ8',
 src:[['Greater Kashmir','https://www.greaterkashmir.com/kashmir/']],
 stories:[
  {h:['Sōnamargụ pẹṭhụ āyi sāsụ khọtụ zyādụ sayāh kaḍnụ.','More than a thousand tourists were brought out of Sonamarg.','सोनमर्ग से हज़ार से ज़्यादा सैलानी निकाले गए।'],l:[
   ['Tim ạ̄sʸ shīnụ kinʸ hōṭalan manz band.','They were stuck in hotels because of the snow.','वे बर्फ़ की वजह से होटलों में बंद थे।'],
   ['Yath kāmi lạgʸ pā̃tsh dọh.','This work took five days.','इस काम में पाँच दिन लगे।'],
   ['Ati chhu 15 fuṭ khọtụ zyādụ shīn pyōmut.','More than 15 feet of snow has fallen there.','वहाँ 15 फ़ुट से ज़्यादा बर्फ़ गिरी है।'],
   ['Pulīs, fauj tụ gāmukʸ lūkh ạ̄sʸ madath karān.','The police, the army and the village people were helping.','पुलिस, फ़ौज और गाँव के लोग मदद कर रहे थे।'],
   ['Gāndarbal manz chhu timan garụm kamrụ, khyon chyon tụ ḍākṭar mēlān.','In Ganderbal they get warm rooms, food and drink, and a doctor.','गांदरबल में उन्हें गर्म कमरे, खाना पीना और डॉक्टर मिल रहे हैं।']]},
  {h:['Kupwārụ manz phuṭ tụri hund prōn rikārḍ.','The old record for cold was broken in Kupwara.','कुपवाड़ा में ठंड का पुराना रिकॉर्ड टूटा।'],l:[
   ['Ati ōs harārat manfī 9.8 ḍigrī.','The temperature there was minus 9.8 degrees.','वहाँ तापमान शून्य से 9.8 डिग्री नीचे था।'],
   ['Prōn rikārḍ ōs 1986 hund, manfī 9.4.','The old record was from 1986, minus 9.4.','पुराना रिकॉर्ड 1986 का था, शून्य से 9.4 नीचे।'],
   ['Srīnagras manz ōs yi manfī 8.3.','In Srinagar it was minus 8.3.','श्रीनगर में यह शून्य से 8.3 नीचे था।'],
   ['Ḍal, Nagīn tụ Vulụr chhi kuni kuni jāyi yakh gạ̄mụtʸ.','Dal, Nigeen and Wular have frozen in some places.','डल, नगीन और वुलर कहीं कहीं जम गए हैं।'],
   ['Kẽtsan jāyan chhunụ nalkan manz āb.','In some places there is no water in the taps.','कुछ जगह नलों में पानी नहीं है।']]},
  {h:['Az tụ pagāh rōzi mūsam khọshk.','Today and tomorrow the weather will stay dry.','आज और कल मौसम सूखा रहेगा।'],l:[
   ['Tụr rōzi vunʸ ti sakh.','The cold will still be hard.','ठंड अभी भी कड़ी रहेगी।'],
   ['2 janvarī heki thạdʸan pahāḍan peṭh kam shīn pyath.','On 2 January a little snow may fall on high mountains.','2 जनवरी को ऊँचे पहाड़ों पर थोड़ी बर्फ़ गिर सकती है।'],
   ['3 tụ 4 janvarī peyi vāryāhan jāyan rūd yā shīn.','On 3 and 4 January rain or snow will fall in many places.','3 और 4 जनवरी को बहुत जगह बारिश या बर्फ़ होगी।'],
   ['Yi chhu mūsmuk mahkamụ vanān.','The weather department says this.','यह मौसम विभाग कहता है।']]},
  {h:['Vati peṭh chhu yakh, vārụ vārụ pạkiv.','There is ice on the road, go slowly.','रास्ते पर बर्फ़ जमी है, धीरे धीरे चलिए।'],l:[
   ['Srīnagras manz chhe gāḍi vārụ vārụ pakān.','In Srinagar vehicles are moving slowly.','श्रीनगर में गाड़ियाँ धीरे धीरे चल रही हैं।'],
   ['Pulīs chhe vanān, zarūrath āsi teli nēriv.','The police say, go out only if you need to.','पुलिस कहती है, ज़रूरत हो तभी निकलिए।'],
   ['Lūkh chhi saḍkan peṭh nūn trāvān, yuth nụ yakh rōzi.','People are putting salt on the roads so that no ice stays.','लोग सड़कों पर नमक डाल रहे हैं ताकि बर्फ़ न रहे।'],
   ['Gāndarbal manz gav yakhụ kinʸ 500 kilō dọd zāyi.','In Ganderbal 500 kilos of milk was lost because of the ice.','गांदरबल में जमी बर्फ़ की वजह से 500 किलो दूध बर्बाद हुआ।'],
   ['Jammu Srīnagar vath chhe yalụ, magar Mughal Road chhe band.','The Jammu Srinagar road is open, but the Mughal Road is closed.','जम्मू श्रीनगर रास्ता खुला है, पर मुग़ल रोड बंद है।']]},
  {h:['Jahāzav sụ̄tʸ āyi 195 lūkh bachāvnụ.','195 people were saved with helicopters.','हेलीकॉप्टरों से 195 लोग बचाए गए।'],l:[
   ['Yim ạ̄sʸ Kạshīri tụ Laddākhas manz shīnas manz phạsʸmụtʸ.','They were trapped in the snow in Kashmir and Ladakh.','ये कश्मीर और लद्दाख में बर्फ़ में फँसे थे।'],
   ['Faujan vātnōv timan 580 kilō khyon ti.','The forces also took them 580 kilos of food.','फ़ौज ने उन तक 580 किलो खाना भी पहुँचाया।'],
   ['Kẽh bēmār āyi Drāsas manz haspatāl vātnāvnụ.','Some patients were taken to hospital in Drass.','कुछ बीमार द्रास में अस्पताल पहुँचाए गए।'],
   ['Afsar chhi vanān zi shīnụ sụ̄tʸ chhi 20 khọtụ zyādụ lūkh mūdʸmụtʸ.','Officers say that more than 20 people have died because of the snow.','अफ़सर कहते हैं कि बर्फ़ से 20 से ज़्यादा लोगों की मौत हुई है।']]},
  {h:['Sōnamargas manz chhi zụ pahrụdār lāpatā.','Two security guards are missing in Sonamarg.','सोनमर्ग में दो पहरेदार लापता हैं।'],l:[
   ['Akh chhu Kulgāmuk tụ byākh Anantnāguk.','One is from Kulgam and the other from Anantnag.','एक कुलगाम का है और दूसरा अनंतनाग का।'],
   ['Tim ạ̄sʸ akis kampaniyi hạnzi jāyi peṭh kạ̄m karān.','They were working at the site of a company.','वे एक कंपनी की जगह पर काम करते थे।'],
   ['Pulīs tụ fauj chhi timan tshānḍān.','The police and the army are searching for them.','पुलिस और फ़ौज उन्हें ढूँढ रही हैं।'],
   ['Kharāb mūsmụ kinʸ chhe yi kạ̄m mushkil.','This work is difficult because of the bad weather.','ख़राब मौसम की वजह से यह काम मुश्किल है।']]},
  {h:['5 janvarī tām rōzan kōching senṭar band.','Coaching centres will stay closed until 5 January.','5 जनवरी तक कोचिंग सेंटर बंद रहेंगे।'],l:[
   ['Yi hukum chhu pūrụ Kạshīri khạ̄trụ.','This order is for the whole of Kashmir.','यह हुक्म पूरे कश्मीर के लिए है।'],
   ['Vajah chhe sakh tụr tụ vati peṭh yakh.','The reason is the hard cold and the ice on the roads.','वजह कड़ी ठंड और रास्तों पर जमी बर्फ़ है।'],
   ['Shuran hạndʸav mạ̄lʸ mājav ti ōs yi mọngmut.','The parents of the children had also asked for this.','बच्चों के माता पिता ने भी यह माँगा था।'],
   ['Yus nụ māni, tas khạ̄trụ chhu sakh qōnūn.','For those who do not obey, there is a strict law.','जो नहीं मानेगा, उसके लिए सख़्त क़ानून है।']]},
  {h:['Fārūq Abdullāhan kạr Kạshīri hạndʸan lūkan hụnz tạ̄rīf.','Farooq Abdullah praised the people of Kashmir.','फ़ारूक़ अब्दुल्ला ने कश्मीर के लोगों की तारीफ़ की।'],l:[
   ['Tami von, lūkav thạ̄vʸ sayāhan khạ̄trụ panụnʸ garụ tụ mạshīdụ yalụ.','He said people opened their homes and mosques for tourists.','उन्होंने कहा, लोगों ने सैलानियों के लिए अपने घर और मस्जिदें खोल दीं।'],
   ['Timav dyut sayāhan khyon ti.','They gave the tourists food too.','उन्होंने सैलानियों को खाना भी दिया।'],
   ['Tami von zi yi chhu Kạshīri hund lōl.','He said that this is the love of Kashmir.','उन्होंने कहा कि यह कश्मीर का प्यार है।'],
   ['Tami vanān, yūt shīn chhu 35 vạrʸan patụ pyōmut.','By his account, this much snow has fallen after 35 years.','उनके मुताबिक़ इतनी बर्फ़ 35 साल बाद गिरी है।']]},
  {h:['Navis vạriyas khạ̄trụ chhe pulīs taiyār.','The police are ready for the New Year.','नए साल के लिए पुलिस तैयार है।'],l:[
   ['Baḍʸ pulīs afsar Sujīt Kumāran kạr mīṭing.','The senior police officer Sujit Kumar held a meeting.','बड़े पुलिस अफ़सर सुजीत कुमार ने मीटिंग की।'],
   ['Sayāhan hụnz hifāzath chhe sārivụy khọtụ brōnh.','The safety of tourists comes first of all.','सैलानियों की हिफ़ाज़त सबसे पहले है।'],
   ['Hōṭalan manz pazi qōnūn mānun.','In hotels the law should be obeyed.','होटलों में क़ानून मानना चाहिए।'],
   ['Agar mūsam kharāb gav, pulīs kari madath.','If the weather turns bad, the police will help.','अगर मौसम ख़राब हुआ, तो पुलिस मदद करेगी।']]},
  {h:['Adālatan von, Pulvāmụk naujavān trạ̄viv yalụ.','The court said, set the young man of Pulwama free.','अदालत ने कहा, पुलवामा के नौजवान को छोड़ दीजिए।'],l:[
   ['Shaukat Ahmad Ḍār ōs 20 rētan band.','Showkat Ahmad Dar was held for 20 months.','शौकत अहमद डार 20 महीने बंद थे।'],
   ['Tasụndʸ mạ̄lʸ ōs adālatas manz mọngmut insāf.','His father had asked for justice in court.','उनके पिता ने अदालत में इंसाफ़ माँगा था।'],
   ['Jajan von zi tas khạ̄trụ chhunụ kā̃h sāf vajah.','The judge said that there is no clear reason against him.','जज ने कहा कि उनके लिए कोई साफ़ वजह नहीं है।'],
   ['Sarkạ̄rī vakīlan ōs vonmut zi yi chhu hifāzatụ khạ̄trụ.','The government lawyer had said it was for safety.','सरकारी वकील ने कहा था कि यह हिफ़ाज़त के लिए है।']]}
 ]};
