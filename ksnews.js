// The Kashmiri news that ships with the app. Replaced every morning.
// d = date, mp3 = [label, address] of the real Kashmiri radio bulletins of Akashvani Srinagar, yt = newest DD Kashir bulletin,
// src = newspapers the facts come from, stories = [{h:[Kashmiri, English, Hindi], l:[[Kashmiri, English, Hindi], ...]}]. The new words go in ksnewswords.js
const M='https://newsonair.gov.in/wp-content/uploads/2027/01/';
export const NEWS={
 d:'2027-01-02',
 mp3:[['Yesterday evening',M+'sri-kahs-ya1930.mp3'],['Midday news',M+'midday-kashmiri-new-1235.mp3'],['Morning news',M+'kash-920.mp3']],
 yt:'pg3ndOo_SE8',
 src:[['Greater Kashmir','https://www.greaterkashmir.com/kashmir/'],['Kashmir Life','https://kashmirlife.net/'],['Akashvani Jammu','https://www.newsonair.gov.in/bulletins-city/jammu/']],
 "stories":[
  {"h":["Gurez manz mūdʸ 72 lūkh.", "72 people have died in Gurez.", "गुरेज़ में 72 लोगों की मौत।"],"l":[
   ["10 lūkh chhi vunʸ ti lāpatā.", "10 people are still missing.", "10 लोग अभी भी लापता हैं।"],
   ["Sārivụy khọtụ zyādụ lūkh mūdʸ Shēkh gāmas manz.", "The most people died in Sheikh village.", "सबसे ज़्यादा लोग शेख़ गाँव में मरे।"],
   ["Jumma dọh āyi 120 lūkh mahfūz jāyan vātnāvnụ.", "On Friday 120 people were taken to safe places.", "शुक्रवार को 120 लोग सुरक्षित जगह पहुँचाए गए।"],
   ["Shāman gav talāsh band, magar yi kạ̄m rōzi jạ̄rī.", "In the evening the search stopped, but this work will go on.", "शाम को तलाश रुकी, मगर यह काम जारी रहेगा।"]]},
  {"h":["Gurezas manz pyav beyis gāmas peṭh shīn.", "In Gurez snow fell on another village.", "गुरेज़ में एक और गाँव पर बर्फ़ गिरी।"],"l":[
   ["Yi gām chhu Abdulahan.", "This village is Abdulahan.", "यह गाँव अब्दुलहन है।"],
   ["Ati mūdʸ 13 lūkh.", "13 people died there.", "वहाँ 13 लोगों की मौत हुई।"],
   ["Akh zanānụ chhe vunʸ ti lāpatā.", "One woman is still missing.", "एक औरत अभी भी लापता है।"],
   ["Yetʸ chhi 500 lūkh rōzān.", "About 500 people live here.", "यहाँ क़रीब 500 लोग रहते हैं।"]]},
  {"h":["Tulēlas manz gạyi fōn beyi chālū.", "Phones are working again in Tulail.", "तुलैल में फ़ोन फिर चालू हुए।"],"l":[
   ["Fōn ạ̄sʸ 71 ganṭụ band.", "The phones were off for 71 hours.", "फ़ोन 71 घंटे बंद थे।"],
   ["Vọnʸ hekan kẽh lūkh garụ kath kạrith.", "Now some people can talk to their homes.", "अब कुछ लोग घर बात कर सकते हैं।"],
   ["Kẽtsan gāman hụnz vath chhe vunʸ ti band.", "The road to some villages is still closed.", "कुछ गाँवों का रास्ता अभी भी बंद है।"]]},
  {"h":["Helikōpṭar chhi lūkan madath karān.", "Helicopters are helping people.", "हेलीकॉप्टर लोगों की मदद कर रहे हैं।"],"l":[
   ["Tim chhi ṭīmụ gāman manz vātnāvān.", "They are taking teams to the villages.", "वे टीमों को गाँवों में पहुँचा रहे हैं।"],
   ["Fauj chhe zakhmiyan davā divān.", "The army is giving medicine to the injured.", "फ़ौज घायलों को दवा दे रही है।"],
   ["Syaṭhāh shīn chhu, tạmʸ sụ̄tʸ chhe kạ̄m mushkil.", "There is a lot of snow, so the work is hard.", "बहुत बर्फ़ है, इसलिए काम मुश्किल है।"]]},
  {"h":["Gurezikʸ 79 lūkh chhi Srīnagras manz.", "79 people of Gurez are in Srinagar.", "गुरेज़ के 79 लोग श्रीनगर में हैं।"],"l":[
   ["Tim chhi Hajj Hāvsas manz rōzān.", "They are staying in Hajj House.", "वे हज हाउस में रह रहे हैं।"],
   ["Tre vazīr gạyi timan samkhani.", "Three ministers went to meet them.", "तीन मंत्री उनसे मिलने गए।"],
   ["Timav von, yiman gatshi garụm kamrụ, khyon tụ davā mēlun.", "They said these people should get warm rooms, food and medicine.", "उन्होंने कहा, इन्हें गर्म कमरे, खाना और दवा मिलनी चाहिए।"],
   ["Akh ṭīm rōzi dọh rāt timan sụ̄tʸ.", "One team will stay with them day and night.", "एक टीम दिन रात उनके साथ रहेगी।"]]},
  {"h":["Gāndarbalas manz chhu shīn vasnuk khatrụ.", "In Ganderbal there is danger of snow slides.", "गांदरबल में बर्फ़ खिसकने का ख़तरा है।"],"l":[
   ["Gagangīr tụ Nārānāgukʸ lūkh gatshan mahfūz jāyi.", "People of Gagangir and Naranag should go to a safe place.", "गगनगीर और नारानाग के लोग सुरक्षित जगह जाएँ।"],
   ["Yi hukum kor Kanganụkʸ afsaran.", "The officer of Kangan gave this order.", "यह हुक्म कंगन के अफ़सर ने दिया।"],
   ["Gunḍ sakūlas tụ Kangan kālējas manz hekan lūkh rūzith.", "People can stay in the Gund school and the Kangan college.", "लोग गुंड स्कूल और कंगन कॉलेज में रह सकते हैं।"],
   ["Pulīs kari lūkan madath.", "The police will help people.", "पुलिस लोगों की मदद करेगी।"]]},
  {"h":["3 tụ 4 janvarī heki beyi shīn pyath.", "On 3 and 4 January snow can fall again.", "3 और 4 जनवरी को फिर बर्फ़ गिर सकती है।"],"l":[
   ["Yi von mūsam mahkaman.", "The weather department said this.", "यह मौसम विभाग ने कहा।"],
   ["Mūsam heki 8 janvarī tām kharāb rūzith.", "The weather can stay bad until 8 January.", "मौसम 8 जनवरी तक ख़राब रह सकता है।"],
   ["Zarūrath nụ āsi, safar mụ kạriv.", "If there is no need, do not travel.", "ज़रूरत न हो तो सफ़र मत कीजिए।"],
   ["Nērnụ brōnh pritshiv vati hund hāl.", "Before setting out, ask about the road.", "निकलने से पहले रास्ते का हाल पूछिए।"]]},
  {"h":["Gāmụkis bachāvas peṭh kari sarkār jā̃ch.", "The government will look into the protection of the village.", "गाँव के बचाव पर सरकार जाँच करेगी।"],"l":[
   ["Sarkāran dyut jā̃chuk hukum.", "The government ordered an inquiry.", "सरकार ने जाँच का हुक्म दिया।"],
   ["Lūkh chhi vanān zi shīnụ nish bachāvụch kạ̄m gạyi nụ shurū.", "People say that the work to protect them from snow never started.", "लोग कहते हैं कि बर्फ़ से बचाव का काम शुरू नहीं हुआ।"],
   ["Jangalātukʸ akh boḍ afsar āv panni jāyi pẹṭhụ haṭāvnụ.", "A senior forest officer was removed from his post.", "जंगल विभाग के एक बड़े अफ़सर को पद से हटाया गया।"],
   ["Sathan dọhan manz gatshi javāb yun.", "The answer must come in seven days.", "सात दिन में जवाब आना चाहिए।"]]},
  {"h":["Yūnivarsiṭī hụndʸ mulạ̄zim din akụ dọhụch tankhāh.", "University staff will give one day's pay.", "यूनिवर्सिटी के कर्मचारी एक दिन की तनख़्वाह देंगे।"],"l":[
   ["Yi pōnsụ gatshi Gurezikʸan kunban.", "This money will go to the families of Gurez.", "यह पैसा गुरेज़ के परिवारों को जाएगा।"],
   ["Yi chhe zarạ̄yatụch yūnivarsiṭī, SKUAST.", "This is the farming university, SKUAST.", "यह खेती की यूनिवर्सिटी, स्कास्ट है।"],
   ["Timav kọr mūdʸmụtʸan khạ̄trụ duā.", "They prayed for the dead.", "उन्होंने मरने वालों के लिए दुआ की।"]]},
  {"h":["Ḍal bachāvnuk mansūbụ.", "A plan to save Dal Lake.", "डल झील को बचाने की योजना।"],"l":[
   ["Sarkāran von adālatas manz zi mansūbụ chhu banān.", "The government said in court that a plan is being made.", "सरकार ने अदालत में कहा कि योजना बन रही है।"],
   ["Adālatan dyut tsōr haftụ vakhụt.", "The court gave four weeks' time.", "अदालत ने चार हफ़्ते का वक़्त दिया।"],
   ["Akʸ vakīlan vạnʸ 25 maslụ.", "A lawyer told of 25 problems.", "एक वकील ने 25 मसले बताए।"],
   ["Āb chhu gandụ gatshān tụ ḍalas nakhụ chhi makān banān.", "The water is getting dirty and buildings are coming up near the lake.", "पानी गंदा हो रहा है और झील के पास मकान बन रहे हैं।"],
   ["Jajav von, Ḍal chhu Kạshīri hund zuv.", "The judges said Dal is the life of Kashmir.", "जजों ने कहा, डल कश्मीर की जान है।"]]},
  {"h":["Krikaṭ: 20 khilạ̄ḍʸ āyi tsārnụ.", "Cricket: 20 players were chosen.", "क्रिकेट: 20 खिलाड़ी चुने गए।"],"l":[
   ["Yim karan Ranjī Ṭrāfī khạ̄trụ taiyārī.", "They will prepare for the Ranji Trophy.", "ये रणजी ट्रॉफ़ी की तैयारी करेंगे।"],
   ["Pāras Ḍogrā tụ Abdul Samad ti chhi yiman manz.", "Paras Dogra and Abdul Samad are also among them.", "पारस डोगरा और अब्दुल समद भी इनमें हैं।"],
   ["Tsōran khilạ̄ḍʸan hụnz sehath yiyi gọḍụ vuchhnụ.", "The health of four players will be checked first.", "चार खिलाड़ियों की सेहत पहले देखी जाएगी।"]]},
  {"h":["Fōnas peṭh frāḍas nish rōziv hōshyār.", "Be careful of cheating on the phone.", "फ़ोन पर ठगी से होशियार रहिए।"],"l":[
   ["2026 manz gạyi bankan peṭh 384 sāibar hamlụ.", "In 2026 there were 384 cyber attacks on banks.", "2026 में बैंकों पर 384 साइबर हमले हुए।"],
   ["Yi chhu 2025 khọtụ zyādụ, teli ạ̄sʸ 181.", "This is more than 2025, then there were 181.", "यह 2025 से ज़्यादा है, तब 181 थे।"],
   ["419 karōḍ rọpayi gạyi nuqsān.", "The loss was 419 crore rupees.", "419 करोड़ रुपये का नुक़सान हुआ।"],
   ["Yi von sarkāran Dilli manz.", "The government said this in Delhi.", "यह सरकार ने दिल्ली में बताया।"]]},
  {"h":["Shīn kyāzi chhu pahāḍụ pẹṭhụ vasān?", "Why does snow slide down a mountain?", "बर्फ़ पहाड़ से क्यों खिसकती है?"],"l":[
   ["Yi vuchh akʸ tahqīqan 2019 kis shīnas manz.", "A study of the 2019 snow looked at this.", "2019 की बर्फ़ पर एक खोज ने यह देखा।"],
   ["Yeti pahāḍ syọd thọd āsi, tati chhu zyādụ khatrụ.", "Where the mountain is steep and high, there is more danger.", "जहाँ पहाड़ सीधा ऊँचा हो, वहाँ ज़्यादा ख़तरा है।"],
   ["Tami vạri mūdʸ shīnụ sụ̄tʸ 17 lūkh.", "That year 17 people died because of snow.", "उस साल बर्फ़ से 17 लोगों की मौत हुई।"],
   ["Tahqīq chhu vanān zi pahāḍan peṭh gatshi zyādụ nazar thāvnʸ.", "The study says the mountains should be watched more.", "खोज कहती है कि पहाड़ों पर ज़्यादा नज़र रखनी चाहिए।"]]}
 ]};
