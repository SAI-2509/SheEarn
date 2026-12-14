import { CourseSeed } from './types';

export const pricingYourCreativeWork: CourseSeed = {
  slug: 'pricing-your-creative-work',
  category: 'Business',
  difficulty: 'Beginner',
  skillsTaught: ['Marketing'],
  title: {
    en: 'How to Price Your Creative Work',
    ta: 'உங்கள் படைப்பு வேலைக்கு எப்படி விலை நிர்ணயிப்பது',
    hi: 'अपने रचनात्मक काम की क़ीमत कैसे तय करें',
  },
  description: {
    en: 'What to charge, how to say the number out loud, and what to do when someone says it is too much.',
    ta: 'எவ்வளவு கேட்பது, அந்த எண்ணை எப்படி உரக்கச் சொல்வது, அது அதிகம் என்று சொன்னால் என்ன செய்வது.',
    hi: 'कितना माँगें, वह संख्या कैसे बोलें, और जब कोई कहे कि यह ज़्यादा है तो क्या करें।',
  },
  modules: [
    {
      durationMinutes: 6,
      title: { en: 'Working out your actual hourly rate', ta: 'உங்கள் உண்மையான மணிநேரக் கட்டணத்தைக் கணக்கிடுதல்', hi: 'अपनी असली प्रति-घंटा दर निकालना' },
      summary: {
        en: 'Including all the hours you are not currently counting.',
        ta: 'நீங்கள் தற்போது கணக்கிடாத அனைத்து மணிநேரங்களையும் சேர்த்து.',
        hi: 'वे सारे घंटे शामिल करके जिन्हें आप अभी नहीं गिनतीं।',
      },
      content: {
        en: 'Count everything: the planning, the shoot, the editing, the revisions, the messages, the travel, the time spent waiting for feedback. A reel that "took two hours" is usually five once you are honest about it.\n\nDecide what an hour of your time is worth, multiply by the real number, and that is your floor. Below the floor you are paying the brand for the privilege of working with them. Knowing your floor is what lets you say no calmly, and saying no calmly is what makes the yes worth something.',
        ta: 'எல்லாவற்றையும் கணக்கிடுங்கள்: திட்டமிடல், படப்பிடிப்பு, தொகுப்பு, திருத்தங்கள், செய்திகள், பயணம், கருத்துக்காகக் காத்திருந்த நேரம். "இரண்டு மணி நேரம் ஆனது" என்ற ரீல், நேர்மையாகப் பார்த்தால் பொதுவாக ஐந்து மணி நேரம்.\n\nஉங்கள் ஒரு மணி நேரத்தின் மதிப்பைத் தீர்மானித்து, உண்மையான எண்ணால் பெருக்குங்கள் - அதுதான் உங்கள் தளம். தளத்திற்குக் கீழே நீங்கள் நிறுவனத்துடன் பணிபுரியும் சலுகைக்காகப் பணம் கொடுக்கிறீர்கள். உங்கள் தளத்தை அறிவதுதான் அமைதியாக மறுக்க உதவும்.',
        hi: 'सब कुछ गिनें: योजना, शूट, एडिटिंग, बदलाव, मैसेज, आना-जाना, प्रतिक्रिया का इंतज़ार। जिस रील में "दो घंटे लगे", ईमानदारी से देखें तो आमतौर पर पाँच लगे होते हैं।\n\nतय करें कि आपके एक घंटे की क़ीमत क्या है, असली घंटों से गुणा करें - वही आपका न्यूनतम है। उससे नीचे आप ब्रांड को उनके साथ काम करने का शुल्क दे रही हैं। अपना न्यूनतम जानना ही आपको शांति से मना करने देता है।',
      },
      keyConcepts: [
        { en: 'Hidden hours: revisions, messages, waiting', ta: 'மறைந்த மணிநேரங்கள்: திருத்தங்கள், செய்திகள், காத்திருப்பு', hi: 'छिपे घंटे: बदलाव, मैसेज, इंतज़ार' },
        { en: 'Your floor rate', ta: 'உங்கள் குறைந்தபட்சக் கட்டணம்', hi: 'आपकी न्यूनतम दर' },
        { en: 'Below the floor you are subsidising the client', ta: 'தளத்திற்குக் கீழே நீங்கள் வாடிக்கையாளருக்கு மானியம் தருகிறீர்கள்', hi: 'न्यूनतम से नीचे आप क्लाइंट को सब्सिडी दे रही हैं' },
      ],
      examples: [
        { en: 'Planning 30 min + shoot 90 min + edit 120 min + 2 revisions 60 min + messages 30 min = 5.5 hours.', ta: 'திட்டமிடல் 30 நி + படப்பிடிப்பு 90 நி + தொகுப்பு 120 நி + 2 திருத்தங்கள் 60 நி + செய்திகள் 30 நி = 5.5 மணி நேரம்.', hi: 'योजना 30 मि + शूट 90 मि + एडिट 120 मि + 2 बदलाव 60 मि + मैसेज 30 मि = 5.5 घंटे।' },
        { en: 'At ₹400 an hour, that reel cannot be sold for ₹1,000 without losing money.', ta: 'மணிக்கு ₹400 என்றால், அந்த ரீலை ₹1,000-க்கு விற்க முடியாது.', hi: '₹400 प्रति घंटे पर, वह रील ₹1,000 में नहीं बेची जा सकती।' },
      ],
      steps: [
        { en: 'Log every minute on your next project, including messages.', ta: 'உங்கள் அடுத்த திட்டத்தில் ஒவ்வொரு நிமிடத்தையும் பதிவு செய்யுங்கள்.', hi: 'अगले प्रोजेक्ट में हर मिनट दर्ज करें, मैसेज सहित।' },
        { en: 'Decide your hourly value honestly.', ta: 'உங்கள் மணிநேர மதிப்பை நேர்மையாகத் தீர்மானியுங்கள்.', hi: 'अपने घंटे का मूल्य ईमानदारी से तय करें।' },
        { en: 'Multiply to get your floor, and write it down.', ta: 'பெருக்கி உங்கள் தளத்தைப் பெற்று, எழுதி வையுங்கள்.', hi: 'गुणा करके न्यूनतम निकालें और लिख लें।' },
        { en: 'Never quote below it, even for a first client.', ta: 'முதல் வாடிக்கையாளருக்கும் கூட அதற்குக் கீழே சொல்லாதீர்கள்.', hi: 'पहले क्लाइंट के लिए भी उससे नीचे न बताएँ।' },
      ],
      keyTakeaways: [
        { en: 'Count revision and communication time. It is real work.', ta: 'திருத்தம் மற்றும் தொடர்பு நேரத்தைக் கணக்கிடுங்கள். அது உண்மையான வேலை.', hi: 'बदलाव और बातचीत का समय गिनें। वह असली काम है।' },
        { en: 'Know your floor before you enter any conversation.', ta: 'எந்த உரையாடலிலும் நுழையும் முன் உங்கள் தளத்தை அறியுங்கள்.', hi: 'किसी भी बातचीत में जाने से पहले अपना न्यूनतम जानें।' },
      ],
      flow: {
        shape: 'vertical',
        title: { en: 'Calculating your floor', ta: 'உங்கள் தளத்தைக் கணக்கிடுதல்', hi: 'अपना न्यूनतम निकालना' },
        nodes: [
          { label: { en: 'List every task', ta: 'ஒவ்வொரு பணியையும் பட்டியலிடுங்கள்', hi: 'हर काम सूचीबद्ध करें' }, note: { en: 'Plan, shoot, edit, revise, message', ta: 'திட்டம், படப்பிடிப்பு, தொகுப்பு, திருத்தம், செய்தி', hi: 'योजना, शूट, एडिट, बदलाव, मैसेज' } },
          { label: { en: 'Add the real minutes', ta: 'உண்மையான நிமிடங்களைச் சேருங்கள்', hi: 'असली मिनट जोड़ें' } },
          { label: { en: 'Multiply by your hourly value', ta: 'உங்கள் மணிநேர மதிப்பால் பெருக்குங்கள்', hi: 'अपने घंटे के मूल्य से गुणा करें' } },
          { label: { en: 'That is your floor', ta: 'அதுதான் உங்கள் தளம்', hi: 'वही आपका न्यूनतम है' }, note: { en: 'Never quote below it', ta: 'அதற்குக் கீழே சொல்லாதீர்கள்', hi: 'उससे नीचे न बताएँ' } },
        ],
      },
    },
    {
      durationMinutes: 6,
      title: { en: 'What the market actually pays', ta: 'சந்தை உண்மையில் என்ன தருகிறது', hi: 'बाज़ार असल में क्या देता है' },
      summary: {
        en: 'Real ranges for common creator work in India, so you are not negotiating blind.',
        ta: 'இந்தியாவில் பொதுவான படைப்பு வேலைக்கான உண்மையான வரம்புகள்.',
        hi: 'भारत में आम क्रिएटर काम की असली दरें, ताकि आप अंधेरे में मोलभाव न करें।',
      },
      content: {
        en: 'As a rough guide for small and emerging brands: a single product reel from a newer creator is ₹1,500 to ₹3,000. From an experienced creator with proven conversions, ₹5,000 to ₹15,000. A photo set of eight to twelve images, ₹4,000 to ₹12,000. A voiceover of about a minute, ₹500 to ₹2,000.\n\nUsage rights for paid advertising should add thirty to fifty percent on top. These are ranges, not rules - and importantly, your rate rises with proof, not with time served. A creator with six months of experience and a screenshot showing 28 sales can charge more than someone with three years and no numbers.',
        ta: 'சிறிய, வளரும் நிறுவனங்களுக்கான தோராயமான வழிகாட்டி: புதிய படைப்பாளியிடமிருந்து ஒரு பொருள் ரீல் ₹1,500 முதல் ₹3,000 வரை. நிரூபிக்கப்பட்ட விற்பனையுள்ள அனுபவமிக்க படைப்பாளியிடமிருந்து ₹5,000 முதல் ₹15,000 வரை. எட்டு முதல் பன்னிரண்டு படங்கள் கொண்ட தொகுப்பு ₹4,000 முதல் ₹12,000 வரை.\n\nபணம் செலுத்தும் விளம்பரத்திற்கான உரிமைகள் முப்பது முதல் ஐம்பது சதவீதம் கூடுதலாகச் சேர்க்க வேண்டும். இவை வரம்புகள், விதிகள் அல்ல - உங்கள் கட்டணம் அனுபவ காலத்தால் அல்ல, சான்றால் உயர்கிறது.',
        hi: 'छोटे और उभरते ब्रांड के लिए मोटा अनुमान: नए क्रिएटर से एक प्रोडक्ट रील ₹1,500 से ₹3,000। साबित बिक्री वाले अनुभवी क्रिएटर से ₹5,000 से ₹15,000। आठ से बारह तस्वीरों का सेट ₹4,000 से ₹12,000। लगभग एक मिनट का वॉइसओवर ₹500 से ₹2,000।\n\nपेड विज्ञापन के अधिकार पर तीस से पचास प्रतिशत अतिरिक्त जोड़ें। ये दरें हैं, नियम नहीं - और आपकी दर अनुभव के सालों से नहीं, सबूत से बढ़ती है।',
      },
      keyConcepts: [
        { en: 'Market ranges, not fixed prices', ta: 'சந்தை வரம்புகள், நிலையான விலைகள் அல்ல', hi: 'बाज़ार की दरें, तय क़ीमतें नहीं' },
        { en: 'Paid-ads usage adds 30-50%', ta: 'விளம்பர உரிமைகள் 30-50% சேர்க்கும்', hi: 'विज्ञापन अधिकार 30-50% जोड़ते हैं' },
        { en: 'Proof raises your rate faster than years', ta: 'ஆண்டுகளை விட சான்று கட்டணத்தை வேகமாக உயர்த்தும்', hi: 'सालों से ज़्यादा तेज़ी से सबूत दर बढ़ाता है' },
      ],
      examples: [
        { en: 'Same reel, organic use only: ₹2,500. With six months of paid-ad rights: ₹3,500.', ta: 'அதே ரீல், இயற்கை பயன்பாடு மட்டும்: ₹2,500. ஆறு மாத விளம்பர உரிமைகளுடன்: ₹3,500.', hi: 'वही रील, सिर्फ़ ऑर्गैनिक: ₹2,500। छह महीने के विज्ञापन अधिकार के साथ: ₹3,500।' },
        { en: '"My last reel drove 28 sales" moves a quote from ₹2,000 to ₹5,000 more effectively than any portfolio.', ta: '"என் கடைசி ரீல் 28 விற்பனைகளைக் கொண்டு வந்தது" என்பது எந்த போர்ட்ஃபோலியோவையும் விட விலையை உயர்த்தும்.', hi: '"मेरी पिछली रील ने 28 बिक्री कराई" किसी भी पोर्टफ़ोलियो से ज़्यादा असरदार ढंग से दर बढ़ाता है।' },
      ],
      steps: [
        { en: 'Place yourself honestly in the range for your experience.', ta: 'உங்கள் அனுபவத்திற்கான வரம்பில் நேர்மையாக உங்களை வையுங்கள்.', hi: 'अपने अनुभव की सीमा में ख़ुद को ईमानदारी से रखें।' },
        { en: 'Add a usage-rights line to every quote.', ta: 'ஒவ்வொரு விலைப் பட்டியலிலும் உரிமைகள் வரியைச் சேருங்கள்.', hi: 'हर कोटेशन में अधिकार की एक लाइन जोड़ें।' },
        { en: 'Collect one number from every project to justify your next raise.', ta: 'அடுத்த உயர்வுக்கு ஒவ்வொரு திட்டத்திலிருந்தும் ஒரு எண்ணைச் சேகரியுங்கள்.', hi: 'अगली बढ़ोतरी के लिए हर प्रोजेक्ट से एक आँकड़ा जुटाएँ।' },
      ],
      keyTakeaways: [
        { en: 'Charge extra for paid advertising rights - always.', ta: 'விளம்பர உரிமைகளுக்கு எப்போதும் கூடுதலாகக் கேளுங்கள்.', hi: 'विज्ञापन अधिकारों के लिए हमेशा अतिरिक्त लें।' },
        { en: 'Proof of conversions moves your rate more than years of experience.', ta: 'அனுபவ ஆண்டுகளை விட விற்பனைச் சான்று உங்கள் கட்டணத்தை உயர்த்தும்.', hi: 'अनुभव के सालों से ज़्यादा बिक्री का सबूत दर बढ़ाता है।' },
      ],
    },
    {
      durationMinutes: 5,
      title: { en: 'Saying the number', ta: 'எண்ணைச் சொல்லுதல்', hi: 'संख्या बोलना' },
      summary: {
        en: 'The hardest and most valuable skill in this course.',
        ta: 'இந்தப் பாடத்தின் மிகக் கடினமான, மிக மதிப்புமிக்க திறன்.',
        hi: 'इस कोर्स का सबसे कठिन और सबसे मूल्यवान कौशल।',
      },
      content: {
        en: 'State the number and then stop talking. Do not apologise for it, do not explain it unless you are asked, and never lower it in the same message. The silence after a price feels much longer to you than it does to the person reading it.\n\nIf the budget genuinely does not fit, reduce what you deliver rather than what you charge - fewer photos, no raw files, a shorter licence, one revision instead of three. This keeps your rate intact for the next client and teaches this one that your price is attached to scope rather than to how firmly they push.',
        ta: 'எண்ணைச் சொல்லிவிட்டு பேசுவதை நிறுத்துங்கள். மன்னிப்பு கேட்காதீர்கள், கேட்கப்படாத வரை விளக்காதீர்கள், அதே செய்தியில் ஒருபோதும் குறைக்காதீர்கள். விலைக்குப் பிறகான அமைதி, படிப்பவரை விட உங்களுக்கே நீளமாகத் தோன்றும்.\n\nபட்ஜெட் உண்மையில் பொருந்தவில்லை என்றால், கட்டணத்தை அல்ல, நீங்கள் வழங்குவதைக் குறையுங்கள் - குறைவான படங்கள், மூலக் கோப்புகள் இல்லை, குறுகிய உரிமம், மூன்றுக்குப் பதிலாக ஒரு திருத்தம். இது அடுத்த வாடிக்கையாளருக்கு உங்கள் கட்டணத்தைப் பாதுகாக்கிறது.',
        hi: 'संख्या बोलें और फिर चुप हो जाएँ। उसके लिए माफ़ी न माँगें, बिना पूछे सफ़ाई न दें, और उसी संदेश में उसे कभी कम न करें। क़ीमत के बाद की चुप्पी आपको पढ़ने वाले से कहीं ज़्यादा लंबी लगती है।\n\nअगर बजट सचमुच नहीं बैठता, तो दर नहीं, डिलीवरी घटाएँ - कम तस्वीरें, रॉ फ़ाइल नहीं, छोटा लाइसेंस, तीन के बजाय एक बदलाव। इससे अगले क्लाइंट के लिए आपकी दर बची रहती है।',
      },
      keyConcepts: [
        { en: 'State the price, then stop', ta: 'விலையைச் சொல்லி, நிறுத்துங்கள்', hi: 'क़ीमत बोलें, फिर रुकें' },
        { en: 'Reduce scope, never rate', ta: 'கட்டணத்தை அல்ல, வேலையின் அளவைக் குறையுங்கள்', hi: 'दर नहीं, काम का दायरा घटाएँ' },
        { en: 'Price is attached to scope, not to pressure', ta: 'விலை அழுத்தத்துடன் அல்ல, வேலையின் அளவுடன் இணைந்தது', hi: 'क़ीमत दबाव से नहीं, दायरे से जुड़ी है' },
      ],
      examples: [
        { en: '"That would be ₹3,500 including raw files and six months of organic use." Full stop. Send.', ta: '"மூலக் கோப்புகள் மற்றும் ஆறு மாத பயன்பாடு உட்பட ₹3,500." முற்றுப்புள்ளி. அனுப்புங்கள்.', hi: '"रॉ फ़ाइल और छह महीने के उपयोग सहित ₹3,500।" पूर्ण विराम। भेजें।' },
        { en: 'If they say it is too much: "I can do ₹2,500 without the raw files and with one revision."', ta: 'அதிகம் என்றால்: "மூலக் கோப்புகள் இல்லாமல், ஒரு திருத்தத்துடன் ₹2,500 செய்ய முடியும்."', hi: 'अगर वे कहें ज़्यादा है: "रॉ फ़ाइल के बिना और एक बदलाव के साथ ₹2,500 कर सकती हूँ।"' },
      ],
      steps: [
        { en: 'Write the quote as one short sentence with the scope in it.', ta: 'வேலையின் அளவுடன் ஒரு குறுகிய வாக்கியமாக விலையை எழுதுங்கள்.', hi: 'दायरे सहित एक छोटे वाक्य में कोटेशन लिखें।' },
        { en: 'Delete any apology or justification before sending.', ta: 'அனுப்பும் முன் மன்னிப்பு அல்லது நியாயப்படுத்தலை நீக்குங்கள்.', hi: 'भेजने से पहले माफ़ी या सफ़ाई हटा दें।' },
        { en: 'If pushed, respond with a smaller scope at a lower price.', ta: 'அழுத்தம் வந்தால், குறைந்த விலைக்குக் குறைந்த வேலையை முன்வையுங்கள்.', hi: 'दबाव पड़े तो कम क़ीमत पर छोटा दायरा दें।' },
      ],
      keyTakeaways: [
        { en: 'State the price, then stop talking.', ta: 'விலையைச் சொல்லி, பேசுவதை நிறுத்துங்கள்.', hi: 'क़ीमत बोलें, फिर बोलना बंद करें।' },
        { en: 'Reduce scope, never rate.', ta: 'கட்டணத்தை அல்ல, வேலையின் அளவைக் குறையுங்கள்.', hi: 'दर नहीं, दायरा घटाएँ।' },
      ],
      flow: {
        shape: 'vertical',
        title: { en: 'When they say it is too expensive', ta: 'அது விலை அதிகம் என்று சொல்லும்போது', hi: 'जब वे कहें कि यह महँगा है' },
        nodes: [
          { label: { en: 'They push back on price', ta: 'விலையை எதிர்க்கிறார்கள்', hi: 'वे क़ीमत पर आपत्ति करते हैं' } },
          { label: { en: 'Do not lower the rate', ta: 'கட்டணத்தைக் குறைக்காதீர்கள்', hi: 'दर कम न करें' } },
          { label: { en: 'Offer a smaller scope', ta: 'குறைவான வேலையை முன்வையுங்கள்', hi: 'छोटा दायरा दें' }, note: { en: 'Fewer assets, shorter licence', ta: 'குறைவான கோப்புகள், குறுகிய உரிமம்', hi: 'कम फ़ाइलें, छोटा लाइसेंस' } },
          { label: { en: 'They accept, or they leave', ta: 'ஏற்கிறார்கள், அல்லது விலகுகிறார்கள்', hi: 'वे मानेंगे, या चले जाएँगे' }, note: { en: 'Both outcomes protect your rate', ta: 'இரு முடிவுகளும் உங்கள் கட்டணத்தைப் பாதுகாக்கும்', hi: 'दोनों नतीजे आपकी दर बचाते हैं' } },
        ],
      },
    },
    {
      durationMinutes: 5,
      title: { en: 'Pricing usage rights', ta: 'பயன்பாட்டு உரிமைகளுக்கு விலை நிர்ணயித்தல்', hi: 'उपयोग अधिकारों की क़ीमत' },
      summary: {
        en: 'You are not selling a video. You are selling permission to use it.',
        ta: 'நீங்கள் ஒரு வீடியோவை விற்கவில்லை. அதைப் பயன்படுத்தும் அனுமதியை விற்கிறீர்கள்.',
        hi: 'आप वीडियो नहीं बेच रहीं। आप उसे इस्तेमाल करने की अनुमति बेच रही हैं।',
      },
      content: {
        en: 'Organic use means the brand posts your content on their own page. Paid use means they put advertising money behind it, which is worth far more to them because it is now a media asset rather than a post. Perpetual means forever, and forever should never be the cheapest option.\n\nAlways know which one you have agreed to, and put it in writing before you shoot. A creator who charges ₹2,000 for a reel and unknowingly grants perpetual paid-advertising rights has sold a media asset for the price of a post. And always, in every agreement, keep the right to show the work in your own portfolio.',
        ta: 'இயற்கை பயன்பாடு என்றால் நிறுவனம் தன் பக்கத்தில் பதிவிடுவது. பணம் செலுத்தும் பயன்பாடு என்றால் அதன் பின்னால் விளம்பரப் பணத்தை வைப்பது, இது அவர்களுக்கு மிக மதிப்புமிக்கது. நிரந்தரம் என்றால் என்றென்றும், என்றென்றும் ஒருபோதும் மலிவான விருப்பமாக இருக்கக்கூடாது.\n\nநீங்கள் எதற்கு ஒப்புக்கொண்டீர்கள் என்பதை எப்போதும் அறிந்து, படமாக்கும் முன் எழுத்தில் வையுங்கள். ஒரு ரீலுக்கு ₹2,000 வாங்கி, தெரியாமல் நிரந்தர விளம்பர உரிமைகளை வழங்கும் படைப்பாளி, ஒரு பதிவின் விலைக்கு ஊடகச் சொத்தை விற்றுள்ளார்.',
        hi: 'ऑर्गैनिक उपयोग यानी ब्रांड आपका कंटेंट अपने पेज पर डालता है। पेड उपयोग यानी वे उसके पीछे विज्ञापन का पैसा लगाते हैं, जो उनके लिए कहीं ज़्यादा क़ीमती है। परपेचुअल यानी हमेशा के लिए, और हमेशा कभी सबसे सस्ता विकल्प नहीं होना चाहिए।\n\nहमेशा जानें कि आपने किसके लिए हाँ कही, और शूट से पहले लिखवाएँ। जो क्रिएटर ₹2,000 में रील देकर अनजाने में परपेचुअल विज्ञापन अधिकार दे देती है, उसने एक पोस्ट की क़ीमत में मीडिया एसेट बेच दी।',
      },
      keyConcepts: [
        { en: 'Organic vs. paid vs. perpetual', ta: 'இயற்கை vs. பணம் செலுத்தும் vs. நிரந்தரம்', hi: 'ऑर्गैनिक बनाम पेड बनाम परपेचुअल' },
        { en: 'Duration is a price lever', ta: 'கால அளவு ஒரு விலை நெம்புகோல்', hi: 'अवधि क़ीमत तय करने का ज़रिया है' },
        { en: 'Always keep portfolio rights', ta: 'எப்போதும் போர்ட்ஃபோலியோ உரிமைகளை வைத்திருங்கள்', hi: 'पोर्टफ़ोलियो अधिकार हमेशा अपने पास रखें' },
      ],
      examples: [
        { en: 'Organic, 6 months: base price. Paid ads, 6 months: +40%. Paid ads, perpetual: +100% or more.', ta: 'இயற்கை, 6 மாதங்கள்: அடிப்படை விலை. விளம்பரம், 6 மாதங்கள்: +40%. விளம்பரம், நிரந்தரம்: +100% அல்லது அதிகம்.', hi: 'ऑर्गैनिक, 6 महीने: आधार क़ीमत। विज्ञापन, 6 महीने: +40%। विज्ञापन, हमेशा: +100% या ज़्यादा।' },
        { en: '"You may use this on your channels for 12 months, and I keep portfolio rights permanently."', ta: '"12 மாதங்களுக்கு உங்கள் சேனல்களில் பயன்படுத்தலாம், போர்ட்ஃபோலியோ உரிமைகள் நிரந்தரமாக என்னிடம் இருக்கும்."', hi: '"आप इसे 12 महीने अपने चैनलों पर इस्तेमाल कर सकते हैं, पोर्टफ़ोलियो अधिकार हमेशा मेरे पास रहेंगे।"' },
      ],
      steps: [
        { en: 'Ask where and for how long the content will be used.', ta: 'உள்ளடக்கம் எங்கே, எவ்வளவு காலம் பயன்படுத்தப்படும் என்று கேளுங்கள்.', hi: 'पूछें कि कंटेंट कहाँ और कितने समय इस्तेमाल होगा।' },
        { en: 'Price organic, paid and perpetual differently.', ta: 'இயற்கை, விளம்பரம், நிரந்தரம் - வெவ்வேறு விலை வையுங்கள்.', hi: 'ऑर्गैनिक, पेड और परपेचुअल की अलग क़ीमत रखें।' },
        { en: 'Put the terms in the message before you start shooting.', ta: 'படமாக்கத் தொடங்கும் முன் நிபந்தனைகளைச் செய்தியில் வையுங்கள்.', hi: 'शूट शुरू करने से पहले शर्तें संदेश में लिखें।' },
      ],
      keyTakeaways: [
        { en: 'Paid advertising rights cost more than organic use.', ta: 'விளம்பர உரிமைகள் இயற்கை பயன்பாட்டை விட விலை அதிகம்.', hi: 'विज्ञापन अधिकार ऑर्गैनिक उपयोग से महँगे हैं।' },
        { en: 'Never give up portfolio rights.', ta: 'போர்ட்ஃபோலியோ உரிமைகளை ஒருபோதும் விட்டுக்கொடுக்காதீர்கள்.', hi: 'पोर्टफ़ोलियो अधिकार कभी न छोड़ें।' },
      ],
    },
    {
      durationMinutes: 5,
      title: { en: 'Raising your rate without losing clients', ta: 'வாடிக்கையாளர்களை இழக்காமல் கட்டணத்தை உயர்த்துதல்', hi: 'क्लाइंट खोए बिना दर बढ़ाना' },
      summary: {
        en: 'When to raise, by how much, and how to say it.',
        ta: 'எப்போது உயர்த்துவது, எவ்வளவு, எப்படிச் சொல்வது.',
        hi: 'कब बढ़ाएँ, कितना, और कैसे कहें।',
      },
      content: {
        en: 'Raise your rate when you have evidence, not when you feel underpaid. Evidence is a delivered result, a repeat client, a waiting list, or a skill you did not have last quarter.\n\nRaise it for new clients first and existing ones later, with notice. A twenty to thirty percent increase is normal and rarely questioned when it comes with a reason: "My rate for reels is now ₹3,500 - the last three campaigns I worked on averaged 22 sales each." Some clients will leave. That is part of the process, and the ones who stay are the ones who were valuing the work correctly all along.',
        ta: 'குறைவாகச் சம்பாதிப்பதாக உணரும்போது அல்ல, சான்று இருக்கும்போது கட்டணத்தை உயர்த்துங்கள். சான்று என்பது வழங்கப்பட்ட முடிவு, மீண்டும் வரும் வாடிக்கையாளர், காத்திருப்புப் பட்டியல், அல்லது கடந்த காலாண்டில் இல்லாத ஒரு திறன்.\n\nமுதலில் புதிய வாடிக்கையாளர்களுக்கு, பின்னர் அறிவிப்புடன் இருப்பவர்களுக்கு உயர்த்துங்கள். இருபது முதல் முப்பது சதவீத உயர்வு இயல்பானது. சிலர் விலகுவார்கள். அது செயல்முறையின் ஒரு பகுதி, தங்குபவர்கள்தான் வேலையை சரியாக மதிப்பிட்டவர்கள்.',
        hi: 'दर तब बढ़ाएँ जब आपके पास सबूत हो, तब नहीं जब आपको कम मिलने का एहसास हो। सबूत यानी दिया गया नतीजा, दोबारा आया क्लाइंट, प्रतीक्षा सूची, या कोई नया कौशल।\n\nपहले नए क्लाइंट के लिए बढ़ाएँ, मौजूदा के लिए बाद में सूचना देकर। बीस से तीस प्रतिशत की बढ़ोतरी सामान्य है। कुछ क्लाइंट चले जाएँगे। यह प्रक्रिया का हिस्सा है, और जो रुकेंगे वही हैं जो काम की सही क़ीमत लगा रहे थे।',
      },
      keyConcepts: [
        { en: 'Raise on evidence, not on feeling', ta: 'உணர்வால் அல்ல, சான்றால் உயர்த்துங்கள்', hi: 'एहसास से नहीं, सबूत से बढ़ाएँ' },
        { en: 'New clients first, existing clients with notice', ta: 'முதலில் புதியவர்கள், பின்னர் அறிவிப்புடன் இருப்பவர்கள்', hi: 'पहले नए क्लाइंट, फिर सूचना देकर पुराने' },
        { en: 'Losing some clients is a sign it worked', ta: 'சிலரை இழப்பது வேலை செய்தது என்பதற்கான அறிகுறி', hi: 'कुछ क्लाइंट खोना संकेत है कि यह काम कर गया' },
      ],
      examples: [
        { en: '"From next month my reel rate is ₹3,500. Happy to keep the current rate for anything already booked."', ta: '"அடுத்த மாதம் முதல் என் ரீல் கட்டணம் ₹3,500. ஏற்கனவே பதிவு செய்ததற்கு தற்போதைய கட்டணம் தொடரும்."', hi: '"अगले महीने से मेरी रील दर ₹3,500 है। पहले से बुक काम पर मौजूदा दर जारी रहेगी।"' },
        { en: 'If nobody ever objects to your price, it is too low.', ta: 'உங்கள் விலையை யாரும் எதிர்க்கவில்லை என்றால், அது மிகக் குறைவு.', hi: 'अगर कोई कभी आपकी क़ीमत पर आपत्ति न करे, तो वह बहुत कम है।' },
      ],
      steps: [
        { en: 'Collect three results you can quote.', ta: 'மேற்கோள் காட்டக்கூடிய மூன்று முடிவுகளைச் சேகரியுங்கள்.', hi: 'तीन नतीजे जुटाएँ जिन्हें आप बता सकें।' },
        { en: 'Set the new rate for the next new enquiry.', ta: 'அடுத்த புதிய விசாரணைக்குப் புதிய கட்டணத்தை அமையுங்கள்.', hi: 'अगली नई पूछताछ के लिए नई दर तय करें।' },
        { en: 'Give existing clients one month of notice.', ta: 'இருக்கும் வாடிக்கையாளர்களுக்கு ஒரு மாத அறிவிப்பு தாருங்கள்.', hi: 'मौजूदा क्लाइंट को एक महीने की सूचना दें।' },
        { en: 'Expect to lose one or two, and let them go.', ta: 'ஒன்றிரண்டை இழப்பீர்கள் என எதிர்பாருங்கள், விட்டுவிடுங்கள்.', hi: 'एक-दो खोने की उम्मीद रखें, और उन्हें जाने दें।' },
      ],
      keyTakeaways: [
        { en: 'Raise your rate on evidence, and say the reason out loud.', ta: 'சான்றின் அடிப்படையில் கட்டணத்தை உயர்த்தி, காரணத்தைச் சொல்லுங்கள்.', hi: 'सबूत के आधार पर दर बढ़ाएँ, और वजह बताएँ।' },
        { en: 'If nobody ever objects to your price, it is too low.', ta: 'யாரும் உங்கள் விலையை எதிர்க்கவில்லை என்றால், அது மிகக் குறைவு.', hi: 'अगर कोई कभी आपत्ति न करे, तो क़ीमत बहुत कम है।' },
      ],
    },
  ],
};
