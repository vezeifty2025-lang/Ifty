import json
R={}
R['dub']=dict(kw='DUB',lines=[
("[curious] एक रील, दो भाषाएँ। हिंदी बोलो, और दूसरी भाषा वाले भी सुनें।","Ek reel, do bhashayein. Hindi bolo, aur doosri bhasha wale bhi sunein."),
("[whispers] कैसे? आख़िर तक रुको, एक ज़रूरी बात भी बताऊँगा।","Kaise? Aakhir tak ruko, ek zaroori baat bhi bataunga."),
("[friendly] मेटा ने बताया है कि इंस्टाग्राम रील्स के लिए, मेटा एआई ट्रांसलेशन फीचर है।","Meta ne bataya hai ki Instagram Reels ke liye, Meta AI translation feature hai."),
("ये तुम्हारी रील को दूसरी भाषा में डब कर सकता है, और आवाज़ का टोन भी रख सकता है।","Ye tumhari reel ko doosri bhasha mein dub kar sakta hai, aur awaaz ka tone bhi rakh sakta hai."),
("शुरू में हिंदी, इंग्लिश, स्पैनिश और पुर्तगाली थीं। बाद में बंगाली, तमिल, तेलुगु, मराठी और कन्नड़ भी जुड़ीं।","Shuru mein Hindi, English, Spanish aur Portuguese thin. Baad mein Bengali, Tamil, Telugu, Marathi aur Kannada bhi judin."),
("देखने वाले को, ट्रांसलेटेड विद मेटा एआई, का लेबल दिखता है, और वो ट्रांसलेशन बंद भी कर सकता है।","Dekhne wale ko, Translated with Meta AI, ka label dikhta hai, aur wo translation band bhi kar sakta hai."),
("[conspiratorial] ज़रूरी बात। ये फीचर हर देश और हर अकाउंट में एक जैसा नहीं होता। अपने ऐप में चेक करो।","Zaroori baat. Ye feature har desh aur har account mein ek jaisa nahi hota. Apne app mein check karo."),
("और इससे व्यूज़ की कोई गारंटी नहीं है। ये बस नए ऑडियंस तक पहुँचने का एक मौका है।","Aur isse views ki koi guarantee nahi hai. Ye bas naye audience tak pahunchne ka ek mauka hai."),
("[friendly] अगली रील अपलोड करते समय, ट्रांसलेशन का ऑप्शन ढूँढो, और देखो तुम्हारे ऐप में है या नहीं।","Agli reel upload karte samay, translation ka option dhoondo, aur dekho tumhare app mein hai ya nahi."),
("[cheerful] डब चेकलिस्ट चाहिए? कमेंट में लिखो DUB, और फॉलो कर लो।","Dub checklist chahiye? Comment mein likho DUB, aur follow kar lo."),
("ये रील उस दोस्त को भेजो, जिसके दर्शक दूसरी भाषा वाले हैं।","Ye reel us dost ko bhejo, jiske darshak doosri bhasha wale hain."),
])
R['edits']=dict(kw='EDITS',lines=[
("[excited] रील एडिट करो, बिना वॉटरमार्क, और बिना एक भी रुपया दिए।","Reel edit karo, bina watermark, aur bina ek bhi rupaya diye."),
("[whispers] इंस्टाग्राम का अपना ऐप है। आख़िर में बताता हूँ, क्या ध्यान रखना है।","Instagram ka apna app hai. Aakhir mein bataata hoon, kya dhyan rakhna hai."),
("[friendly] इसका नाम है एडिट्स। इंस्टाग्राम ने इसे अप्रैल दो हज़ार पच्चीस में लॉन्च किया था।","Iska naam hai Edits. Instagram ne ise April 2025 mein launch kiya tha."),
("ये आईफोन और एंड्रॉइड, दोनों पर फ्री है, और इंस्टाग्राम अकाउंट से साइन इन होता है।","Ye iPhone aur Android, dono par free hai, aur Instagram account se sign in hota hai."),
("इसमें वॉटरमार्क के बिना एक्सपोर्ट मिलता है, फ्रेम के हिसाब से टाइमलाइन, और कटआउट्स भी हैं।","Isme watermark ke bina export milta hai, frame ke hisaab se timeline, aur cutouts bhi hain."),
("ट्रेंडिंग ऑडियो की फीड है, और अपनी रील का परफॉर्मेंस इनसाइट्स भी दिखते हैं।","Trending audio ki feed hai, aur apni reel ka performance insights bhi dikhte hain."),
("[conspiratorial] पर ध्यान रखना। लॉन्च के वक़्त कुछ फीचर्स सिर्फ़ आने वाले थे। जो तुम्हारे ऐप में न दिखे, उसे गिनो मत।","Par dhyan rakhna. Launch ke waqt kuch features sirf aane wale the. Jo tumhare app mein na dikhe, use gino mat."),
("और एडिट्स में बनाने से व्यूज़ की कोई गारंटी नहीं है। ये बस एक फ्री टूल है।","Aur Edits mein banane se views ki koi guarantee nahi hai. Ye bas ek free tool hai."),
("[friendly] आज ऐप डाउनलोड करो, और अपनी अगली रील इसी में एडिट करके एक्सपोर्ट करो।","Aaj app download karo, aur apni agli reel isi mein edit karke export karo."),
("[cheerful] एडिट्स का गाइड चाहिए? कमेंट में लिखो EDITS, और फॉलो कर लो।","Edits ka guide chahiye? Comment mein likho EDITS, aur follow kar lo."),
("ये रील अपने उस दोस्त को भेजो, जो फोन पर रील एडिट करता है।","Ye reel apne us dost ko bhejo, jo phone par reel edit karta hai."),
])
R['font']=dict(kw='FONT',lines=[
("[curious] रील में हिंदी टेक्स्ट अच्छा नहीं दिखता? अब इसका हल है।","Reel mein Hindi text achha nahi dikhta? Ab iska hal hai."),
("[whispers] तीन स्टेप में बताता हूँ, आख़िर तक रुको।","Teen step mein bataata hoon, aakhir tak ruko."),
("[friendly] मेटा ने नवंबर दो हज़ार पच्चीस में बताया, कि एडिट्स में अब देवनागरी फॉन्ट्स आ रहे हैं।","Meta ne November 2025 mein bataya, ki Edits mein ab Devanagari fonts aa rahe hain."),
("ये एंड्रॉइड पर रोलआउट हुए हैं, तो तुम्हारे फोन पर दिखने में वक़्त लग सकता है।","Ye Android par rollout hue hain, to tumhare phone par dikhne mein waqt lag sakta hai."),
("स्टेप वन। एडिट्स में अपनी रील खोलो, और टेक्स्ट पर टैप करो।","Step one. Edits mein apni reel kholo, aur Text par tap karo."),
("स्टेप टू। A a वाले आइकन पर जाओ।","Step two. Aa wale icon par jao."),
("स्टेप थ्री। अगर फोन की भाषा देवनागरी है, तो फॉन्ट्स अपने आप दिखेंगे। वरना ऑल फॉन्ट्स टैब को नीचे खींचो, और भाषा से फिल्टर करो।","Step three. Agar phone ki bhasha Devanagari hai, to fonts apne aap dikhenge. Warna All fonts tab ko neeche kheencho, aur language se filter karo."),
("[conspiratorial] पर फॉन्ट सुंदर हो, तब भी स्क्रीन का बड़ा हिस्सा मत ढको। वीडियो दिखना चाहिए।","Par font sundar ho, tab bhi screen ka bada hissa mat dhako. Video dikhna chahiye."),
("[friendly] आज अपनी रील के हुक का टेक्स्ट, हिंदी फॉन्ट में लिखकर देखो।","Aaj apni reel ke hook ka text, Hindi font mein likhkar dekho."),
("[cheerful] फॉन्ट लिस्ट चाहिए? कमेंट में लिखो FONT, और फॉलो कर लो।","Font list chahiye? Comment mein likho FONT, aur follow kar lo."),
("ये रील अपने उस दोस्त को भेजो, जो हिंदी में रील बनाता है।","Ye reel apne us dost ko bhejo, jo Hindi mein reel banata hai."),
])
R['repost']=dict(kw='REPOST',lines=[
("[curious] दूसरों की रील डाउनलोड करके डालते हो? इसका सही तरीका ये है।","Doosron ki reel download karke dalte ho? Iska sahi tareeka ye hai."),
("[whispers] क्रेडिट के साथ, और आख़िर में एक सावधानी भी बताता हूँ।","Credit ke saath, aur aakhir mein ek saavdhani bhi bataata hoon."),
("[friendly] इंस्टाग्राम में अब रिपोस्ट का बटन है। मेटा ने इसकी घोषणा अगस्त दो हज़ार पच्चीस में की थी।","Instagram mein ab Repost ka button hai. Meta ne iski ghoshna August 2025 mein ki thi."),
("तुम पब्लिक रील्स और पोस्ट्स को रिपोस्ट कर सकते हो।","Tum public reels aur posts ko repost kar sakte ho."),
("रिपोस्ट तुम्हारे फॉलोअर्स और दोस्तों की फीड में दिखता है, और प्रोफाइल के अलग टैब में भी।","Repost tumhare followers aur doston ki feed mein dikhta hai, aur profile ke alag tab mein bhi."),
("क्रेडिट ओरिजिनल पोस्ट करने वाले को जाता है, और थॉट बबल से तुम एक नोट भी जोड़ सकते हो।","Credit original post karne wale ko jaata hai, aur thought bubble se tum ek note bhi jod sakte ho."),
("[conspiratorial] मेटा के हिसाब से इससे क्रिएटर्स नए लोगों तक पहुँच सकते हैं। सकते हैं, गारंटी नहीं।","Meta ke hisaab se isse creators naye logon tak pahunch sakte hain. Sakte hain, guarantee nahi."),
("[friendly] सावधानी ये है। रिपोस्ट के भरोसे मत रहो, अपनी ओरिजिनल रील्स बनाना जारी रखो।","Saavdhani ye hai. Repost ke bharose mat raho, apni original reels banana jaari rakho."),
("आज एक अच्छी रील रिपोस्ट करो, और नोट में लिखो कि वो तुम्हें क्यों पसंद आई।","Aaj ek achhi reel repost karo, aur note mein likho ki wo tumhe kyun pasand aayi."),
("[cheerful] रिपोस्ट चेकलिस्ट चाहिए? कमेंट में लिखो REPOST, और फॉलो कर लो।","Repost checklist chahiye? Comment mein likho REPOST, aur follow kar lo."),
("ये रील उस दोस्त को भेजो, जो हमेशा दूसरों की रील डाउनलोड करता है।","Ye reel us dost ko bhejo, jo hamesha doosron ki reel download karta hai."),
])
R['friends']=dict(kw='FRIENDS',lines=[
("[curious] तुम्हारे दोस्त इंस्टाग्राम पर क्या देख रहे हैं? रील्स में इसका एक टैब है।","Tumhare dost Instagram par kya dekh rahe hain? Reels mein iska ek tab hai."),
("[whispers] क्रिएटर के लिए इसका क्या मतलब है, आख़िर में बताता हूँ।","Creator ke liye iska kya matlab hai, aakhir mein bataata hoon."),
("[friendly] मेटा के हिसाब से, रील्स में ऊपर फ्रेंड्स टैब आया है।","Meta ke hisaab se, Reels mein upar Friends tab aaya hai."),
("इसमें वो पब्लिक कंटेंट दिखता है, जिससे तुम्हारे दोस्तों ने इंटरैक्ट किया है।","Isme wo public content dikhta hai, jisse tumhare doston ne interact kiya hai."),
("और जिनके साथ तुमने ब्लेंड शुरू किया है, उनके सुझाव भी इसमें आते हैं।","Aur jinke saath tumne Blend shuru kiya hai, unke sujhav bhi isme aate hain."),
("प्राइवेसी के लिए, तुम रील्स पर अपने लाइक्स और कमेंट्स छिपा सकते हो, और किसी की एक्टिविटी म्यूट भी कर सकते हो।","Privacy ke liye, tum reels par apne likes aur comments chhipa sakte ho, aur kisi ki activity mute bhi kar sakte ho."),
("[conspiratorial] ये फीचर हर देश में एक जैसा नहीं होता। अपने ऐप में चेक करो।","Ye feature har desh mein ek jaisa nahi hota. Apne app mein check karo."),
("क्रिएटर के लिए मतलब ये है। जिस रील से दोस्त जुड़ते हैं, वो वहाँ दिख सकती है। सकती है, गारंटी नहीं।","Creator ke liye matlab ye hai. Jis reel se dost jud te hain, wo wahan dikh sakti hai. Sakti hai, guarantee nahi."),
("[friendly] तो ऐसी रील बनाओ, जिसे कोई दोस्त को भेजना चाहे, या उस पर कमेंट करना चाहे।","To aisi reel banao, jise koi dost ko bhejna chahe, ya us par comment karna chahe."),
("[cheerful] फ्रेंड्स टैब का गाइड चाहिए? कमेंट में लिखो FRIENDS, और फॉलो कर लो।","Friends tab ka guide chahiye? Comment mein likho FRIENDS, aur follow kar lo."),
("ये रील अपने उस दोस्त को भेजो, जिसके साथ तुम रील्स शेयर करते हो।","Ye reel apne us dost ko bhejo, jiske saath tum reels share karte ho."),
])
R['sched']=dict(kw='SCHEDULE',lines=[
("[curious] रील शेड्यूल करने से रीच कम होती है? इंस्टाग्राम के हेड का जवाब सुनो।","Reel schedule karne se reach kam hoti hai? Instagram ke head ka jawab suno."),
("[whispers] पूरा जवाब, और एक सावधानी, आख़िर में।","Poora jawab, aur ek saavdhani, aakhir mein."),
("[friendly] रिपोर्ट्स के हिसाब से, इंस्टाग्राम के हेड एडम मोसेरी ने कहा है, कि शेड्यूल की गई और सीधी पोस्ट की रीच में कोई फ़र्क नहीं है।","Reports ke hisaab se, Instagram ke head Adam Mosseri ne kaha hai, ki schedule ki gayi aur seedhi post ki reach mein koi farak nahi hai."),
("यानी शेड्यूल करने की वजह से रीच घटती नहीं।","Yaani schedule karne ki wajah se reach ghatti nahi."),
("तो तुम एक साथ कई रील्स बनाकर, पहले से शेड्यूल कर सकते हो।","To tum ek saath kai reels banakar, pehle se schedule kar sakte ho."),
("ये बैच बनाने का तरीका है। एक दिन बनाओ, पूरे हफ्ते निश्चिंत रहो।","Ye batch banane ka tareeka hai. Ek din banao, poore hafte nishchint raho."),
("[conspiratorial] पर सावधानी ये है। शेड्यूल करने से व्यूज़ नहीं बढ़ते। ये बस तुम्हारा टाइम बचाता है।","Par saavdhani ye hai. Schedule karne se views nahi badhte. Ye bas tumhara time bachata hai."),
("और ये ऑप्शन तुम्हारे अकाउंट और ऐप वर्ज़न पर डिपेंड करता है। ऐप में चेक करो।","Aur ye option tumhare account aur app version par depend karta hai. App mein check karo."),
("[friendly] इस हफ्ते की तीन रील्स एक ही दिन बनाओ, और तीनों शेड्यूल कर दो।","Is hafte ki teen reels ek hi din banao, aur teeno schedule kar do."),
("[cheerful] शेड्यूल प्लानर चाहिए? कमेंट में लिखो SCHEDULE, और फॉलो कर लो।","Schedule planner chahiye? Comment mein likho SCHEDULE, aur follow kar lo."),
("ये रील अपने उस दोस्त को भेजो, जो रोज़ टाइम पर पोस्ट करने की टेंशन लेता है।","Ye reel apne us dost ko bhejo, jo roz time par post karne ki tension leta hai."),
])
if __name__=='__main__':
    import os
    os.chdir('/home/claude/ifty/studio/work')
    for n,r in R.items():
        open(f'{n}_hi.txt','w').write('\n'.join(l[0] for l in r['lines'])+'\n')
        open(f'{n}.txt','w').write('\n'.join(l[1] for l in r['lines'])+'\n')
        print(n,sum(len(l[0]) for l in r['lines']))
