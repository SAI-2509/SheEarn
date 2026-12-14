import { CourseSeed } from './types';

export const ugcContentCreation: CourseSeed = {
  slug: 'ugc-content-creation',
  category: 'Content',
  difficulty: 'Beginner',
  skillsTaught: ['Content Creation', 'Video Editing'],
  title: {
    en: 'UGC Content Creation',
    ta: 'UGC உள்ளடக்க உருவாக்கம்',
    hi: 'UGC कंटेंट क्रिएशन',
  },
  description: {
    en: 'Making content brands use in their own advertising, even if nobody follows you.',
    ta: 'யாரும் உங்களைப் பின்தொடராவிட்டாலும், நிறுவனங்கள் தங்கள் விளம்பரத்தில் பயன்படுத்தும் உள்ளடக்கத்தை உருவாக்குதல்.',
    hi: 'ऐसा कंटेंट बनाना जिसे ब्रांड अपने विज्ञापन में इस्तेमाल करें, चाहे आपको कोई फ़ॉलो न करता हो।',
  },
  modules: [
    {
      durationMinutes: 5,
      title: { en: 'What UGC is, and why followers are irrelevant', ta: 'UGC என்றால் என்ன, பின்தொடர்பவர்கள் ஏன் முக்கியமல்ல', hi: 'UGC क्या है, और फ़ॉलोअर क्यों मायने नहीं रखते' },
      summary: {
        en: 'You are being paid for the content, not for your audience.',
        ta: 'உங்கள் பார்வையாளர்களுக்காக அல்ல, உள்ளடக்கத்திற்காக உங்களுக்குப் பணம் தரப்படுகிறது.',
        hi: 'आपको कंटेंट के पैसे मिल रहे हैं, आपके दर्शकों के नहीं।',
      },
      content: {
        en: 'User-generated content is content you make for a brand to post on their own channels. The brand supplies the audience. You supply the craft.\n\nThis is the single best entry point into paid creator work for someone with no following, and it is the reason this platform exists. A brand with 80,000 followers does not need your 200 - it needs a video that looks like a real person made it, because that is what outperforms studio advertising. Your follower count is not a qualification for this work, and any brand that treats it as one is buying reach, not content.',
        ta: 'பயனர் உருவாக்கிய உள்ளடக்கம் என்பது நிறுவனம் தன் சேனல்களில் பதிவிட நீங்கள் உருவாக்கும் உள்ளடக்கம். நிறுவனம் பார்வையாளர்களைத் தருகிறது. நீங்கள் திறனைத் தருகிறீர்கள்.\n\nபின்தொடர்பவர்கள் இல்லாத ஒருவருக்கு ஊதியம் பெறும் படைப்பு வேலைக்கான சிறந்த நுழைவாயில் இது. 80,000 பின்தொடர்பவர்கள் உள்ள நிறுவனத்திற்கு உங்கள் 200 தேவையில்லை - உண்மையான ஒருவர் செய்தது போலத் தோன்றும் வீடியோ தேவை, ஏனெனில் அதுதான் ஸ்டுடியோ விளம்பரத்தை விட நன்றாக வேலை செய்கிறது.',
        hi: 'यूज़र-जनरेटेड कंटेंट वह है जो आप किसी ब्रांड के लिए बनाती हैं ताकि वे उसे अपने चैनलों पर डालें। दर्शक ब्रांड देता है। हुनर आप देती हैं।\n\nबिना फ़ॉलोअर वाले व्यक्ति के लिए पेड क्रिएटर काम में यही सबसे अच्छा प्रवेश द्वार है, और इसी वजह से यह प्लेटफ़ॉर्म मौजूद है। 80,000 फ़ॉलोअर वाले ब्रांड को आपके 200 नहीं चाहिए - उसे ऐसा वीडियो चाहिए जो लगे कि किसी असली इंसान ने बनाया है।',
      },
      keyConcepts: [
        { en: 'UGC pays for the asset, not for reach', ta: 'UGC சென்றடைவுக்கு அல்ல, சொத்துக்குப் பணம் தருகிறது', hi: 'UGC पहुँच के नहीं, एसेट के पैसे देता है' },
        { en: 'The brand supplies the audience', ta: 'நிறுவனம் பார்வையாளர்களைத் தருகிறது', hi: 'दर्शक ब्रांड देता है' },
        { en: 'Authenticity outperforms production value', ta: 'தயாரிப்புத் தரத்தை விட உண்மைத்தன்மை சிறந்தது', hi: 'प्रोडक्शन क्वालिटी से ज़्यादा असली लगना चलता है' },
      ],
      examples: [
        { en: 'A creator with 45 followers earning ₹2,500 per reel is completely normal in UGC work.', ta: '45 பின்தொடர்பவர்கள் உள்ள படைப்பாளி ஒரு ரீலுக்கு ₹2,500 சம்பாதிப்பது UGC வேலையில் முற்றிலும் இயல்பானது.', hi: 'UGC काम में 45 फ़ॉलोअर वाली क्रिएटर का प्रति रील ₹2,500 कमाना बिल्कुल सामान्य है।' },
        { en: 'Brands often ask you NOT to post it on your own page, because they want exclusivity.', ta: 'உங்கள் பக்கத்தில் பதிவிட வேண்டாம் என்று நிறுவனங்கள் அடிக்கடி கேட்கின்றன, ஏனெனில் அவர்களுக்குப் பிரத்யேகத்தன்மை வேண்டும்.', hi: 'ब्रांड अक्सर कहते हैं कि इसे अपने पेज पर न डालें, क्योंकि उन्हें विशेष अधिकार चाहिए।' },
      ],
      steps: [
        { en: 'Stop listing your follower count in applications.', ta: 'விண்ணப்பங்களில் பின்தொடர்பவர் எண்ணிக்கையைக் குறிப்பிடுவதை நிறுத்துங்கள்.', hi: 'आवेदन में फ़ॉलोअर संख्या लिखना बंद करें।' },
        { en: 'Lead with your craft: what you shoot and how you edit.', ta: 'உங்கள் திறனுடன் தொடங்குங்கள்: எதைப் படமாக்குகிறீர்கள், எப்படித் தொகுக்கிறீர்கள்.', hi: 'अपने हुनर से शुरू करें: आप क्या शूट करती हैं और कैसे एडिट करती हैं।' },
        { en: 'Apply to campaigns marked beginner friendly first.', ta: 'முதலில் தொடக்கநிலைக்கு ஏற்ற பிரச்சாரங்களுக்கு விண்ணப்பியுங்கள்.', hi: 'पहले "बिगिनर फ़्रेंडली" कैंपेन में आवेदन करें।' },
      ],
      keyTakeaways: [
        { en: 'UGC pays for the asset, not for reach.', ta: 'UGC சென்றடைவுக்கு அல்ல, சொத்துக்குப் பணம் தருகிறது.', hi: 'UGC पहुँच के नहीं, एसेट के पैसे देता है।' },
        { en: 'Zero followers is not a disqualification.', ta: 'பூஜ்ஜிய பின்தொடர்பவர்கள் தகுதியின்மை அல்ல.', hi: 'शून्य फ़ॉलोअर होना अयोग्यता नहीं है।' },
      ],
      flow: {
        shape: 'vertical',
        title: { en: 'Who does what in a UGC job', ta: 'UGC வேலையில் யார் என்ன செய்கிறார்கள்', hi: 'UGC काम में कौन क्या करता है' },
        nodes: [
          { label: { en: 'Brand writes the brief', ta: 'நிறுவனம் விவரக்குறிப்பை எழுதுகிறது', hi: 'ब्रांड ब्रीफ़ लिखता है' } },
          { label: { en: 'You create the content', ta: 'நீங்கள் உள்ளடக்கத்தை உருவாக்குகிறீர்கள்', hi: 'आप कंटेंट बनाती हैं' }, note: { en: 'This is what you are paid for', ta: 'இதற்குத்தான் உங்களுக்குப் பணம்', hi: 'इसी के आपको पैसे मिलते हैं' } },
          { label: { en: 'Brand posts it', ta: 'நிறுவனம் பதிவிடுகிறது', hi: 'ब्रांड उसे पोस्ट करता है' }, note: { en: 'On their channels, to their audience', ta: 'அவர்கள் சேனல்களில், அவர்கள் பார்வையாளர்களுக்கு', hi: 'अपने चैनल पर, अपने दर्शकों को' } },
          { label: { en: 'You get paid and add it to your portfolio', ta: 'நீங்கள் பணம் பெற்று போர்ட்ஃபோலியோவில் சேர்க்கிறீர்கள்', hi: 'आपको भुगतान मिलता है और यह पोर्टफ़ोलियो में जुड़ता है' } },
        ],
      },
    },
    {
      durationMinutes: 6,
      title: { en: 'Building a portfolio with no clients', ta: 'வாடிக்கையாளர்கள் இல்லாமல் போர்ட்ஃபோலியோவை உருவாக்குதல்', hi: 'बिना क्लाइंट के पोर्टफ़ोलियो बनाना' },
      summary: {
        en: 'The chicken-and-egg problem, solved in a weekend.',
        ta: 'முட்டையா கோழியா என்ற பிரச்சினை, ஒரு வார இறுதியில் தீர்க்கப்பட்டது.',
        hi: 'पहले मुर्गी या अंडा वाली समस्या, एक वीकेंड में हल।',
      },
      content: {
        en: 'You cannot get hired without samples, and you cannot get samples without being hired. The way out is simple and nobody minds: pick three products you already own and make content for them as though you had been commissioned.\n\nBrands cannot tell the difference and do not care. What they are looking at is whether you can light a shot, hold focus, cut to a rhythm and write a caption. Three speculative pieces have started more creator careers than any amount of waiting for a first client. Label them honestly as speculative work in your portfolio - it costs you nothing and it reads as confidence.',
        ta: 'மாதிரிகள் இல்லாமல் வேலை கிடைக்காது, வேலை இல்லாமல் மாதிரிகள் கிடைக்காது. வெளியேறும் வழி எளிது: நீங்கள் ஏற்கனவே வைத்திருக்கும் மூன்று பொருட்களைத் தேர்ந்தெடுத்து, உங்களுக்கு வேலை வழங்கப்பட்டது போல உள்ளடக்கத்தை உருவாக்குங்கள்.\n\nநிறுவனங்களால் வேறுபாட்டைச் சொல்ல முடியாது, அவர்கள் கவலைப்படுவதுமில்லை. நீங்கள் ஒளியை அமைக்க, ஃபோகஸ் வைக்க, தாளத்திற்கேற்ப வெட்ட முடியுமா என்பதைத்தான் அவர்கள் பார்க்கிறார்கள். மூன்று ஊக மாதிரிகள், முதல் வாடிக்கையாளருக்குக் காத்திருப்பதை விட அதிக படைப்பாளர்களின் பயணத்தைத் தொடங்கியுள்ளன.',
        hi: 'बिना सैंपल के काम नहीं मिलता, और बिना काम के सैंपल नहीं बनते। रास्ता आसान है: तीन ऐसे प्रोडक्ट चुनें जो पहले से आपके पास हैं और उनके लिए ऐसे कंटेंट बनाएँ जैसे आपको काम मिला हो।\n\nब्रांड फ़र्क़ नहीं बता सकते और उन्हें परवाह भी नहीं। वे देखते हैं कि आप रोशनी संभाल सकती हैं, फ़ोकस रख सकती हैं, लय में काट सकती हैं। तीन नमूनों ने पहले क्लाइंट के इंतज़ार से कहीं ज़्यादा करियर शुरू किए हैं।',
      },
      keyConcepts: [
        { en: 'Speculative work is a legitimate portfolio', ta: 'ஊக வேலை ஒரு முறையான போர்ட்ஃபோலியோ', hi: 'नमूना काम एक वैध पोर्टफ़ोलियो है' },
        { en: 'Three strong pieces are enough to start', ta: 'தொடங்க மூன்று வலுவான படைப்புகள் போதும்', hi: 'शुरू करने के लिए तीन अच्छे नमूने काफ़ी हैं' },
        { en: 'Label speculative work honestly', ta: 'ஊக வேலையை நேர்மையாகக் குறிப்பிடுங்கள்', hi: 'नमूना काम को ईमानदारी से लेबल करें' },
      ],
      examples: [
        { en: 'A face wash, a pair of earrings and a packet of tea from your own shelf make three completely different-looking samples.', ta: 'உங்கள் அலமாரியிலிருந்து ஒரு முகம் கழுவும் திரவம், ஒரு ஜோடி காதணி, ஒரு தேநீர் பொட்டலம் - மூன்று முற்றிலும் வேறுபட்ட மாதிரிகள்.', hi: 'आपकी अलमारी से एक फ़ेस वॉश, एक जोड़ी बाली और चाय का पैकेट - तीन बिल्कुल अलग दिखने वाले नमूने।' },
        { en: '"Speculative work - not a paid campaign" under a sample loses you nothing and gains you trust.', ta: '"ஊக வேலை - ஊதியம் பெற்ற பிரச்சாரம் அல்ல" என்று குறிப்பிடுவது எதையும் இழக்காமல் நம்பிக்கையைத் தரும்.', hi: 'नमूने के नीचे "स्पेकुलेटिव काम - पेड कैंपेन नहीं" लिखना कुछ नहीं गँवाता, भरोसा देता है।' },
      ],
      steps: [
        { en: 'Pick three products you own, in three different categories.', ta: 'மூன்று வெவ்வேறு வகைகளில் உங்களிடம் உள்ள மூன்று பொருட்களைத் தேர்ந்தெடுங்கள்.', hi: 'तीन अलग श्रेणियों के तीन प्रोडक्ट चुनें जो आपके पास हैं।' },
        { en: 'Write a brief for each as if a brand had sent it.', ta: 'ஒவ்வொன்றுக்கும் நிறுவனம் அனுப்பியது போல ஒரு விவரக்குறிப்பை எழுதுங்கள்.', hi: 'हर एक के लिए ऐसे ब्रीफ़ लिखें जैसे ब्रांड ने भेजा हो।' },
        { en: 'Shoot and edit each to a real deadline.', ta: 'ஒவ்வொன்றையும் உண்மையான காலக்கெடுவுக்குள் படமாக்கித் தொகுங்கள்.', hi: 'हर एक को असली डेडलाइन के भीतर शूट और एडिट करें।' },
        { en: 'Add all three to your portfolio as Proof of Work.', ta: 'மூன்றையும் உங்கள் போர்ட்ஃபோலியோவில் Proof of Work ஆகச் சேருங்கள்.', hi: 'तीनों को Proof of Work के तौर पर पोर्टफ़ोलियो में जोड़ें।' },
      ],
      keyTakeaways: [
        { en: 'Make speculative work for products you already own.', ta: 'உங்களிடம் உள்ள பொருட்களுக்கு ஊக வேலை செய்யுங்கள்.', hi: 'अपने पास मौजूद प्रोडक्ट के लिए नमूना काम बनाएँ।' },
        { en: 'A portfolio of three is enough to start applying.', ta: 'விண்ணப்பிக்கத் தொடங்க மூன்று போதும்.', hi: 'आवेदन शुरू करने के लिए तीन काफ़ी हैं।' },
      ],
      flow: {
        shape: 'vertical',
        title: { en: 'Breaking the no-portfolio deadlock', ta: 'போர்ட்ஃபோலியோ இல்லாத முட்டுக்கட்டையை உடைத்தல்', hi: 'बिना पोर्टफ़ोलियो वाली अड़चन तोड़ना' },
        nodes: [
          { label: { en: 'No clients, no samples', ta: 'வாடிக்கையாளர் இல்லை, மாதிரிகள் இல்லை', hi: 'न क्लाइंट, न नमूने' } },
          { label: { en: 'Pick 3 products you own', ta: 'உங்களிடம் உள்ள 3 பொருட்களைத் தேர்ந்தெடுங்கள்', hi: 'अपने 3 प्रोडक्ट चुनें' } },
          { label: { en: 'Write your own brief', ta: 'உங்கள் சொந்த விவரக்குறிப்பை எழுதுங்கள்', hi: 'अपना ब्रीफ़ ख़ुद लिखें' } },
          { label: { en: 'Shoot to a deadline', ta: 'காலக்கெடுவுக்குள் படமாக்குங்கள்', hi: 'डेडलाइन में शूट करें' } },
          { label: { en: 'Publish as Proof of Work', ta: 'Proof of Work ஆக வெளியிடுங்கள்', hi: 'Proof of Work के रूप में डालें' } },
          { label: { en: 'Apply with evidence', ta: 'சான்றுடன் விண்ணப்பியுங்கள்', hi: 'सबूत के साथ आवेदन करें' } },
        ],
      },
    },
    {
      durationMinutes: 5,
      title: { en: 'Reading a brief properly', ta: 'விவரக்குறிப்பைச் சரியாகப் படித்தல்', hi: 'ब्रीफ़ को ठीक से पढ़ना' },
      summary: {
        en: 'Most rejected submissions failed the brief, not the craft.',
        ta: 'நிராகரிக்கப்பட்ட பெரும்பாலான சமர்ப்பிப்புகள் திறனில் அல்ல, விவரக்குறிப்பில் தோல்வியடைந்தவை.',
        hi: 'ज़्यादातर ठुकराए गए काम हुनर में नहीं, ब्रीफ़ में चूके थे।',
      },
      content: {
        en: 'When a brand rejects work, it is usually not because the video was bad. It is because the video was not the video they asked for. Aspect ratio wrong, mandatory line missing, a claim included that legal will not allow.\n\nRead the brief twice: once for the creative idea, once with a highlighter for the non-negotiables. Make a checklist of every "must" and every "must not", and check the finished file against it before you send. This one habit separates creators who get rehired from creators who do not, more reliably than talent does.',
        ta: 'ஒரு நிறுவனம் வேலையை நிராகரிக்கும்போது, அது பொதுவாக வீடியோ மோசமாக இருந்ததால் அல்ல. அவர்கள் கேட்ட வீடியோ அது இல்லாததால். தவறான விகிதம், கட்டாய வரி இல்லை, சட்டப்பூர்வமாக அனுமதிக்கப்படாத உரிமைகோரல்.\n\nவிவரக்குறிப்பை இரு முறை படியுங்கள்: ஒரு முறை படைப்பு யோசனைக்காக, ஒரு முறை பேச்சுவார்த்தைக்கு இடமில்லாதவற்றைக் குறிக்க. ஒவ்வொரு "வேண்டும்", "கூடாது" என்பதற்கும் ஒரு சரிபார்ப்புப் பட்டியலை உருவாக்குங்கள்.',
        hi: 'जब ब्रांड काम ठुकराता है, तो आमतौर पर वजह यह नहीं होती कि वीडियो ख़राब था। वजह यह होती है कि वह वीडियो नहीं था जो उन्होंने माँगा था। ग़लत आस्पेक्ट रेशियो, अनिवार्य लाइन ग़ायब, ऐसा दावा जो क़ानूनी तौर पर मना है।\n\nब्रीफ़ दो बार पढ़ें: एक बार रचनात्मक विचार के लिए, एक बार हाइलाइटर लेकर उन बातों के लिए जिन पर समझौता नहीं। हर "करना है" और "नहीं करना है" की चेकलिस्ट बनाएँ।',
      },
      keyConcepts: [
        { en: 'Non-negotiables vs. creative freedom', ta: 'மாற்ற முடியாதவை vs. படைப்புச் சுதந்திரம்', hi: 'अनिवार्य बातें बनाम रचनात्मक आज़ादी' },
        { en: 'Mandatory lines and forbidden claims', ta: 'கட்டாய வரிகளும் தடைசெய்யப்பட்ட உரிமைகோரல்களும்', hi: 'अनिवार्य लाइनें और वर्जित दावे' },
        { en: 'A checklist beats memory', ta: 'நினைவை விட சரிபார்ப்புப் பட்டியல் சிறந்தது', hi: 'याददाश्त से बेहतर है चेकलिस्ट' },
      ],
      examples: [
        { en: 'A brief saying "do not claim it treats acne" means exactly that - saying "cleared my acne" gets the work rejected.', ta: '"முகப்பருவைக் குணப்படுத்தும் என்று சொல்ல வேண்டாம்" என்றால் அதுதான் அர்த்தம் - "என் பருக்களைப் போக்கியது" என்றால் வேலை நிராகரிக்கப்படும்.', hi: '"मुहाँसे ठीक करने का दावा न करें" का मतलब बिल्कुल वही है - "मेरे मुहाँसे साफ़ हुए" कहने पर काम ठुकरा दिया जाएगा।' },
        { en: '9:16 means 9:16. A 4:5 video, however good, will be sent back.', ta: '9:16 என்றால் 9:16. 4:5 வீடியோ, எவ்வளவு நன்றாக இருந்தாலும், திருப்பி அனுப்பப்படும்.', hi: '9:16 का मतलब 9:16। 4:5 वीडियो चाहे कितना अच्छा हो, वापस आएगा।' },
      ],
      steps: [
        { en: 'Read the brief once for the idea.', ta: 'யோசனைக்காக விவரக்குறிப்பை ஒரு முறை படியுங்கள்.', hi: 'विचार के लिए ब्रीफ़ एक बार पढ़ें।' },
        { en: 'Read it again and list every must and must-not.', ta: 'மீண்டும் படித்து ஒவ்வொரு "வேண்டும்", "கூடாது" என்பதைப் பட்டியலிடுங்கள்.', hi: 'दोबारा पढ़कर हर "करना है" और "नहीं करना" लिखें।' },
        { en: 'Ask your questions in one message, not seven.', ta: 'உங்கள் கேள்விகளை ஏழு அல்ல, ஒரு செய்தியில் கேளுங்கள்.', hi: 'अपने सवाल सात नहीं, एक संदेश में पूछें।' },
        { en: 'Check the export against the list before sending.', ta: 'அனுப்பும் முன் ஏற்றுமதியைப் பட்டியலுடன் சரிபாருங்கள்.', hi: 'भेजने से पहले फ़ाइल को सूची से मिलाएँ।' },
      ],
      keyTakeaways: [
        { en: 'Most rejections are brief failures, not craft failures.', ta: 'பெரும்பாலான நிராகரிப்புகள் திறனின் தோல்வி அல்ல, விவரக்குறிப்பின் தோல்வி.', hi: 'ज़्यादातर अस्वीकृतियाँ हुनर की नहीं, ब्रीफ़ की चूक होती हैं।' },
        { en: 'Ask all your questions in one message.', ta: 'உங்கள் கேள்விகள் அனைத்தையும் ஒரு செய்தியில் கேளுங்கள்.', hi: 'अपने सारे सवाल एक ही संदेश में पूछें।' },
      ],
    },
    {
      durationMinutes: 5,
      title: { en: 'Delivering like a professional', ta: 'தொழில்முறையாக வழங்குதல்', hi: 'पेशेवर की तरह डिलीवर करना' },
      summary: {
        en: 'The habits that turn one job into a repeat client.',
        ta: 'ஒரு வேலையை மீண்டும் வரும் வாடிக்கையாளராக மாற்றும் பழக்கங்கள்.',
        hi: 'वे आदतें जो एक काम को दोबारा क्लाइंट में बदल देती हैं।',
      },
      content: {
        en: 'Send the file in the format asked for, on or before the day promised, named sensibly - "GlowHer_Serum_Reel_9x16_Priya.mp4" rather than "final final 2.mp4". Include the raw footage unless you were told not to.\n\nMost creators are never rehired for reasons that have nothing to do with the quality of the content. They were late, or hard to reach, or sent a file the brand could not open, or asked the same question three times. Being easy to work with is a genuine competitive advantage, and it is entirely within your control even on your very first project.',
        ta: 'கேட்ட வடிவத்தில், வாக்குறுதி அளித்த நாளில் அல்லது அதற்கு முன், அர்த்தமுள்ள பெயருடன் கோப்பை அனுப்புங்கள் - "final final 2.mp4" அல்ல, "GlowHer_Serum_Reel_9x16_Priya.mp4". வேண்டாம் என்று சொல்லாத வரை மூலப் படங்களையும் சேருங்கள்.\n\nபெரும்பாலான படைப்பாளர்கள் உள்ளடக்கத் தரத்துடன் தொடர்பில்லாத காரணங்களுக்காக மீண்டும் அழைக்கப்படுவதில்லை. அவர்கள் தாமதமாக இருந்தார்கள், தொடர்பு கொள்ள கடினமாக இருந்தார்கள், திறக்க முடியாத கோப்பை அனுப்பினார்கள். எளிதாகப் பணியாற்றக்கூடியவராக இருப்பது உண்மையான போட்டி நன்மை.',
        hi: 'फ़ाइल उसी फ़ॉर्मैट में भेजें जो माँगा गया, वादे के दिन या पहले, समझदारी से नाम देकर - "final final 2.mp4" नहीं, "GlowHer_Serum_Reel_9x16_Priya.mp4"। जब तक मना न किया जाए, रॉ फ़ुटेज भी भेजें।\n\nज़्यादातर क्रिएटर्स को दोबारा काम उन वजहों से नहीं मिलता जिनका कंटेंट की गुणवत्ता से कोई लेना-देना नहीं। वे देर से थे, संपर्क में मुश्किल थे, या ऐसी फ़ाइल भेजी जो खुली नहीं। काम करने में आसान होना असली बढ़त है।',
      },
      keyConcepts: [
        { en: 'Sensible file naming', ta: 'அர்த்தமுள்ள கோப்புப் பெயரிடல்', hi: 'समझदारी से फ़ाइल का नाम' },
        { en: 'Deliver early, not just on time', ta: 'சரியான நேரத்தில் மட்டுமல்ல, முன்னதாக வழங்குங்கள்', hi: 'समय पर ही नहीं, पहले डिलीवर करें' },
        { en: 'Being easy to work with is a competitive advantage', ta: 'எளிதாகப் பணியாற்றக்கூடியவராக இருப்பது ஒரு நன்மை', hi: 'काम में आसान होना एक बढ़त है' },
      ],
      examples: [
        { en: 'Delivering two days early once is remembered for a year.', ta: 'ஒரு முறை இரண்டு நாட்கள் முன்னதாக வழங்குவது ஒரு வருடம் நினைவில் இருக்கும்.', hi: 'एक बार दो दिन पहले डिलीवर करना साल भर याद रहता है।' },
        { en: 'A shared folder with the final cut, the raw files and the stills answers questions before they are asked.', ta: 'இறுதித் தொகுப்பு, மூலக் கோப்புகள், படங்கள் அடங்கிய பகிரப்பட்ட கோப்புறை, கேள்விகள் கேட்கும் முன்பே பதிலளிக்கிறது.', hi: 'फ़ाइनल कट, रॉ फ़ाइल और तस्वीरों वाला साझा फ़ोल्डर सवाल पूछे जाने से पहले जवाब दे देता है।' },
      ],
      steps: [
        { en: 'Name files with brand, product, format and your name.', ta: 'நிறுவனம், பொருள், வடிவம், உங்கள் பெயருடன் கோப்புகளுக்குப் பெயரிடுங்கள்.', hi: 'फ़ाइलों का नाम ब्रांड, प्रोडक्ट, फ़ॉर्मैट और अपने नाम से रखें।' },
        { en: 'Put everything in one shared folder.', ta: 'எல்லாவற்றையும் ஒரு பகிரப்பட்ட கோப்புறையில் வையுங்கள்.', hi: 'सब कुछ एक साझा फ़ोल्डर में रखें।' },
        { en: 'Send a one-line message saying what is inside.', ta: 'உள்ளே என்ன இருக்கிறது என்று ஒரு வரிச் செய்தி அனுப்புங்கள்.', hi: 'एक लाइन का संदेश भेजें कि अंदर क्या है।' },
        { en: 'Deliver a day early whenever you can.', ta: 'முடிந்தவரை ஒரு நாள் முன்னதாக வழங்குங்கள்.', hi: 'जब भी हो सके एक दिन पहले दें।' },
      ],
      keyTakeaways: [
        { en: 'Delivering on time is a competitive advantage.', ta: 'சரியான நேரத்தில் வழங்குவது ஒரு போட்டி நன்மை.', hi: 'समय पर डिलीवरी एक बढ़त है।' },
        { en: 'Repeat clients come from being easy to work with.', ta: 'எளிதாகப் பணியாற்றக்கூடியவராக இருப்பதால் வாடிக்கையாளர்கள் மீண்டும் வருகிறார்கள்.', hi: 'दोबारा क्लाइंट काम में आसान होने से मिलते हैं।' },
      ],
    },
    {
      durationMinutes: 5,
      title: { en: 'Understanding usage rights', ta: 'பயன்பாட்டு உரிமைகளைப் புரிந்துகொள்ளுதல்', hi: 'उपयोग अधिकार समझना' },
      summary: {
        en: 'Knowing exactly what you are handing over.',
        ta: 'நீங்கள் சரியாக எதைக் கையளிக்கிறீர்கள் என்பதை அறிதல்.',
        hi: 'ठीक-ठीक जानना कि आप क्या सौंप रही हैं।',
      },
      content: {
        en: 'Organic use means the brand posts it on their own page. Paid use means they put money behind it as an advertisement, which is worth substantially more to them. Perpetual means forever. Exclusive means you cannot license the same footage to anyone else.\n\nAlways know which of these you have agreed to, and get it in writing before you shoot rather than after you deliver. And in every single agreement, keep the right to show the work in your own portfolio - a creator who cannot show what she has made cannot get the next job, whatever the fee was.',
        ta: 'இயற்கை பயன்பாடு என்றால் நிறுவனம் தன் பக்கத்தில் பதிவிடுவது. பணம் செலுத்தும் பயன்பாடு என்றால் விளம்பரமாகப் பணத்தை வைப்பது, இது அவர்களுக்கு மிக அதிக மதிப்புள்ளது. நிரந்தரம் என்றால் என்றென்றும். பிரத்யேகம் என்றால் அதே காட்சிகளை வேறு யாருக்கும் வழங்க முடியாது.\n\nநீங்கள் எதற்கு ஒப்புக்கொண்டீர்கள் என்பதை எப்போதும் அறிந்து, வழங்கிய பிறகு அல்ல, படமாக்கும் முன் எழுத்தில் பெறுங்கள். ஒவ்வொரு ஒப்பந்தத்திலும், உங்கள் போர்ட்ஃபோலியோவில் காட்டும் உரிமையை வைத்திருங்கள்.',
        hi: 'ऑर्गैनिक उपयोग यानी ब्रांड इसे अपने पेज पर डालता है। पेड उपयोग यानी वे इसके पीछे विज्ञापन का पैसा लगाते हैं, जो उनके लिए कहीं ज़्यादा क़ीमती है। परपेचुअल यानी हमेशा। एक्सक्लूसिव यानी वही फ़ुटेज किसी और को नहीं दे सकतीं।\n\nहमेशा जानें कि आपने किसके लिए हाँ कही, और डिलीवरी के बाद नहीं, शूट से पहले लिखवाएँ। और हर समझौते में अपने पोर्टफ़ोलियो में दिखाने का अधिकार रखें।',
      },
      keyConcepts: [
        { en: 'Organic, paid, perpetual, exclusive', ta: 'இயற்கை, பணம் செலுத்தும், நிரந்தர, பிரத்யேக', hi: 'ऑर्गैनिक, पेड, परपेचुअल, एक्सक्लूसिव' },
        { en: 'Get terms in writing before shooting', ta: 'படமாக்கும் முன் நிபந்தனைகளை எழுத்தில் பெறுங்கள்', hi: 'शूट से पहले शर्तें लिखवाएँ' },
        { en: 'Portfolio rights are never negotiable', ta: 'போர்ட்ஃபோலியோ உரிமைகள் பேச்சுவார்த்தைக்கு உரியவை அல்ல', hi: 'पोर्टफ़ोलियो अधिकार पर समझौता नहीं' },
      ],
      examples: [
        { en: 'Exclusive perpetual paid rights for ₹2,000 is a bad deal no matter how much you need the work.', ta: '₹2,000-க்கு பிரத்யேக நிரந்தர விளம்பர உரிமைகள், வேலை எவ்வளவு தேவைப்பட்டாலும் மோசமான ஒப்பந்தம்.', hi: '₹2,000 में एक्सक्लूसिव परपेचुअल पेड अधिकार बुरा सौदा है, चाहे काम कितना भी ज़रूरी हो।' },
        { en: 'Non-exclusive licensing lets you sell the same home footage to two different brands.', ta: 'பிரத்யேகமற்ற உரிமம், அதே வீட்டுக் காட்சிகளை இரு நிறுவனங்களுக்கு விற்க அனுமதிக்கிறது.', hi: 'नॉन-एक्सक्लूसिव लाइसेंस से आप वही घरेलू फ़ुटेज दो ब्रांड को बेच सकती हैं।' },
      ],
      steps: [
        { en: 'Ask: where, how long, and paid or organic?', ta: 'கேளுங்கள்: எங்கே, எவ்வளவு காலம், விளம்பரமா இயற்கையா?', hi: 'पूछें: कहाँ, कितने समय, और पेड या ऑर्गैनिक?' },
        { en: 'Get the answer in a message before you shoot.', ta: 'படமாக்கும் முன் பதிலைச் செய்தியில் பெறுங்கள்.', hi: 'शूट से पहले जवाब संदेश में लें।' },
        { en: 'Add one line keeping your portfolio rights.', ta: 'உங்கள் போர்ட்ஃபோலியோ உரிமைகளைத் தக்கவைக்கும் ஒரு வரியைச் சேருங்கள்.', hi: 'पोर्टफ़ोलियो अधिकार रखने वाली एक लाइन जोड़ें।' },
      ],
      keyTakeaways: [
        { en: 'Paid advertising rights cost more than organic use.', ta: 'விளம்பர உரிமைகள் இயற்கை பயன்பாட்டை விட விலை அதிகம்.', hi: 'विज्ञापन अधिकार ऑर्गैनिक उपयोग से महँगे हैं।' },
        { en: 'Never give up portfolio rights.', ta: 'போர்ட்ஃபோலியோ உரிமைகளை ஒருபோதும் விட்டுக்கொடுக்காதீர்கள்.', hi: 'पोर्टफ़ोलियो अधिकार कभी न छोड़ें।' },
      ],
    },
    {
      durationMinutes: 5,
      title: { en: 'Turning a submission into evidence', ta: 'சமர்ப்பிப்பை சான்றாக மாற்றுதல்', hi: 'सबमिशन को सबूत में बदलना' },
      summary: {
        en: 'Every finished job should leave you with something you can show the next brand.',
        ta: 'முடிக்கப்பட்ட ஒவ்வொரு வேலையும் அடுத்த நிறுவனத்திற்குக் காட்ட ஏதாவது ஒன்றை விட்டுச் செல்ல வேண்டும்.',
        hi: 'हर पूरा हुआ काम आपको कुछ ऐसा देना चाहिए जो आप अगले ब्रांड को दिखा सकें।',
      },
      content: {
        en: 'A delivered file is not evidence. Evidence is the file plus what happened to it: how it performed, what the brand said, and what you would do differently.\n\nAfter every campaign, save four things - a copy of the content, one line of written feedback, one performance number, and one sentence about your own approach. Put all four into your Proof of Work entry the same week, while you still remember the details. Six months later this is the difference between a portfolio that lists work and a portfolio that proves it, and it is what lets you raise your rate without an argument.',
        ta: 'வழங்கப்பட்ட கோப்பு சான்று அல்ல. சான்று என்பது கோப்பும், அதற்கு என்ன நடந்தது என்பதும்: அது எப்படிச் செயல்பட்டது, நிறுவனம் என்ன சொன்னது, நீங்கள் வேறு எப்படிச் செய்திருப்பீர்கள்.\n\nஒவ்வொரு பிரச்சாரத்திற்குப் பிறகும் நான்கு விஷயங்களைச் சேமியுங்கள் - உள்ளடக்கத்தின் நகல், ஒரு வரி எழுத்துக் கருத்து, ஒரு செயல்திறன் எண், உங்கள் அணுகுமுறை பற்றி ஒரு வாக்கியம். விவரங்கள் நினைவில் இருக்கும்போதே அதே வாரத்தில் நான்கையும் உங்கள் Proof of Work இல் சேருங்கள்.',
        hi: 'दी गई फ़ाइल सबूत नहीं है। सबूत है फ़ाइल के साथ यह कि उसका क्या हुआ: उसने कैसा प्रदर्शन किया, ब्रांड ने क्या कहा, और आप अगली बार क्या अलग करेंगी।\n\nहर कैंपेन के बाद चार चीज़ें सहेजें - कंटेंट की कॉपी, एक लाइन की लिखित प्रतिक्रिया, एक प्रदर्शन आँकड़ा, और अपने तरीक़े पर एक वाक्य। चारों को उसी हफ़्ते अपने Proof of Work में डालें, जब विवरण याद हों।',
      },
      keyConcepts: [
        { en: 'A file is not evidence; a file plus a result is', ta: 'கோப்பு சான்று அல்ல; கோப்பும் முடிவும் சேர்ந்ததே சான்று', hi: 'फ़ाइल सबूत नहीं; फ़ाइल और नतीजा मिलकर सबूत है' },
        { en: 'Capture proof while it is fresh', ta: 'புதிதாக இருக்கும்போதே சான்றைப் பதிவு செய்யுங்கள்', hi: 'ताज़ा रहते ही सबूत दर्ज करें' },
        { en: 'Four things: content, feedback, number, approach', ta: 'நான்கு விஷயங்கள்: உள்ளடக்கம், கருத்து, எண், அணுகுமுறை', hi: 'चार चीज़ें: कंटेंट, प्रतिक्रिया, आँकड़ा, तरीक़ा' },
      ],
      examples: [
        { en: '"GlowHer serum reel - 12,430 views, 28 sales. Brand said it became their main festive ad."', ta: '"GlowHer சீரம் ரீல் - 12,430 பார்வைகள், 28 விற்பனைகள். இது அவர்களின் முக்கிய பண்டிகை விளம்பரமானது என்று நிறுவனம் சொன்னது."', hi: '"GlowHer सीरम रील - 12,430 व्यूज़, 28 बिक्री। ब्रांड ने कहा यह उनका मुख्य त्योहारी विज्ञापन बना।"' },
        { en: 'A screenshot of a brand saying "delivered two days early" is worth quoting for years.', ta: '"இரண்டு நாட்கள் முன்னதாக வழங்கினார்" என்று நிறுவனம் சொன்னதன் ஒரு திரைப்பிடிப்பு ஆண்டுகளாக மேற்கோள் காட்டத் தகுந்தது.', hi: '"दो दिन पहले डिलीवर किया" कहते ब्रांड का स्क्रीनशॉट सालों तक काम आता है।' },
      ],
      steps: [
        { en: 'Save a copy of everything you deliver.', ta: 'நீங்கள் வழங்கும் அனைத்தின் நகலையும் சேமியுங்கள்.', hi: 'जो भी दें उसकी एक कॉपी सहेजें।' },
        { en: 'Ask for one line of feedback the same week.', ta: 'அதே வாரத்தில் ஒரு வரி கருத்தைக் கேளுங்கள்.', hi: 'उसी हफ़्ते एक लाइन प्रतिक्रिया माँगें।' },
        { en: 'Ask for one performance number a week later.', ta: 'ஒரு வாரம் கழித்து ஒரு செயல்திறன் எண்ணைக் கேளுங்கள்.', hi: 'एक हफ़्ते बाद एक प्रदर्शन आँकड़ा माँगें।' },
        { en: 'Add all of it to Proof of Work while it is fresh.', ta: 'புதிதாக இருக்கும்போதே அனைத்தையும் Proof of Work இல் சேருங்கள்.', hi: 'ताज़ा रहते ही सब Proof of Work में जोड़ें।' },
      ],
      keyTakeaways: [
        { en: 'Record the result, not just the work.', ta: 'வேலையை மட்டுமல்ல, முடிவையும் பதிவு செய்யுங்கள்.', hi: 'सिर्फ़ काम नहीं, नतीजा भी दर्ज करें।' },
        { en: 'Proof collected this week raises your rate next quarter.', ta: 'இந்த வாரம் சேகரித்த சான்று அடுத்த காலாண்டில் உங்கள் கட்டணத்தை உயர்த்தும்.', hi: 'इस हफ़्ते जुटाया सबूत अगली तिमाही में दर बढ़ाता है।' },
      ],
      flow: {
        shape: 'cycle',
        title: { en: 'From delivery to evidence to a higher rate', ta: 'வழங்கலிலிருந்து சான்று, பின் உயர்ந்த கட்டணம்', hi: 'डिलीवरी से सबूत, फिर बेहतर दर' },
        nodes: [
          { label: { en: 'Deliver the content', ta: 'உள்ளடக்கத்தை வழங்குங்கள்', hi: 'कंटेंट डिलीवर करें' } },
          { label: { en: 'Collect feedback', ta: 'கருத்தைச் சேகரியுங்கள்', hi: 'प्रतिक्रिया जुटाएँ' }, note: { en: 'One quotable line', ta: 'மேற்கோள் காட்டக்கூடிய ஒரு வரி', hi: 'एक उद्धरण योग्य लाइन' } },
          { label: { en: 'Collect the numbers', ta: 'எண்களைச் சேகரியுங்கள்', hi: 'आँकड़े जुटाएँ' }, note: { en: 'Views, clicks, sales', ta: 'பார்வைகள், கிளிக்குகள், விற்பனை', hi: 'व्यूज़, क्लिक, बिक्री' } },
          { label: { en: 'Add to Proof of Work', ta: 'Proof of Work இல் சேருங்கள்', hi: 'Proof of Work में जोड़ें' } },
          { label: { en: 'Quote a higher rate', ta: 'உயர்ந்த கட்டணத்தைச் சொல்லுங்கள்', hi: 'ऊँची दर बताएँ' } },
        ],
      },
    },
  ],
};
