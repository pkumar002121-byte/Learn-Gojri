// The Kashmiri news that ships with the app. Replaced every morning.
// d = date, mp3 = [label, address] of the real Kashmiri radio bulletins of Akashvani Srinagar, yt = newest DD Kashir bulletin,
// src = newspapers the facts come from, stories = [{h:[Kashmiri, English, Hindi], l:[[Kashmiri, English, Hindi], ...]}]. The new words go in ksnewswords.js
const M='https://newsonair.gov.in/wp-content/uploads/2026/12/';
export const NEWS={
 d:'2027-01-01',
 mp3:[['Yesterday evening',M+'sri-kahsy-a1930.mp3'],['Midday news',M+'MIDDAY-KASHMIRI-1235.mp3'],['Morning news',M+'kash-920.mp3']],
 yt:'0-fejmJfSUY',
 src:[['Greater Kashmir','https://www.greaterkashmir.com/kashmir/'],['Kashmir Life','https://kashmirlife.net/']],
 "stories":[
  {"h":["Gurez manz pyav gāmas peṭh shīn, 31 lūkh mūdʸ.", "In Gurez snow fell on a village and 31 people died.", "गुरेज़ में एक गाँव पर बर्फ़ गिरी, 31 लोगों की मौत।"],"l":[
   ["Yi gām chhu Tulēl manz.", "This village is in Tulail.", "यह गाँव तुलैल में है।"],
   ["Shīnụ sụ̄tʸ gạyi kẽh garụ band.", "Some houses were buried by the snow.", "बर्फ़ से कुछ घर दब गए।"],
   ["25 lūkh chhi vunʸ ti lāpatā.", "25 people are still missing.", "25 लोग अभी भी लापता हैं।"],
   ["Suhail nāvuk akh shur drāv zindụ.", "A child named Suhail came out alive.", "सुहैल नाम का एक बच्चा ज़िंदा निकला।"],
   ["Pulīs, fauj tụ lūkh chhi timan tshānḍān.", "Police, army and people are searching for them.", "पुलिस, फ़ौज और लोग उन्हें ढूँढ रहे हैं।"]]},
  {"h":["Kẽtsan dọhan pyav nụ patāh.", "For some days nobody knew.", "कुछ दिन तक किसी को पता नहीं चला।"],"l":[
   ["Gāmas manz ōs nụ fōn chalān tụ vath ạ̄s band.", "The phone was not working in the village and the road was closed.", "गाँव में फ़ोन नहीं चल रहा था और रास्ता बंद था।"],
   ["Abdul Qayūm drāv paidal tụ kọrun afsaran fōn.", "Abdul Qayoom set out on foot and phoned the officers.", "अब्दुल क़य्यूम पैदल निकले और अफ़सरों को फ़ोन किया।"],
   ["Su chhu nakhụ akis gāmas manz rōzān.", "He lives in a village nearby.", "वे पास के एक गाँव में रहते हैं।"],
   ["Tami von zi ati chhu 15 fuṭ shīn.", "He said there are 15 feet of snow there.", "उन्होंने कहा कि वहाँ 15 फ़ुट बर्फ़ है।"]]},
  {"h":["Pulīs vạ̄tʸ gāmas manz paidal.", "The police reached the village on foot.", "पुलिस गाँव में पैदल पहुँची।"],"l":[
   ["Syaṭhāh shīn tụ kharāb vath ạ̄s.", "There was a lot of snow and the road was bad.", "बहुत बर्फ़ थी और रास्ता ख़राब था।"],
   ["Tim chhi zakhmiyan madath karān.", "They are helping the injured.", "वे घायलों की मदद कर रहे हैं।"],
   ["Gāmukʸ lūkh ti chhi timan sụ̄tʸ kạ̄m karān.", "The village people are also working with them.", "गाँव के लोग भी उनके साथ काम कर रहे हैं।"]]},
  {"h":["Gurez pẹṭhụ āyi 76 kunbụ mahfūz jāyan vātnāvnụ.", "76 families of Gurez were taken to safe places.", "गुरेज़ के 76 परिवार सुरक्षित जगह पहुँचाए गए।"],"l":[
   ["Yim ạ̄sʸ khatarnākh jāyan peṭh rōzān.", "They were living in dangerous places.", "ये ख़तरनाक जगहों पर रहते थे।"],
   ["41 kunbụ chhi Dāvar pẹṭhụ.", "41 families are from Dawar.", "41 परिवार दावर से हैं।"],
   ["Pulīs gạyi prath garas tām.", "The police went to every house.", "पुलिस हर घर तक गई।"],
   ["Timav lyūkh bēmāran hund nāv tụ fōn nambar.", "They wrote down the names and phone numbers of the sick.", "उन्होंने बीमारों के नाम और फ़ोन नंबर लिखे।"]]},
  {"h":["Gurezikʸ lūkh drāyi Srīnagras manz vati peṭh.", "People of Gurez came out on the road in Srinagar.", "गुरेज़ के लोग श्रीनगर में सड़क पर निकले।"],"l":[
   ["Timav von, jaldī bachạ̄viv sạ̄nʸ lūkh.", "They said, save our people quickly.", "उन्होंने कहा, हमारे लोगों को जल्दी बचाइए।"],
   ["Timav mọng helikōpṭar tụ khyon chyon.", "They asked for helicopters, food and drink.", "उन्होंने हेलीकॉप्टर और खाना पीना माँगा।"],
   ["Kẽtsan gāman hụnz vath chhe vunʸ ti band.", "The road to some villages is still closed.", "कुछ गाँवों का रास्ता अभी भी बंद है।"],
   ["Timan chhe panunʸan hụnz fikir.", "They are worried for their own people.", "उन्हें अपनों की फ़िक्र है।"]]},
  {"h":["Bārāmulāhas manz chhu shīn vasnuk boḍ khatrụ.", "In Baramulla there is a great danger of snow slides.", "बारामूला में बर्फ़ खिसकने का बड़ा ख़तरा है।"],"l":[
   ["2200 mīṭar khọtụ thạdʸan jāyan mụ gạtshiv.", "Do not go to places higher than 2,200 metres.", "2200 मीटर से ऊँची जगहों पर मत जाइए।"],
   ["Yi hukum chhu 2 janvarī shāman 5 baji tām.", "This order is until 5 in the evening on 2 January.", "यह हुक्म 2 जनवरी शाम 5 बजे तक है।"],
   ["Pahāḍas nish rōzan vạ̄lʸ pazan mahfūz jāyi gatshụnʸ.", "Those who live near the mountain should go to a safe place.", "पहाड़ के पास रहने वालों को सुरक्षित जगह जाना चाहिए।"],
   ["Shīnas peṭh gindun chhu ati band.", "Playing sports on the snow is stopped there.", "वहाँ बर्फ़ पर खेलना बंद है।"]]},
  {"h":["Srīnagruk boḍ haspatāl chhu taiyār.", "The big hospital of Srinagar is ready.", "श्रीनगर का बड़ा अस्पताल तैयार है।"],"l":[
   ["SKIMS haspatālan banāvi tre ṭīmụ.", "The SKIMS hospital made three teams.", "स्किम्स अस्पताल ने तीन टीमें बनाईं।"],
   ["Yim karan Gurezikʸan zakhmiyan hund ilāj.", "They will treat the injured of Gurez.", "ये गुरेज़ के घायलों का इलाज करेंगी।"],
   ["Helikōpṭar hekan haspatālas nish vạsith.", "Helicopters can land near the hospital.", "हेलीकॉप्टर अस्पताल के पास उतर सकते हैं।"],
   ["Ḍākṭaran chhu vanụ āmut, taiyār rōziv.", "The doctors have been told, stay ready.", "डॉक्टरों से कहा गया है, तैयार रहिए।"]]},
  {"h":["Gulmargas manz rūd nụ navyuk jashnụ.", "There was no New Year celebration in Gulmarg.", "गुलमर्ग में नए साल का जश्न नहीं हुआ।"],"l":[
   ["Vajah chhe Gurezuk gam.", "The reason is the sorrow of Gurez.", "वजह गुरेज़ का ग़म है।"],
   ["Yi von asamblī mimbar Fārūq Ahmad Shāhan.", "The assembly member Farooq Ahmad Shah said this.", "यह विधायक फ़ारूक़ अहमद शाह ने बताया।"],
   ["Az rōzan shīnas peṭh gindnukʸ muqābalụ.", "Today there will be contests of sports on the snow.", "आज बर्फ़ के खेलों के मुक़ाबले होंगे।"]]},
  {"h":["Baḍʸ faujī afsar āv Kạshīri.", "A senior army officer came to Kashmir.", "बड़े फ़ौजी अफ़सर कश्मीर आए।"],"l":[
   ["Pratīk Sharmāhan vuchh madathụch kạ̄m.", "Pratik Sharma looked at the relief work.", "प्रतीक शर्मा ने मदद का काम देखा।"],
   ["Su gav Kupwārụ ti.", "He went to Kupwara too.", "वे कुपवाड़ा भी गए।"],
   ["Tami von faujas, lūkan kạriv pūrụ madath.", "He told the army, give people full help.", "उन्होंने फ़ौज से कहा, लोगों की पूरी मदद कीजिए।"]]},
  {"h":["Sōnamargas manz rūz sārivụy khọtụ zyādụ tụr.", "Sonamarg stayed the coldest.", "सोनमर्ग में सबसे ज़्यादा ठंड रही।"],"l":[
   ["Ati ōs harārat manfī 13 ḍigrī.", "The temperature there was minus 13 degrees.", "वहाँ तापमान शून्य से 13 डिग्री नीचे था।"],
   ["Srīnagras manz ōs yi manfī 4.", "In Srinagar it was minus 4.", "श्रीनगर में यह शून्य से 4 नीचे था।"],
   ["Gulmargas manz ōs manfī 9.9.", "In Gulmarg it was minus 9.9.", "गुलमर्ग में शून्य से 9.9 नीचे था।"],
   ["Yi chhu Chillay Kalān, tsatjih dọh sakh tụr.", "This is Chillai Kalan, forty days of hard cold.", "यह चिल्लाई कलाँ है, चालीस दिन की कड़ी ठंड।"]]},
  {"h":["Gạ̄ḍʸan hund ṭēks diyiv treyan dọhan manz.", "Pay the vehicle tax within three days.", "गाड़ियों का टैक्स तीन दिन में दीजिए।"],"l":[
   ["Yi hukum kor 30 disambar gạ̄ḍʸan hụndi daftaran.", "The vehicle office gave this order on 30 December.", "यह हुक्म 30 दिसंबर को गाड़ियों के दफ़्तर ने दिया।"],
   ["Prạ̄nʸ jurmānụ ti chhu dyun.", "Old fines must be paid too.", "पुराने जुर्माने भी देने हैं।"],
   ["Yus nụ diyi, tasụnz gạ̄ḍʸ heki band gạtshith.", "The vehicle of anyone who does not pay can be stopped.", "जो नहीं देगा, उसकी गाड़ी बंद हो सकती है।"]]},
  {"h":["Dakhnụ Kạshīri manz chhe zaraī zamīn kam gatshān.", "In south Kashmir the farm land is getting less.", "दक्षिण कश्मीर में खेती की ज़मीन कम हो रही है।"],"l":[
   ["Vọnʸ chhi lūkh zyādụ tsụ̄ṭhʸ bāg lāgān.", "Now people plant more apple orchards.", "अब लोग ज़्यादा सेब के बाग़ लगाते हैं।"],
   ["Bāgan manz chhu zyādụ fạ̄yidụ.", "There is more profit in orchards.", "बाग़ों में ज़्यादा फ़ायदा है।"],
   ["Garụ tụ saḍkụ ti chhi zyādụ gạ̄mụtsụ.", "Houses and roads have also increased.", "घर और सड़कें भी ज़्यादा हो गई हैं।"],
   ["Yi chhu Kạshīr Yūnivarsiṭī hund akh tahqīq vanān.", "A study of Kashmir University says this.", "कश्मीर यूनिवर्सिटी की एक खोज यह बताती है।"]]}
 ]};
