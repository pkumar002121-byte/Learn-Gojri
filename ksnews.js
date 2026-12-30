// The Kashmiri news that ships with the app. Replaced every morning.
// d = date, mp3 = [label, address] of the real Kashmiri radio bulletins of Akashvani Srinagar, yt = newest DD Kashir bulletin,
// src = newspapers the facts come from, stories = [{h:[Kashmiri, English, Hindi], l:[[Kashmiri, English, Hindi], ...]}]. The new words go in ksnewswords.js
const M='https://newsonair.gov.in/wp-content/uploads/2026/12/';
export const NEWS={
 d:'2026-12-30',
 mp3:[['Midday news',M+'midday-kashmiri-news.mp3'],['Morning news',M+'MORNING-KASHMIRI-1.mp3'],['Yesterday evening',M+'ksir-1930.mp3']],
 yt:'KkvrbtFLSLY',
 src:[['Greater Kashmir','https://www.greaterkashmir.com/kashmir/'],['Kashmir Life','https://kashmirlife.net/'],['WebIndia123','https://www.webindia123.com/']],
 stories:[
  {h:['Kạshīri manz chhe sakh tụr.','It is bitterly cold in Kashmir.','कश्मीर में कड़ी सर्दी है।'],l:[
   ['Srīnagras manz ōs darjụ harārat manfī 8.3 ḍigrī.','In Srinagar the temperature was minus 8.3 degrees.','श्रीनगर में तापमान शून्य से 8.3 डिग्री नीचे था।'],
   ['Pahalgāmas tụ Gulmargas manz ōs yi manfī 13 ḍigrī.','In Pahalgam and Gulmarg it was minus 13 degrees.','पहलगाम और गुलमर्ग में यह शून्य से 13 डिग्री नीचे था।'],
   ['Pahalgāmas manz ōs yi akh dọh brōnh manfī 4.4.','One day earlier it was minus 4.4 in Pahalgam.','एक दिन पहले पहलगाम में यह शून्य से 4.4 नीचे था।'],
   ['Yi ōs vandụk sārivụy khọtụ sakh subuh.','It was the hardest morning of this winter.','यह इस सर्दी की सबसे कड़ी सुबह थी।'],
   ['Nalkan manz ti gav āb yakh.','The water froze even in the taps.','नलों में भी पानी जम गया।']]},
  {h:['Ḍalas peṭh mụ pạkiv, yakh chhu kamzōr.','Do not walk on Dal Lake, the ice is weak.','डल झील पर मत चलिए, बर्फ़ कमज़ोर है।'],l:[
   ['Tụri sụ̄tʸ chhu Ḍalas tụ Nagīnas manz kuni kuni jāyi āb yakh gōmut.','In the cold, the water of Dal and Nigeen has frozen in some places.','ठंड से डल और नगीन में कहीं कहीं पानी जम गया है।'],
   ['Mahkamụ chhu vanān zi yakhas peṭh pakun chhu khatarnākh.','The lake department says that walking on the ice is dangerous.','झील का विभाग कहता है कि बर्फ़ पर चलना ख़तरनाक है।'],
   ['Tasvīri khạ̄trụ ti mụ gạtshiv yakhas peṭh.','Do not go on the ice even for a photo.','फ़ोटो के लिए भी बर्फ़ पर मत जाइए।'],
   ['Yakhas peṭh mụ tạ̄viv kani.','Do not throw stones on the ice.','बर्फ़ पर पत्थर मत फेंकिए।'],
   ['Shurʸ thạ̄viv Ḍalas nish dūr.','Keep children away from the lake.','बच्चों को झील से दूर रखिए।'],
   ['Shikārụ vālʸan ti pazi hōshyār rōzun.','The shikara men should also stay careful.','शिकारे वालों को भी होशियार रहना चाहिए।']]},
  {h:['3 janvarī peyi rūd tụ shīn.','Rain and snow will fall on 3 January.','3 जनवरी को बारिश और बर्फ़ होगी।'],l:[
   ['Mūsmuk mahkamụ chhu vanān zi vāryāhan jāyan peyi rūd yā shīn.','The weather department says that rain or snow will fall in many places.','मौसम विभाग कहता है कि बहुत जगह बारिश या बर्फ़ होगी।'],
   ['Vāryāhan alāqan manz heki 3 pẹṭhụ 8 inch tām shīn pyath.','In many areas 3 to 8 inches of snow may fall.','बहुत इलाक़ों में 3 से 8 इंच तक बर्फ़ गिर सकती है।'],
   ['Kẽtsan pahāḍan peṭh peyi zyādụ shīn.','On some mountains more snow will fall.','कुछ पहाड़ों पर ज़्यादा बर्फ़ गिरेगी।'],
   ['Tami brōnh rōzi mūsam khọshk, magar tụr rōzi sakh.','Before that the weather will stay dry, but the cold will be hard.','उससे पहले मौसम सूखा रहेगा, पर ठंड कड़ी रहेगी।'],
   ['Pahāḍan peṭh chhu shīn vasnuk khatrụ.','On the mountains there is a danger of snow slides.','पहाड़ों पर बर्फ़ खिसकने का ख़तरा है।'],
   ['Safras peṭh nēranụ brōnh prịtshiv vati hund hāl.','Before you set off on a journey, ask about the state of the road.','सफ़र पर निकलने से पहले रास्ते का हाल पूछिए।']]},
  {h:['Gulmargas manz gạyi gonḍōlā beyi shurū.','The gondola has started again in Gulmarg.','गुलमर्ग में गोंडोला फिर शुरू हो गया।'],l:[
   ['25 disambar āyi yi shīnụ sụ̄tʸ band karnụ.','It was closed on 25 December because of the snow.','25 दिसंबर को इसे बर्फ़ की वजह से बंद किया गया था।'],
   ['Vọnʸ chhu goḍnyuk hisụ chalān.','Now the first part is running.','अब पहला हिस्सा चल रहा है।'],
   ['Dọyum hisụ, yus thọd pahāḍas peṭh gatshān chhu, chhu az ti band.','The second part, which goes high up the mountain, is still closed.','दूसरा हिस्सा, जो ऊँचे पहाड़ पर जाता है, आज भी बंद है।'],
   ['Helikōpṭar ti chhu beyi chalān.','The helicopter is flying again too.','हेलीकॉप्टर भी फिर से चल रहा है।']]},
  {h:['Srīnagrụ pẹṭhụ nēran nụ rātas jahāz.','Planes will not leave Srinagar at night.','श्रीनगर से रात को जहाज़ नहीं उड़ेंगे।'],l:[
   ['Hạvạ̄yī aḍas peṭh chhu vunʸ ti kuni kuni shīn.','There is still snow in places at the airport.','हवाई अड्डे पर अभी भी कहीं कहीं बर्फ़ है।'],
   ['Shīnụ kinʸ chhe nụ jahāzụ vati hụnzụ batʸụ bōznụ yivān.','Because of the snow the lights of the runway cannot be seen.','बर्फ़ की वजह से रनवे की बत्तियाँ दिखाई नहीं देतीं।'],
   ['Dọhas nēran jahāz, agar mūsam ṭhīkh āsi.','By day planes will leave if the weather is fine.','दिन में जहाज़ उड़ेंगे, अगर मौसम ठीक हो।'],
   ['Az āyi pā̃tsh parvāzụ mansūkh karnụ.','Today five flights were cancelled.','आज पाँच उड़ानें रद्द की गईं।'],
   ['Dilli khạ̄trụ āyi tre nạvi parvāzụ thāvnụ.','Three new flights were put on for Delhi.','दिल्ली के लिए तीन नई उड़ानें रखी गईं।'],
   ['Garụ nēranụ brōnh prịtshiv kampaniyi.','Ask the airline before you leave home.','घर से निकलने से पहले कंपनी से पूछिए।']]},
  {h:['Kupwārụ manz rūz nụ bijlī, bēmār vạ̄tʸ haspatāl.','There was no electricity in Kupwara, and sick people went to hospital.','कुपवाड़ा में बिजली नहीं रही, बीमार अस्पताल पहुँचे।'],l:[
   ['Yiman shāhạch bēmạ̄rī chhe, tim chhi garas manz mashīnụ sụ̄tʸ shāh khārān.','People with a breathing illness breathe at home with a machine.','जिन्हें साँस की बीमारी है, वे घर में मशीन से साँस लेते हैं।'],
   ['Bijlī varạ̄y chhe nụ mashīn chalān.','Without electricity the machine does not run.','बिजली के बिना मशीन नहीं चलती।'],
   ['Pā̃tshan dọhan manz vạ̄tʸ 200 khọtụ zyādụ bēmār haspatāl.','In five days more than 200 patients reached hospital.','पाँच दिनों में 200 से ज़्यादा बीमार अस्पताल पहुँचे।'],
   ['Ḍākṭaran von zi timan chhu āksījan dinụ yivān.','The doctors said that they are being given oxygen.','डॉक्टरों ने कहा कि उन्हें ऑक्सीजन दी जा रही है।'],
   ['Handwārụk Tāriq Ahmad chhu vanān, myạ̄nʸ mạ̄j chhe treyan dọhan haspatālas manz.','Tariq Ahmad of Handwara says his mother has been in hospital for three days.','हंदवाड़ा के तारिक़ अहमद कहते हैं कि मेरी माँ तीन दिन से अस्पताल में है।'],
   ['Pulīsan kạr timan madath.','The police helped them.','पुलिस ने उनकी मदद की।']]},
  {h:['Mehbūbā Muftiyan mọng hausbōṭ vālʸan khạ̄trụ madath.','Mehbooba Mufti asked for help for the houseboat owners.','महबूबा मुफ़्ती ने हाउसबोट वालों के लिए मदद माँगी।'],l:[
   ['Nāras manz dạdʸ kẽh hausbōṭ.','Some houseboats burned in a fire.','आग में कुछ हाउसबोट जल गए।'],
   ['Vāryāh lūkh chhi sakh tụri manz rishtụdāran nish rōzān.','Many people are living with relatives in the hard cold.','बहुत लोग कड़ी ठंड में रिश्तेदारों के पास रह रहे हैं।'],
   ['Tami von, sarkāras pazi timan mufth lakạr tụ ṭēnṭ dyun.','She said the government should give them free wood and tents.','उन्होंने कहा, सरकार को उन्हें मुफ़्त लकड़ी और टेंट देने चाहिए।'],
   ['Timan pazi sahal qarzụ ti mēlun.','They should also get easy loans.','उन्हें आसान क़र्ज़ भी मिलना चाहिए।'],
   ['Tim hekan khạ̄lī sarkạ̄rī makānan manz rūzith.','They could live in empty government buildings.','वे ख़ाली सरकारी मकानों में रह सकते हैं।'],
   ['Yimav lūkav ạ̄s shīnas manz sayāhan panụnʸ jāy dịtsmụts.','These people had given tourists their own place in the snow.','इन लोगों ने बर्फ़ में सैलानियों को अपनी जगह दी थी।']]},
  {h:['Bārāmulāhas myūl āb bachāvnụ khạ̄trụ inām.','Baramulla got an award for saving water.','बारामूला को पानी बचाने के लिए इनाम मिला।'],l:[
   ['Yi qōmī inām dyut sadar Draupadī Murmuvan.','President Droupadi Murmu gave this national award.','यह राष्ट्रीय इनाम राष्ट्रपति द्रौपदी मुर्मू ने दिया।'],
   ['Yi āv Dilli manz dinụ.','It was given in Delhi.','यह दिल्ली में दिया गया।'],
   ['Pahạ̄ḍī alāqan manz āv Bārāmulāh treyimis nambaras peṭh.','Among the hill areas Baramulla came third.','पहाड़ी इलाक़ों में बारामूला तीसरे नंबर पर आया।'],
   ['Jammu tụ Kạshīri manz myūl yi sirif Bārāmulāhas.','In Jammu and Kashmir only Baramulla got it.','जम्मू कश्मीर में यह सिर्फ़ बारामूला को मिला।'],
   ['Ati chhi lūkh rūdụk āb jamah karān.','People there collect rain water.','वहाँ लोग बारिश का पानी जमा करते हैं।']]},
  {h:['Vọnʸ chhi kam lọkụṭʸ shurʸ marān.','Fewer small children die now.','अब कम छोटे बच्चों की मौत होती है।'],l:[
   ['Yi khabar chhe Jammu tụ Kạshīri hụnz.','This news is about Jammu and Kashmir.','यह ख़बर जम्मू कश्मीर की है।'],
   ['2019 manz ạ̄sʸ prath sāsas manz 20 shurʸ marān.','In 2019, 20 children in every thousand died.','2019 में हर हज़ार में 20 बच्चों की मौत होती थी।'],
   ['2024 manz gạyi yim kam tụ rūdʸ 14.','In 2024 this went down to 14.','2024 में ये घट कर 14 रह गए।'],
   ['Pūrụ mulkas manz chhi yim 24.','In the whole country it is 24.','पूरे देश में ये 24 हैं।'],
   ['Yi von sihatụchi vazīr Anupriyā Paṭēlan.','The health minister Anupriya Patel said this.','यह स्वास्थ्य राज्य मंत्री अनुप्रिया पटेल ने बताया।']]},
  {h:['Treyan vạrʸan manz gạyi 40 lachh khọtụ zyādụ kēnsar ṭēsṭ.','More than 4 million cancer tests were done in three years.','तीन साल में 40 लाख से ज़्यादा कैंसर टेस्ट हुए।'],l:[
   ['Yim ṭēsṭ gạyi Jammu tụ Kạshīri manz.','These tests were done in Jammu and Kashmir.','ये टेस्ट जम्मू कश्मीर में हुए।'],
   ['Yim chhi 30 vạrʸ tụ tami khọtụ baḍʸan lūkan khạ̄trụ.','They are for people of 30 years and older.','ये 30 साल और उससे बड़े लोगों के लिए हैं।'],
   ['Agar shakh āsi, bēmār chhu baḍis haspatālas sōznụ yivān.','If there is a doubt, the patient is sent to a big hospital.','अगर शक हो, तो बीमार को बड़े अस्पताल भेजा जाता है।'],
   ['Yi von vazīr Pratāprāv Jādhavan.','The minister Prataprao Jadhav said this.','यह मंत्री प्रतापराव जाधव ने बताया।']]},
  {h:['Trālụk prōn asamblī mimbar Ghulām Nabī Nāyik guzryōv.','Ghulam Nabi Naik, once the assembly member for Tral, has died.','त्राल के पुराने विधायक ग़ुलाम नबी नाइक का इंतक़ाल हो गया।'],l:[
   ['Su ōs brōnh boḍ sarkạ̄rī afsar.','Before that he was a high government officer.','वे पहले बड़े सरकारी अफ़सर थे।'],
   ['1987 manz zyūn tạmʸ Trālụ pẹṭhụ ilekshan.','In 1987 he won the election from Tral.','1987 में उन्होंने त्राल से चुनाव जीता।'],
   ['Tasund gām chhu Dādsar.','His village is Dadsara.','उनका गाँव दादसर है।'],
   ['Patụ ōs su Srīnagras manz rōzān.','Later he lived in Srinagar.','बाद में वे श्रीनगर में रहते थे।']]},
  {h:['Pulīsan hẹts Kulgāmas manz akis garas talāshī.','The police searched a house in Kulgam.','पुलिस ने कुलगाम में एक घर की तलाशी ली।'],l:[
   ['Yi garụ chhu Yārīpōrụ manz.','The house is in Yaripora.','यह घर यारीपोरा में है।'],
   ['Afsar chhi vanān zi yi chhu 2023 hund kēs.','Officers say that this is a case of 2023.','अफ़सर कहते हैं कि यह 2023 का मामला है।'],
   ['Zyādụ kẽh vonukh nụ vunʸ.','They have not said much more yet.','अभी उन्होंने ज़्यादा कुछ नहीं बताया।']]}
 ]};
