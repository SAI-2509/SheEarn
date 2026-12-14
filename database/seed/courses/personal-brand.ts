import { CourseSeed } from './types';

export const personalBrand: CourseSeed = {
  slug: 'building-your-personal-brand',
  category: 'Business',
  difficulty: 'Intermediate',
  skillsTaught: ['Social Media', 'Marketing', 'Content Creation'],
  title: {
    en: 'Building Your Personal Brand',
    ta: 'உங்கள் தனிப்பட்ட அடையாளத்தை உருவாக்குதல்',
    hi: 'अपनी पहचान बनाना',
  },
  description: {
    en: 'Becoming the person a brand thinks of first, without having to become an influencer.',
    ta: 'செல்வாக்காளராக மாறாமலேயே, ஒரு நிறுவனம் முதலில் நினைக்கும் நபராக மாறுதல்.',
    hi: 'इन्फ़्लुएंसर बने बिना वह व्यक्ति बनना जिसका नाम ब्रांड को सबसे पहले याद आए।',
  },
  modules: [
    {
      durationMinutes: 6,
      title: { en: 'Choosing what you are known for', ta: 'நீங்கள் எதற்காக அறியப்படுவீர்கள் என்பதைத் தேர்ந்தெடுத்தல்', hi: 'यह चुनना कि आप किसलिए जानी जाएँ' },
      summary: {
        en: 'Narrow is memorable. Broad is invisible.',
        ta: 'குறுகியது நினைவில் நிற்கும். விரிவானது கண்ணுக்குத் தெரியாது.',
        hi: 'सीमित यादगार होता है। व्यापक अदृश्य।',
      },
      content: {
        en: 'You do not need to be famous. You need one person at one brand to remember what you do when a brief lands on their desk.\n\n"I make food reels" is forgettable, because so does everyone else. "I make cook-along reels for regional Indian food brands" gets you called, because it is a slot in someone\'s head that nobody else occupies. Narrowing feels like closing doors and it does the opposite: the narrower your description, the more often you are the obvious answer to a specific question.',
        ta: 'நீங்கள் பிரபலமாக இருக்க வேண்டியதில்லை. ஒரு நிறுவனத்தில் ஒருவர், ஒரு விவரக்குறிப்பு வரும்போது நீங்கள் என்ன செய்கிறீர்கள் என்பதை நினைவில் வைத்திருக்க வேண்டும்.\n\n"நான் உணவு ரீல்கள் செய்கிறேன்" என்பது மறக்கப்படும், ஏனெனில் மற்ற எல்லோரும் அதைச் செய்கிறார்கள். "பிராந்திய இந்திய உணவு நிறுவனங்களுக்கு சமையல் ரீல்கள் செய்கிறேன்" என்றால் அழைப்பு வரும். குறுக்குவது கதவுகளை மூடுவது போலத் தோன்றும், ஆனால் அது நேர்மாறானது.',
        hi: 'आपको मशहूर होने की ज़रूरत नहीं। ज़रूरत है कि किसी एक ब्रांड में कोई एक व्यक्ति, जब ब्रीफ़ उसकी मेज़ पर आए, तो याद रखे कि आप क्या करती हैं।\n\n"मैं खाने की रील बनाती हूँ" भुला दिया जाता है, क्योंकि यह सब करते हैं। "मैं क्षेत्रीय भारतीय खाद्य ब्रांडों के लिए कुक-अलॉन्ग रील बनाती हूँ" पर फ़ोन आता है। सीमित करना दरवाज़े बंद करने जैसा लगता है, पर होता उल्टा है।',
      },
      keyConcepts: [
        { en: 'Positioning: one sentence, one slot in memory', ta: 'நிலைப்படுத்தல்: ஒரு வாக்கியம், நினைவில் ஒரு இடம்', hi: 'पोज़िशनिंग: एक वाक्य, याददाश्त में एक जगह' },
        { en: 'Narrow increases recall', ta: 'குறுகியது நினைவூட்டலை அதிகரிக்கிறது', hi: 'सीमित होना याद रहने की संभावना बढ़ाता है' },
        { en: 'Category + format + audience', ta: 'வகை + வடிவம் + பார்வையாளர்', hi: 'श्रेणी + फ़ॉर्मैट + दर्शक' },
      ],
      examples: [
        { en: '"Handloom and craft photography in natural light" beats "photographer".', ta: '"இயற்கை ஒளியில் கைத்தறி மற்றும் கைவினைப் புகைப்படம்" என்பது "புகைப்படக்காரர்" என்பதை விட சிறந்தது.', hi: '"प्राकृतिक रोशनी में हैंडलूम और शिल्प फ़ोटोग्राफ़ी" "फ़ोटोग्राफ़र" से बेहतर है।' },
        { en: '"Hindi voiceover for first-time learners" beats "voice artist".', ta: '"முதல் முறை கற்பவர்களுக்கான இந்தி குரல்" என்பது "குரல் கலைஞர்" என்பதை விட சிறந்தது.', hi: '"पहली बार सीखने वालों के लिए हिंदी वॉइसओवर" "वॉइस आर्टिस्ट" से बेहतर है।' },
      ],
      steps: [
        { en: 'Write your current description in one sentence.', ta: 'உங்கள் தற்போதைய விளக்கத்தை ஒரு வாக்கியத்தில் எழுதுங்கள்.', hi: 'अपना मौजूदा परिचय एक वाक्य में लिखें।' },
        { en: 'Add a format, a category and an audience to it.', ta: 'அதனுடன் ஒரு வடிவம், ஒரு வகை, ஒரு பார்வையாளரைச் சேருங்கள்.', hi: 'उसमें एक फ़ॉर्मैट, एक श्रेणी और एक दर्शक जोड़ें।' },
        { en: 'Use that exact sentence in your bio and every application.', ta: 'அதே வாக்கியத்தை உங்கள் பயோவிலும் ஒவ்வொரு விண்ணப்பத்திலும் பயன்படுத்துங்கள்.', hi: 'वही वाक्य अपने बायो और हर आवेदन में इस्तेमाल करें।' },
      ],
      keyTakeaways: [
        { en: 'Pick a narrow, specific description of your work.', ta: 'உங்கள் வேலைக்கு ஒரு குறுகிய, குறிப்பிட்ட விளக்கத்தைத் தேர்ந்தெடுங்கள்.', hi: 'अपने काम का एक सीमित, ठोस परिचय चुनें।' },
        { en: 'Being memorable to a few beats being vague to many.', ta: 'பலருக்குத் தெளிவற்றவராக இருப்பதை விட சிலருக்கு நினைவில் நிற்பது சிறந்தது.', hi: 'बहुतों के लिए अस्पष्ट होने से कुछ के लिए यादगार होना बेहतर है।' },
      ],
      flow: {
        shape: 'vertical',
        title: { en: 'Sharpening your one sentence', ta: 'உங்கள் ஒரு வாக்கியத்தைக் கூர்மைப்படுத்துதல்', hi: 'अपना एक वाक्य पैना करना' },
        nodes: [
          { label: { en: '"I am a creator"', ta: '"நான் ஒரு படைப்பாளி"', hi: '"मैं एक क्रिएटर हूँ"' }, note: { en: 'Invisible', ta: 'கண்ணுக்குத் தெரியாதது', hi: 'अदृश्य' } },
          { label: { en: 'Add the format', ta: 'வடிவத்தைச் சேருங்கள்', hi: 'फ़ॉर्मैट जोड़ें' }, note: { en: '"I make short reels"', ta: '"நான் குறுகிய ரீல்கள் செய்கிறேன்"', hi: '"मैं छोटी रील बनाती हूँ"' } },
          { label: { en: 'Add the category', ta: 'வகையைச் சேருங்கள்', hi: 'श्रेणी जोड़ें' }, note: { en: '"...for food brands"', ta: '"...உணவு நிறுவனங்களுக்கு"', hi: '"...खाद्य ब्रांडों के लिए"' } },
          { label: { en: 'Add the audience', ta: 'பார்வையாளரைச் சேருங்கள்', hi: 'दर्शक जोड़ें' }, note: { en: '"...aimed at working women"', ta: '"...வேலை செய்யும் பெண்களை நோக்கி"', hi: '"...कामकाजी महिलाओं के लिए"' } },
          { label: { en: 'Now you are memorable', ta: 'இப்போது நீங்கள் நினைவில் நிற்பீர்கள்', hi: 'अब आप यादगार हैं' } },
        ],
      },
    },
    {
      durationMinutes: 7,
      title: { en: 'A portfolio that gets you hired', ta: 'வேலை பெற்றுத்தரும் போர்ட்ஃபோலியோ', hi: 'ऐसा पोर्टफ़ोलियो जो काम दिलाए' },
      summary: {
        en: 'What brands actually look at, in what order.',
        ta: 'நிறுவனங்கள் உண்மையில் எதை, எந்த வரிசையில் பார்க்கிறார்கள்.',
        hi: 'ब्रांड असल में क्या देखते हैं, और किस क्रम में।',
      },
      content: {
        en: 'A brand looks at three things, in this order: does the work look good, has anyone else trusted you, and did anything happen as a result.\n\nSo lead with your best three pieces - not your thirty average ones, because a portfolio is judged by its weakest visible item. Name the brands you have worked with. And include numbers wherever you have them. "This reel drove 28 sales" outweighs a paragraph about your creative philosophy every single time, because it answers the only question the brand is actually asking: will this work for us?',
        ta: 'ஒரு நிறுவனம் மூன்று விஷயங்களை, இந்த வரிசையில் பார்க்கிறது: வேலை நன்றாக இருக்கிறதா, வேறு யாராவது உங்களை நம்பினார்களா, அதன் விளைவாக ஏதாவது நடந்ததா.\n\nஎனவே உங்கள் சிறந்த மூன்று படைப்புகளுடன் தொடங்குங்கள் - முப்பது சராசரியானவை அல்ல, ஏனெனில் ஒரு போர்ட்ஃபோலியோ அதன் பலவீனமான பொருளால் மதிப்பிடப்படுகிறது. நீங்கள் பணியாற்றிய நிறுவனங்களைக் குறிப்பிடுங்கள். எண்கள் இருந்தால் சேருங்கள். "இந்த ரீல் 28 விற்பனைகளைக் கொண்டு வந்தது" என்பது உங்கள் படைப்புத் தத்துவம் பற்றிய பத்தியை விட எப்போதும் சிறந்தது.',
        hi: 'ब्रांड तीन चीज़ें देखता है, इसी क्रम में: काम अच्छा दिखता है क्या, किसी और ने आप पर भरोसा किया क्या, और उसका कोई नतीजा निकला क्या।\n\nइसलिए अपने तीन सबसे अच्छे काम सामने रखें - तीस औसत नहीं, क्योंकि पोर्टफ़ोलियो उसकी सबसे कमज़ोर दिखने वाली चीज़ से आँका जाता है। जिन ब्रांडों के साथ काम किया उनके नाम दें। और जहाँ आँकड़े हों, ज़रूर दें। "इस रील ने 28 बिक्री कराई" आपके रचनात्मक दर्शन पर लिखे पैराग्राफ़ से हमेशा भारी पड़ता है।',
      },
      keyConcepts: [
        { en: 'Craft → trust → results, in that order', ta: 'திறன் → நம்பிக்கை → முடிவுகள், அதே வரிசையில்', hi: 'हुनर → भरोसा → नतीजे, इसी क्रम में' },
        { en: 'A portfolio is judged by its weakest item', ta: 'போர்ட்ஃபோலியோ அதன் பலவீனமான பொருளால் மதிப்பிடப்படுகிறது', hi: 'पोर्टफ़ोलियो सबसे कमज़ोर चीज़ से आँका जाता है' },
        { en: 'Numbers answer the question brands are really asking', ta: 'நிறுவனங்கள் உண்மையில் கேட்கும் கேள்விக்கு எண்கள் பதிலளிக்கின்றன', hi: 'आँकड़े उस सवाल का जवाब देते हैं जो ब्रांड सच में पूछ रहा है' },
      ],
      examples: [
        { en: 'Removing your six weakest pieces usually improves a portfolio more than adding six new ones.', ta: 'ஆறு புதியவற்றைச் சேர்ப்பதை விட, பலவீனமான ஆறை நீக்குவது போர்ட்ஃபோலியோவை மேம்படுத்தும்.', hi: 'छह नए जोड़ने से ज़्यादा, छह सबसे कमज़ोर हटाना पोर्टफ़ोलियो सुधारता है।' },
        { en: '"Worked with GlowHer, Thread & Roots and Masala Mornings" is social proof in nine words.', ta: '"GlowHer, Thread & Roots, Masala Mornings உடன் பணியாற்றியுள்ளேன்" - சில சொற்களில் சமூகச் சான்று.', hi: '"GlowHer, Thread & Roots और Masala Mornings के साथ काम किया" - कुछ शब्दों में सामाजिक प्रमाण।' },
      ],
      steps: [
        { en: 'Cut your portfolio down to your best three to six pieces.', ta: 'உங்கள் போர்ட்ஃபோலியோவை சிறந்த மூன்று முதல் ஆறு படைப்புகளாகக் குறையுங்கள்.', hi: 'पोर्टफ़ोलियो को अपने तीन से छह सबसे अच्छे कामों तक सीमित करें।' },
        { en: 'Add the brand name to every entry that has one.', ta: 'நிறுவனப் பெயர் உள்ள ஒவ்வொரு உள்ளீட்டிலும் அதைச் சேருங்கள்.', hi: 'जिन कामों में ब्रांड है, हर एक में नाम जोड़ें।' },
        { en: 'Add one result number to each entry where you have one.', ta: 'எண் இருக்கும் ஒவ்வொன்றிலும் ஒரு முடிவு எண்ணைச் சேருங்கள்.', hi: 'जहाँ आँकड़ा हो, हर काम में एक नतीजा जोड़ें।' },
        { en: 'Send the public link to a friend and ask what you do. If they cannot say, rewrite it.', ta: 'பொது இணைப்பை ஒரு நண்பருக்கு அனுப்பி, நீங்கள் என்ன செய்கிறீர்கள் என்று கேளுங்கள். சொல்ல முடியாவிட்டால், மீண்டும் எழுதுங்கள்.', hi: 'सार्वजनिक लिंक किसी दोस्त को भेजें और पूछें कि आप क्या करती हैं। न बता पाए तो दोबारा लिखें।' },
      ],
      keyTakeaways: [
        { en: 'Show three strong pieces, not thirty average ones.', ta: 'முப்பது சராசரியானவை அல்ல, மூன்று வலுவானவற்றைக் காட்டுங்கள்.', hi: 'तीस औसत नहीं, तीन मज़बूत काम दिखाएँ।' },
        { en: 'Include results wherever you have them.', ta: 'எங்கெல்லாம் முடிவுகள் உள்ளனவோ அங்கெல்லாம் சேருங்கள்.', hi: 'जहाँ भी नतीजे हों, उन्हें शामिल करें।' },
      ],
      flow: {
        shape: 'vertical',
        title: { en: 'What a brand checks, in order', ta: 'நிறுவனம் வரிசையாக எதைச் சரிபார்க்கிறது', hi: 'ब्रांड क्रम से क्या जाँचता है' },
        nodes: [
          { label: { en: 'Does the work look good?', ta: 'வேலை நன்றாக இருக்கிறதா?', hi: 'काम अच्छा दिखता है?' }, note: { en: 'Your top three pieces', ta: 'உங்கள் சிறந்த மூன்று', hi: 'आपके तीन सबसे अच्छे' } },
          { label: { en: 'Has anyone trusted her?', ta: 'யாராவது இவரை நம்பியுள்ளார்களா?', hi: 'किसी ने भरोसा किया?' }, note: { en: 'Brand names, ratings', ta: 'நிறுவனப் பெயர்கள், மதிப்பீடுகள்', hi: 'ब्रांड नाम, रेटिंग' } },
          { label: { en: 'Did anything happen?', ta: 'ஏதாவது நடந்ததா?', hi: 'कोई नतीजा निकला?' }, note: { en: 'Views, clicks, sales', ta: 'பார்வைகள், கிளிக்குகள், விற்பனை', hi: 'व्यूज़, क्लिक, बिक्री' } },
          { label: { en: 'They send the brief', ta: 'அவர்கள் விவரக்குறிப்பை அனுப்புகிறார்கள்', hi: 'वे ब्रीफ़ भेजते हैं' } },
        ],
      },
    },
    {
      durationMinutes: 6,
      title: { en: 'Writing a pitch that gets read', ta: 'படிக்கப்படும் முன்மொழிவை எழுதுதல்', hi: 'ऐसी पिच लिखना जो पढ़ी जाए' },
      summary: {
        en: 'Short, specific, and about them - not about you.',
        ta: 'குறுகியது, குறிப்பிட்டது, உங்களைப் பற்றி அல்ல - அவர்களைப் பற்றியது.',
        hi: 'छोटी, ठोस, और उनके बारे में - आपके बारे में नहीं।',
      },
      content: {
        en: 'A brand reading twenty applications gives each one about fifteen seconds. In fifteen seconds you cannot tell your story, so do not try.\n\nOpen with one concrete idea for their specific campaign. Follow it with one line of relevant evidence. Close with when you could deliver. That is three sentences, and it beats a paragraph about your passion for storytelling every time - because the concrete idea proves you read the brief, and reading the brief is rarer than talent.',
        ta: 'இருபது விண்ணப்பங்களைப் படிக்கும் நிறுவனம் ஒவ்வொன்றுக்கும் சுமார் பதினைந்து வினாடிகள் தருகிறது. பதினைந்து வினாடிகளில் உங்கள் கதையைச் சொல்ல முடியாது, எனவே முயற்சிக்காதீர்கள்.\n\nஅவர்களின் குறிப்பிட்ட பிரச்சாரத்திற்கான ஒரு உறுதியான யோசனையுடன் தொடங்குங்கள். பொருத்தமான சான்றின் ஒரு வரியைத் தொடருங்கள். எப்போது வழங்க முடியும் என்பதுடன் முடியுங்கள். இது மூன்று வாக்கியங்கள், உங்கள் ஆர்வம் பற்றிய பத்தியை விட எப்போதும் சிறந்தது - ஏனெனில் உறுதியான யோசனை நீங்கள் விவரக்குறிப்பைப் படித்தீர்கள் என்பதை நிரூபிக்கிறது.',
        hi: 'बीस आवेदन पढ़ रहा ब्रांड हर एक को लगभग पंद्रह सेकंड देता है। पंद्रह सेकंड में आप अपनी कहानी नहीं सुना सकतीं, तो कोशिश ही न करें।\n\nउनके ख़ास कैंपेन के लिए एक ठोस विचार से शुरू करें। फिर एक लाइन प्रासंगिक सबूत। अंत में बताएँ कब डिलीवर कर सकती हैं। ये तीन वाक्य हैं, और ये आपके जुनून पर लिखे पैराग्राफ़ से हमेशा बेहतर हैं - क्योंकि ठोस विचार साबित करता है कि आपने ब्रीफ़ पढ़ा।',
      },
      keyConcepts: [
        { en: 'Fifteen seconds of attention per application', ta: 'ஒரு விண்ணப்பத்திற்கு பதினைந்து வினாடி கவனம்', hi: 'हर आवेदन को पंद्रह सेकंड' },
        { en: 'One idea, one proof, one date', ta: 'ஒரு யோசனை, ஒரு சான்று, ஒரு தேதி', hi: 'एक विचार, एक सबूत, एक तारीख़' },
        { en: 'Reading the brief is rarer than talent', ta: 'திறமையை விட விவரக்குறிப்பைப் படிப்பது அரிது', hi: 'प्रतिभा से दुर्लभ है ब्रीफ़ पढ़ना' },
      ],
      examples: [
        { en: '"My idea is a getting-ready-for-a-9am-class reel where the serum appears mid-routine. I have shot three similar reels; the last drove 28 sales. I can deliver in five days."', ta: '"காலை 9 மணி வகுப்புக்குத் தயாராகும் ரீல், சீரம் நடுவில் தோன்றும் - இதுதான் என் யோசனை. இதுபோல மூன்று ரீல்கள் செய்துள்ளேன்; கடைசியது 28 விற்பனைகளைக் கொண்டு வந்தது. ஐந்து நாட்களில் தர முடியும்."', hi: '"मेरा विचार है सुबह 9 बजे की क्लास की तैयारी वाली रील, जिसमें सीरम बीच में आता है। मैंने ऐसी तीन रीलें बनाई हैं; आख़िरी ने 28 बिक्री कराई। पाँच दिन में दे सकती हूँ।"' },
        { en: 'Never send the same pitch to two brands. It is visible, and it reads as indifference.', ta: 'ஒரே முன்மொழிவை இரு நிறுவனங்களுக்கு அனுப்பாதீர்கள். அது தெரியும், அலட்சியமாகத் தோன்றும்.', hi: 'एक ही पिच दो ब्रांड को कभी न भेजें। यह दिखता है और उदासीनता लगता है।' },
      ],
      steps: [
        { en: 'Read the brief and pick one concrete idea.', ta: 'விவரக்குறிப்பைப் படித்து ஒரு உறுதியான யோசனையைத் தேர்ந்தெடுங்கள்.', hi: 'ब्रीफ़ पढ़ें और एक ठोस विचार चुनें।' },
        { en: 'Write it in one sentence, in plain language.', ta: 'எளிய மொழியில் ஒரு வாக்கியத்தில் எழுதுங்கள்.', hi: 'उसे सरल भाषा में एक वाक्य में लिखें।' },
        { en: 'Add one line of the most relevant evidence you have.', ta: 'உங்களிடம் உள்ள மிகப் பொருத்தமான சான்றின் ஒரு வரியைச் சேருங்கள்.', hi: 'अपने सबसे प्रासंगिक सबूत की एक लाइन जोड़ें।' },
        { en: 'End with a delivery date and send it.', ta: 'வழங்கும் தேதியுடன் முடித்து அனுப்புங்கள்.', hi: 'डिलीवरी की तारीख़ के साथ ख़त्म करके भेजें।' },
      ],
      keyTakeaways: [
        { en: 'One specific idea beats a long introduction.', ta: 'ஒரு குறிப்பிட்ட யோசனை நீண்ட அறிமுகத்தை விட சிறந்தது.', hi: 'एक ठोस विचार लंबे परिचय से बेहतर है।' },
        { en: 'Write a fresh pitch for every brief. Reused pitches are obvious.', ta: 'ஒவ்வொரு விவரக்குறிப்புக்கும் புதிய முன்மொழிவை எழுதுங்கள்.', hi: 'हर ब्रीफ़ के लिए नई पिच लिखें। दोहराई पिच पकड़ी जाती है।' },
      ],
    },
    {
      durationMinutes: 6,
      title: { en: 'Turning one project into three', ta: 'ஒரு திட்டத்தை மூன்றாக மாற்றுதல்', hi: 'एक प्रोजेक्ट को तीन में बदलना' },
      summary: {
        en: 'Where sustainable creator income actually comes from.',
        ta: 'நிலையான படைப்பாளி வருமானம் உண்மையில் எங்கிருந்து வருகிறது.',
        hi: 'टिकाऊ क्रिएटर आमदनी असल में कहाँ से आती है।',
      },
      content: {
        en: 'Finding a new client costs many times more effort than keeping one. Yet most creators deliver, get paid, and vanish - then start hunting again next month from a standing start.\n\nAfter you deliver, do two things. Ask for a one-line review you can show other brands. And ask what else they have coming up. Neither takes five minutes. Done consistently, they turn a single project into a relationship, and a relationship into the steady income that makes this a business rather than a series of lucky months.',
        ta: 'புதிய வாடிக்கையாளரைக் கண்டுபிடிப்பது, இருப்பவரைத் தக்கவைப்பதை விட பல மடங்கு முயற்சி. ஆனாலும் பெரும்பாலான படைப்பாளர்கள் வழங்கி, பணம் பெற்று, மறைந்துவிடுகிறார்கள் - பின் அடுத்த மாதம் மீண்டும் பூஜ்ஜியத்திலிருந்து தேடத் தொடங்குகிறார்கள்.\n\nவழங்கிய பிறகு இரண்டு விஷயங்களைச் செய்யுங்கள். மற்ற நிறுவனங்களுக்குக் காட்டக்கூடிய ஒரு வரி விமர்சனத்தைக் கேளுங்கள். வேறு என்ன வரவிருக்கிறது என்று கேளுங்கள். இரண்டும் ஐந்து நிமிடங்கள் கூட எடுக்காது. தொடர்ச்சியாகச் செய்தால், ஒரு திட்டம் ஒரு உறவாக மாறும்.',
        hi: 'नया क्लाइंट ढूँढ़ना मौजूदा को बनाए रखने से कई गुना ज़्यादा मेहनत माँगता है। फिर भी ज़्यादातर क्रिएटर डिलीवर करते हैं, पैसे लेते हैं, और ग़ायब हो जाते हैं - फिर अगले महीने शून्य से खोज शुरू।\n\nडिलीवरी के बाद दो काम करें। एक लाइन की समीक्षा माँगें जो दूसरे ब्रांड को दिखा सकें। और पूछें कि आगे उनके पास क्या है। दोनों में पाँच मिनट भी नहीं लगते। नियमित रूप से करने पर एक प्रोजेक्ट रिश्ते में बदल जाता है।',
      },
      keyConcepts: [
        { en: 'Retention is cheaper than acquisition', ta: 'புதியவரைப் பெறுவதை விட இருப்பவரைத் தக்கவைப்பது மலிவு', hi: 'नया पाने से सस्ता है पुराने को बनाए रखना' },
        { en: 'The two questions after delivery', ta: 'வழங்கிய பிறகு இரு கேள்விகள்', hi: 'डिलीवरी के बाद दो सवाल' },
        { en: 'Relationships produce steady income', ta: 'உறவுகள் நிலையான வருமானத்தை உருவாக்குகின்றன', hi: 'रिश्ते स्थिर आमदनी देते हैं' },
      ],
      examples: [
        { en: '"Could you send me one line I can use as a reference?" almost always gets a yes.', ta: '"குறிப்பாகப் பயன்படுத்த ஒரு வரி அனுப்ப முடியுமா?" என்பதற்கு எப்போதும் ஆம் என்ற பதில் வரும்.', hi: '"क्या आप एक लाइन भेज सकते हैं जिसे मैं संदर्भ के तौर पर इस्तेमाल कर सकूँ?" - लगभग हमेशा हाँ मिलती है।' },
        { en: 'One brand that rehires you four times a year is worth more than eight one-time clients.', ta: 'வருடத்திற்கு நான்கு முறை உங்களை மீண்டும் அழைக்கும் ஒரு நிறுவனம், எட்டு ஒரு முறை வாடிக்கையாளர்களை விட மதிப்புமிக்கது.', hi: 'साल में चार बार दोबारा काम देने वाला एक ब्रांड आठ एक-बार के क्लाइंट से ज़्यादा क़ीमती है।' },
      ],
      steps: [
        { en: 'Send a thank-you with the delivery, not after it.', ta: 'வழங்கலுக்குப் பிறகு அல்ல, அதனுடன் நன்றியைச் சொல்லுங்கள்.', hi: 'धन्यवाद डिलीवरी के बाद नहीं, उसी के साथ भेजें।' },
        { en: 'Ask for one quotable line of feedback.', ta: 'மேற்கோள் காட்டக்கூடிய ஒரு வரி கருத்தைக் கேளுங்கள்.', hi: 'एक उद्धरण योग्य लाइन माँगें।' },
        { en: 'Ask what they are planning next.', ta: 'அடுத்து என்ன திட்டமிடுகிறார்கள் என்று கேளுங்கள்.', hi: 'पूछें कि वे आगे क्या योजना बना रहे हैं।' },
        { en: 'Diary a follow-up for six weeks later.', ta: 'ஆறு வாரங்களுக்குப் பிறகு தொடர்புகொள்ள குறித்து வையுங்கள்.', hi: 'छह हफ़्ते बाद फ़ॉलो-अप की तारीख़ लिखें।' },
      ],
      keyTakeaways: [
        { en: 'Always request a short review after delivering.', ta: 'வழங்கிய பிறகு எப்போதும் ஒரு குறுகிய விமர்சனத்தைக் கேளுங்கள்.', hi: 'डिलीवरी के बाद हमेशा छोटी समीक्षा माँगें।' },
        { en: 'Ask what is next before the conversation ends.', ta: 'உரையாடல் முடிவதற்குள் அடுத்து என்ன என்று கேளுங்கள்.', hi: 'बातचीत ख़त्म होने से पहले पूछें आगे क्या है।' },
      ],
      flow: {
        shape: 'cycle',
        title: { en: 'One project becomes three', ta: 'ஒரு திட்டம் மூன்றாகிறது', hi: 'एक प्रोजेक्ट तीन बनता है' },
        nodes: [
          { label: { en: 'Deliver well', ta: 'நன்றாக வழங்குங்கள்', hi: 'अच्छा डिलीवर करें' } },
          { label: { en: 'Report the result', ta: 'முடிவைத் தெரிவியுங்கள்', hi: 'नतीजा बताएँ' } },
          { label: { en: 'Collect a review', ta: 'ஒரு விமர்சனத்தைப் பெறுங்கள்', hi: 'समीक्षा लें' }, note: { en: 'Use it to win new brands', ta: 'புதிய நிறுவனங்களைப் பெற பயன்படுத்துங்கள்', hi: 'नए ब्रांड जीतने में इस्तेमाल करें' } },
          { label: { en: 'Ask what is next', ta: 'அடுத்து என்ன என்று கேளுங்கள்', hi: 'पूछें आगे क्या है' }, note: { en: 'Get rebooked', ta: 'மீண்டும் பதிவு பெறுங்கள்', hi: 'दोबारा बुक हों' } },
          { label: { en: 'Deliver well again', ta: 'மீண்டும் நன்றாக வழங்குங்கள்', hi: 'फिर अच्छा डिलीवर करें' } },
        ],
      },
    },
    {
      durationMinutes: 5,
      title: { en: 'Staying consistent without burning out', ta: 'சோர்வடையாமல் தொடர்ச்சியாக இருத்தல்', hi: 'बिना थके नियमित बने रहना' },
      summary: {
        en: 'A pace you can hold for a year beats a month of everything.',
        ta: 'ஒரு மாதம் எல்லாவற்றையும் செய்வதை விட, ஒரு வருடம் தாங்கக்கூடிய வேகம் சிறந்தது.',
        hi: 'एक महीने सब कुछ करने से बेहतर है वह रफ़्तार जो साल भर टिके।',
      },
      content: {
        en: 'Most creator careers do not end in failure. They end in exhaustion, usually around month four, after a start that was never sustainable.\n\nPick a rhythm you could hold even in a bad week - one campaign a month and one personal post a week is plenty to build a portfolio and an income. Batch your filming so you shoot several things in one session. And protect one day a week with no filming, no editing and no client messages, because the work is creative, and creative work made while depleted is visibly worse.',
        ta: 'பெரும்பாலான படைப்பாளி பயணங்கள் தோல்வியில் முடிவதில்லை. அவை சோர்வில் முடிகின்றன, பொதுவாக நான்காம் மாதத்தில், நிலைத்திருக்க முடியாத தொடக்கத்திற்குப் பிறகு.\n\nமோசமான வாரத்திலும் தாங்கக்கூடிய ஒரு தாளத்தைத் தேர்ந்தெடுங்கள் - மாதம் ஒரு பிரச்சாரம், வாரம் ஒரு தனிப்பட்ட பதிவு போதும். ஒரே அமர்வில் பலவற்றைப் படமாக்குங்கள். வாரத்தில் ஒரு நாளை - படப்பிடிப்பு, தொகுப்பு, செய்திகள் இல்லாமல் - பாதுகாக்கவும்.',
        hi: 'ज़्यादातर क्रिएटर करियर असफलता में ख़त्म नहीं होते। वे थकान में ख़त्म होते हैं, आमतौर पर चौथे महीने के आसपास, ऐसी शुरुआत के बाद जो कभी टिकाऊ थी ही नहीं।\n\nऐसी लय चुनें जो बुरे हफ़्ते में भी टिके - महीने में एक कैंपेन और हफ़्ते में एक निजी पोस्ट काफ़ी है। शूटिंग बैच में करें। और हफ़्ते का एक दिन बचाकर रखें जिसमें न शूट, न एडिट, न क्लाइंट मैसेज।',
      },
      keyConcepts: [
        { en: 'Sustainable pace over maximum output', ta: 'அதிகபட்ச உற்பத்தியை விட நிலையான வேகம்', hi: 'अधिकतम उत्पादन से बेहतर टिकाऊ रफ़्तार' },
        { en: 'Batching reduces setup cost', ta: 'தொகுத்துச் செய்வது அமைப்புச் செலவைக் குறைக்கிறது', hi: 'बैचिंग से सेटअप की मेहनत घटती है' },
        { en: 'Rest is part of creative work', ta: 'ஓய்வு படைப்பு வேலையின் ஒரு பகுதி', hi: 'आराम रचनात्मक काम का हिस्सा है' },
      ],
      examples: [
        { en: 'Shooting four reels in one Sunday session takes less total time than four separate evenings.', ta: 'ஒரே ஞாயிற்றுக்கிழமை நான்கு ரீல்களைப் படமாக்குவது, நான்கு தனித்தனி மாலைகளை விடக் குறைவான நேரம்.', hi: 'एक रविवार में चार रीलें शूट करने में चार अलग शामों से कम कुल समय लगता है।' },
        { en: 'One campaign a month for twelve months is twelve portfolio pieces. Four in one month then nothing is four.', ta: 'பன்னிரண்டு மாதங்களுக்கு மாதம் ஒரு பிரச்சாரம் என்பது பன்னிரண்டு படைப்புகள். ஒரு மாதத்தில் நான்கு, பின் ஒன்றுமில்லை என்பது நான்கு.', hi: 'बारह महीने तक महीने में एक कैंपेन यानी बारह काम। एक महीने में चार फिर कुछ नहीं यानी चार।' },
      ],
      steps: [
        { en: 'Choose a weekly rhythm you could keep in a bad week.', ta: 'மோசமான வாரத்திலும் தொடரக்கூடிய வாராந்திரத் தாளத்தைத் தேர்ந்தெடுங்கள்.', hi: 'ऐसी साप्ताहिक लय चुनें जो बुरे हफ़्ते में भी चले।' },
        { en: 'Batch filming into one session per week.', ta: 'வாரத்திற்கு ஒரு அமர்வில் படப்பிடிப்பைத் தொகுங்கள்.', hi: 'शूटिंग हफ़्ते में एक सेशन में बैच करें।' },
        { en: 'Block one full day with no creator work at all.', ta: 'படைப்பு வேலை இல்லாத ஒரு முழு நாளை ஒதுக்குங்கள்.', hi: 'एक पूरा दिन बिना किसी क्रिएटर काम के रखें।' },
      ],
      keyTakeaways: [
        { en: 'Pick a pace you can hold for a year.', ta: 'ஒரு வருடம் தாங்கக்கூடிய வேகத்தைத் தேர்ந்தெடுங்கள்.', hi: 'ऐसी रफ़्तार चुनें जो साल भर टिके।' },
        { en: 'Batch your filming and protect one day off.', ta: 'படப்பிடிப்பைத் தொகுத்து, ஒரு விடுமுறை நாளைப் பாதுகாக்கவும்.', hi: 'शूटिंग बैच करें और एक छुट्टी का दिन बचाएँ।' },
      ],
    },
  ],
};
