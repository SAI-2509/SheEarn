import { CourseSeed } from './types';

export const digitalMarketingBasics: CourseSeed = {
  slug: 'digital-marketing-basics',
  category: 'Marketing',
  difficulty: 'Beginner',
  skillsTaught: ['Marketing', 'Social Media'],
  title: {
    en: 'Digital Marketing Basics',
    ta: 'டிஜிட்டல் மார்க்கெட்டிங் அடிப்படைகள்',
    hi: 'डिजिटल मार्केटिंग की बुनियादी बातें',
  },
  description: {
    en: 'What actually happens between someone seeing a post and someone buying something. No jargon, no funnels drawn on whiteboards.',
    ta: 'ஒருவர் ஒரு பதிவைப் பார்ப்பதற்கும் ஒரு பொருளை வாங்குவதற்கும் இடையில் உண்மையில் என்ன நடக்கிறது. கடினமான சொற்கள் இல்லை.',
    hi: 'किसी के पोस्ट देखने और कुछ खरीदने के बीच असल में क्या होता है। कोई कठिन शब्द नहीं, कोई सफ़ेद बोर्ड वाला फ़नल नहीं।',
  },
  modules: [
    {
      durationMinutes: 6,
      title: {
        en: 'Who is your content actually for?',
        ta: 'உங்கள் உள்ளடக்கம் உண்மையில் யாருக்காக?',
        hi: 'आपका कंटेंट असल में किसके लिए है?',
      },
      summary: {
        en: 'Why "everyone" is the most expensive audience you can choose.',
        ta: '"எல்லோரும்" என்பது நீங்கள் தேர்ந்தெடுக்கக்கூடிய மிக விலையுயர்ந்த பார்வையாளர் ஏன்.',
        hi: '"सब लोग" सबसे महँगा दर्शक वर्ग क्यों है जिसे आप चुन सकती हैं।',
      },
      content: {
        en: 'Most content fails because it was written for nobody in particular. When you try to speak to everyone, you end up saying something so general that it moves no one.\n\nBefore you make anything, write one sentence: "This is for a woman who ___ and is frustrated by ___." Everything else follows from that sentence - the hook you open with, the words you use, the platform you post on, and the thing you ask for at the end.\n\nIf you cannot fill in that sentence, you are guessing. Guessing is expensive: you spend the same hours filming and editing, and the content reaches people who were never going to care.',
        ta: 'பெரும்பாலான உள்ளடக்கம் தோல்வியடைவது, அது யாருக்கும் குறிப்பாக எழுதப்படாததால்தான். எல்லோரிடமும் பேச முயற்சிக்கும்போது, யாரையும் அசைக்காத பொதுவான ஒன்றை நீங்கள் சொல்லி முடிக்கிறீர்கள்.\n\nநீங்கள் எதையும் உருவாக்கும் முன், ஒரு வாக்கியம் எழுதுங்கள்: "இது ___ செய்யும், ___ ஆல் விரக்தியடையும் ஒரு பெண்ணுக்கானது." மற்ற அனைத்தும் அந்த வாக்கியத்திலிருந்தே வருகிறது - நீங்கள் தொடங்கும் வரி, பயன்படுத்தும் சொற்கள், பதிவிடும் தளம், இறுதியில் நீங்கள் கேட்பது.\n\nஅந்த வாக்கியத்தை நிரப்ப முடியாவிட்டால், நீங்கள் ஊகிக்கிறீர்கள். ஊகிப்பது விலை உயர்ந்தது: படமாக்கவும் தொகுக்கவும் அதே மணிநேரங்களைச் செலவிடுகிறீர்கள், ஆனால் உள்ளடக்கம் ஒருபோதும் அக்கறை கொள்ளாதவர்களை அடைகிறது.',
        hi: 'ज़्यादातर कंटेंट इसलिए विफल होता है क्योंकि वह किसी ख़ास व्यक्ति के लिए नहीं लिखा गया। जब आप सबसे बात करने की कोशिश करती हैं, तो आप कुछ इतना सामान्य कह देती हैं कि वह किसी को नहीं हिलाता।\n\nकुछ भी बनाने से पहले एक वाक्य लिखें: "यह उस महिला के लिए है जो ___ करती है और ___ से परेशान है।" बाक़ी सब उसी वाक्य से तय होता है - आपकी शुरुआती लाइन, आपके शब्द, आपका प्लेटफ़ॉर्म, और अंत में आप क्या माँगती हैं।\n\nअगर आप वह वाक्य नहीं भर सकतीं, तो आप अंदाज़ा लगा रही हैं। अंदाज़ा महँगा पड़ता है: शूट और एडिट में वही घंटे लगते हैं, और कंटेंट उन तक पहुँचता है जिन्हें कभी परवाह ही नहीं थी।',
      },
      keyConcepts: [
        {
          en: 'Audience of one - write for a single, specific person',
          ta: 'ஒருவருக்கான பார்வையாளர் - ஒரு குறிப்பிட்ட நபருக்காக எழுதுங்கள்',
          hi: 'एक व्यक्ति का दर्शक - एक ख़ास व्यक्ति के लिए लिखें',
        },
        {
          en: 'Specificity increases reach, it does not reduce it',
          ta: 'குறிப்பிட்டுச் சொல்வது சென்றடைவை அதிகரிக்கிறது, குறைக்காது',
          hi: 'विशिष्टता पहुँच बढ़ाती है, घटाती नहीं',
        },
        {
          en: 'A problem statement is stronger than a product description',
          ta: 'பொருள் விளக்கத்தை விட பிரச்சினை அறிக்கை வலிமையானது',
          hi: 'प्रोडक्ट के विवरण से ज़्यादा असरदार है समस्या का बयान',
        },
      ],
      examples: [
        {
          en: 'Weak: "This serum is great for skin." Strong: "This is for a college student whose foundation separates by noon."',
          ta: 'பலவீனம்: "இந்த சீரம் தோலுக்கு நல்லது." வலிமை: "இது நண்பகலுக்குள் ஃபவுண்டேஷன் பிரியும் ஒரு கல்லூரி மாணவிக்கானது."',
          hi: 'कमज़ोर: "यह सीरम त्वचा के लिए अच्छा है।" मज़बूत: "यह उस कॉलेज छात्रा के लिए है जिसका फ़ाउंडेशन दोपहर तक फट जाता है।"',
        },
        {
          en: 'A breakfast kit is not "for busy people" - it is for someone who moved cities and misses how their mother made poha.',
          ta: 'ஒரு காலை உணவுப் பெட்டி "பிஸியான ஆட்களுக்கு" அல்ல - அது ஊரை விட்டு வந்து, அம்மா செய்த உணவை நினைக்கும் ஒருவருக்கானது.',
          hi: 'नाश्ते की किट "व्यस्त लोगों के लिए" नहीं है - यह उस व्यक्ति के लिए है जो शहर बदल चुका है और माँ के बनाए पोहे को याद करता है।',
        },
      ],
      steps: [
        {
          en: 'Write the sentence: "This is for a woman who ___ and is frustrated by ___."',
          ta: 'வாக்கியத்தை எழுதுங்கள்: "இது ___ செய்யும், ___ ஆல் விரக்தியடையும் ஒரு பெண்ணுக்கானது."',
          hi: 'वाक्य लिखें: "यह उस महिला के लिए है जो ___ करती है और ___ से परेशान है।"',
        },
        {
          en: 'Name one moment in her day when the problem shows up.',
          ta: 'அந்தப் பிரச்சினை தோன்றும் அவளது நாளின் ஒரு தருணத்தைக் குறிப்பிடுங்கள்.',
          hi: 'उसके दिन का वह एक पल बताएँ जब समस्या सामने आती है।',
        },
        {
          en: 'Write your hook about that moment, not about the product.',
          ta: 'உங்கள் தொடக்க வரியை அந்தத் தருணத்தைப் பற்றி எழுதுங்கள், பொருளைப் பற்றி அல்ல.',
          hi: 'अपनी शुरुआती लाइन उस पल के बारे में लिखें, प्रोडक्ट के बारे में नहीं।',
        },
        {
          en: 'Check the finished content against the sentence before posting.',
          ta: 'பதிவிடும் முன், முடிக்கப்பட்ட உள்ளடக்கத்தை அந்த வாக்கியத்துடன் சரிபாருங்கள்.',
          hi: 'पोस्ट करने से पहले तैयार कंटेंट को उस वाक्य से मिलाकर देखें।',
        },
      ],
      keyTakeaways: [
        {
          en: 'Write one sentence describing one person before you create anything.',
          ta: 'எதையும் உருவாக்கும் முன், ஒரு நபரை விவரிக்கும் ஒரு வாக்கியத்தை எழுதுங்கள்.',
          hi: 'कुछ भी बनाने से पहले एक व्यक्ति का वर्णन करता एक वाक्य लिखें।',
        },
        {
          en: 'Specific content reaches more people than broad content, not fewer.',
          ta: 'பொதுவான உள்ளடக்கத்தை விட குறிப்பிட்ட உள்ளடக்கம் அதிகமானவர்களைச் சென்றடைகிறது.',
          hi: 'सामान्य कंटेंट की तुलना में विशिष्ट कंटेंट ज़्यादा लोगों तक पहुँचता है।',
        },
      ],
      flow: {
        shape: 'vertical',
        title: {
          en: 'From a vague idea to a targeted piece',
          ta: 'தெளிவற்ற யோசனையிலிருந்து இலக்கு வைத்த உள்ளடக்கம் வரை',
          hi: 'अस्पष्ट विचार से लक्षित कंटेंट तक',
        },
        nodes: [
          {
            label: { en: 'Vague idea', ta: 'தெளிவற்ற யோசனை', hi: 'अस्पष्ट विचार' },
            note: { en: '"I should post about this product"', ta: '"இந்தப் பொருளைப் பற்றி பதிவிட வேண்டும்"', hi: '"मुझे इस प्रोडक्ट पर पोस्ट करना चाहिए"' },
          },
          {
            label: { en: 'Name one person', ta: 'ஒரு நபரைக் குறிப்பிடுங்கள்', hi: 'एक व्यक्ति चुनें' },
            note: { en: 'Age, situation, daily routine', ta: 'வயது, சூழ்நிலை, தினசரி வழக்கம்', hi: 'उम्र, स्थिति, रोज़ की दिनचर्या' },
          },
          {
            label: { en: 'Name her frustration', ta: 'அவளது விரக்தியைக் குறிப்பிடுங்கள்', hi: 'उसकी परेशानी बताएँ' },
            note: { en: 'The moment the problem appears', ta: 'பிரச்சினை தோன்றும் தருணம்', hi: 'वह पल जब समस्या दिखती है' },
          },
          {
            label: { en: 'Write the hook', ta: 'தொடக்க வரியை எழுதுங்கள்', hi: 'शुरुआती लाइन लिखें' },
            note: { en: 'About her moment, not your product', ta: 'அவளது தருணம் பற்றி, உங்கள் பொருள் பற்றி அல்ல', hi: 'उसके पल के बारे में, प्रोडक्ट के बारे में नहीं' },
          },
          {
            label: { en: 'Create and check', ta: 'உருவாக்கி சரிபாருங்கள்', hi: 'बनाएँ और जाँचें' },
            note: { en: 'Does it still speak to her?', ta: 'இது இன்னும் அவளிடம் பேசுகிறதா?', hi: 'क्या यह अब भी उससे बात करता है?' },
          },
        ],
      },
    },
    {
      durationMinutes: 6,
      title: {
        en: 'The four jobs every piece of content does',
        ta: 'ஒவ்வொரு உள்ளடக்கமும் செய்யும் நான்கு வேலைகள்',
        hi: 'हर कंटेंट के चार काम',
      },
      summary: {
        en: 'Attention, interest, trust, action - and why skipping trust is why nothing sells.',
        ta: 'கவனம், ஆர்வம், நம்பிக்கை, செயல் - நம்பிக்கையைத் தவிர்ப்பதால்தான் எதுவும் விற்பதில்லை.',
        hi: 'ध्यान, रुचि, भरोसा, कार्रवाई - और भरोसे को छोड़ देने से ही कुछ नहीं बिकता।',
      },
      content: {
        en: 'Attention is the first three seconds. Interest is the next ten. Trust is what makes someone believe you. Action is what you ask for at the end.\n\nBeginners usually do attention and action well and skip trust entirely. That is why content gets views but no sales. A viewer who does not believe you will watch the whole thing and then do nothing.\n\nTrust comes from specifics: a real timeline, an honest drawback, a number you actually measured. "It took four weeks" is more persuasive than "amazing results". "It pills under sunscreen" makes everything else you said believable.',
        ta: 'கவனம் என்பது முதல் மூன்று வினாடிகள். ஆர்வம் அடுத்த பத்து. நம்பிக்கை என்பது ஒருவரை உங்களை நம்ப வைப்பது. செயல் என்பது இறுதியில் நீங்கள் கேட்பது.\n\nதொடக்கநிலையாளர்கள் பொதுவாக கவனத்தையும் செயலையும் நன்றாகச் செய்கிறார்கள், நம்பிக்கையை முற்றிலும் தவிர்க்கிறார்கள். அதனால்தான் உள்ளடக்கத்திற்குப் பார்வைகள் கிடைக்கின்றன, ஆனால் விற்பனை இல்லை.\n\nநம்பிக்கை குறிப்புகளிலிருந்து வருகிறது: உண்மையான கால அளவு, நேர்மையான குறை, நீங்கள் உண்மையில் அளந்த ஒரு எண். "நான்கு வாரங்கள் ஆனது" என்பது "அற்புதமான முடிவுகள்" என்பதை விட நம்பத்தகுந்தது.',
        hi: 'ध्यान पहले तीन सेकंड हैं। रुचि अगले दस। भरोसा वह है जो किसी को आप पर यक़ीन दिलाता है। कार्रवाई वह है जो आप अंत में माँगती हैं।\n\nशुरुआती लोग आमतौर पर ध्यान और कार्रवाई अच्छे से करते हैं और भरोसे को पूरी तरह छोड़ देते हैं। इसीलिए कंटेंट को व्यूज़ मिलते हैं पर बिक्री नहीं।\n\nभरोसा विशिष्ट बातों से आता है: असली समय-सीमा, ईमानदार कमी, कोई संख्या जो आपने सचमुच मापी। "चार हफ़्ते लगे" "कमाल के नतीजे" से ज़्यादा भरोसेमंद है।',
      },
      keyConcepts: [
        { en: 'Attention → Interest → Trust → Action', ta: 'கவனம் → ஆர்வம் → நம்பிக்கை → செயல்', hi: 'ध्यान → रुचि → भरोसा → कार्रवाई' },
        { en: 'Trust is the step beginners skip', ta: 'தொடக்கநிலையாளர்கள் தவிர்க்கும் படி நம்பிக்கை', hi: 'भरोसा वही कदम है जिसे शुरुआती छोड़ देते हैं' },
        { en: 'One honest drawback buys more belief than ten claims', ta: 'ஒரு நேர்மையான குறை, பத்து உரிமைகோரல்களை விட அதிக நம்பிக்கையைத் தரும்', hi: 'एक ईमानदार कमी दस दावों से ज़्यादा भरोसा दिलाती है' },
      ],
      examples: [
        {
          en: 'A reel with 40,000 views and zero sales usually has a strong hook and no trust-building middle.',
          ta: '40,000 பார்வைகளும் பூஜ்ஜிய விற்பனையும் உள்ள ரீலில் பொதுவாக வலுவான தொடக்கம் இருக்கும், நம்பிக்கை உருவாக்கும் நடுப்பகுதி இருக்காது.',
          hi: '40,000 व्यूज़ और शून्य बिक्री वाली रील में आमतौर पर हुक मज़बूत होता है और भरोसा बनाने वाला बीच का हिस्सा नहीं होता।',
        },
        {
          en: '"I did not like the smell, but it is the only one that did not break me out" - that sentence sells.',
          ta: '"எனக்கு வாசனை பிடிக்கவில்லை, ஆனால் என் தோலில் பருக்கள் வராத ஒரே பொருள் இதுதான்" - அந்த வாக்கியம் விற்கிறது.',
          hi: '"मुझे ख़ुशबू पसंद नहीं आई, पर यही एक है जिससे दाने नहीं निकले" - यह वाक्य बिक्री कराता है।',
        },
      ],
      steps: [
        { en: 'Open with the claim, problem or contradiction (attention).', ta: 'உரிமைகோரல், பிரச்சினை அல்லது முரண்பாட்டுடன் தொடங்குங்கள் (கவனம்).', hi: 'दावे, समस्या या विरोधाभास से शुरू करें (ध्यान)।' },
        { en: 'Show the thing happening, do not describe it (interest).', ta: 'நடப்பதைக் காட்டுங்கள், விவரிக்க வேண்டாம் (ஆர்வம்).', hi: 'होता हुआ दिखाएँ, बताएँ नहीं (रुचि)।' },
        { en: 'Give one real number and one honest limitation (trust).', ta: 'ஒரு உண்மையான எண்ணையும் ஒரு நேர்மையான வரம்பையும் தாருங்கள் (நம்பிக்கை).', hi: 'एक असली संख्या और एक ईमानदार सीमा बताएँ (भरोसा)।' },
        { en: 'Ask for exactly one thing (action).', ta: 'சரியாக ஒரு விஷயத்தை மட்டும் கேளுங்கள் (செயல்).', hi: 'ठीक एक चीज़ माँगें (कार्रवाई)।' },
      ],
      keyTakeaways: [
        { en: 'Views without trust do not convert.', ta: 'நம்பிக்கை இல்லாத பார்வைகள் விற்பனையாக மாறாது.', hi: 'भरोसे के बिना व्यूज़ बिक्री नहीं बनते।' },
        { en: 'Naming one genuine drawback increases believability more than any positive claim.', ta: 'ஒரு உண்மையான குறையைச் சொல்வது எந்த நேர்மறை உரிமைகோரலையும் விட நம்பகத்தன்மையை அதிகரிக்கிறது.', hi: 'एक सच्ची कमी बताना किसी भी सकारात्मक दावे से ज़्यादा विश्वसनीयता बढ़ाता है।' },
      ],
      flow: {
        shape: 'vertical',
        title: { en: 'The four jobs, in order', ta: 'நான்கு வேலைகள், வரிசையாக', hi: 'चार काम, क्रम में' },
        nodes: [
          { label: { en: 'Attention', ta: 'கவனம்', hi: 'ध्यान' }, note: { en: 'First 3 seconds', ta: 'முதல் 3 வினாடிகள்', hi: 'पहले 3 सेकंड' } },
          { label: { en: 'Interest', ta: 'ஆர்வம்', hi: 'रुचि' }, note: { en: 'Next 10 seconds', ta: 'அடுத்த 10 வினாடிகள்', hi: 'अगले 10 सेकंड' } },
          { label: { en: 'Trust', ta: 'நம்பிக்கை', hi: 'भरोसा' }, note: { en: 'Real numbers, honest limits', ta: 'உண்மையான எண்கள், நேர்மையான வரம்புகள்', hi: 'असली संख्याएँ, ईमानदार सीमाएँ' } },
          { label: { en: 'Action', ta: 'செயல்', hi: 'कार्रवाई' }, note: { en: 'One clear ask', ta: 'ஒரு தெளிவான கோரிக்கை', hi: 'एक स्पष्ट माँग' } },
        ],
      },
    },
    {
      durationMinutes: 6,
      title: {
        en: 'Reading the numbers that matter',
        ta: 'முக்கியமான எண்களைப் படித்தல்',
        hi: 'वे संख्याएँ पढ़ना जो मायने रखती हैं',
      },
      summary: {
        en: 'Which metrics tell you something and which just feel good.',
        ta: 'எந்த அளவீடுகள் ஏதாவது சொல்கின்றன, எவை வெறும் நல்ல உணர்வைத் தருகின்றன.',
        hi: 'कौन-से आँकड़े कुछ बताते हैं और कौन-से बस अच्छा महसूस कराते हैं।',
      },
      content: {
        en: 'Follower count tells you almost nothing about income. It measures how many people once tapped a button, not how many trust you today.\n\nSaves and shares tell you the content was useful enough to keep or pass on. Click-through tells you the call to action worked. Conversion tells you the product and the audience actually matched.\n\nWhen a brand asks how your content performed, answer in clicks and conversions. That is the language they buy in, and it is the language that raises your rate. "This reel drove 28 sales" is worth more in a negotiation than any follower number.',
        ta: 'பின்தொடர்பவர்களின் எண்ணிக்கை வருமானத்தைப் பற்றி எதையும் சொல்வதில்லை. எத்தனை பேர் ஒரு முறை பொத்தானை அழுத்தினார்கள் என்பதை அது அளக்கிறது, இன்று எத்தனை பேர் உங்களை நம்புகிறார்கள் என்பதை அல்ல.\n\nசேமிப்புகளும் பகிர்வுகளும் உள்ளடக்கம் பயனுள்ளதாக இருந்தது என்பதைச் சொல்கின்றன. கிளிக் விகிதம் அழைப்பு வேலை செய்தது என்பதைச் சொல்கிறது. மாற்று விகிதம் பொருளும் பார்வையாளர்களும் பொருந்தினர் என்பதைச் சொல்கிறது.\n\nஒரு நிறுவனம் உங்கள் உள்ளடக்கம் எப்படிச் செயல்பட்டது என்று கேட்கும்போது, கிளிக்குகளிலும் விற்பனையிலும் பதிலளியுங்கள். அதுதான் அவர்கள் வாங்கும் மொழி.',
        hi: 'फ़ॉलोअर की संख्या आपकी आमदनी के बारे में लगभग कुछ नहीं बताती। यह मापती है कि कितने लोगों ने कभी एक बटन दबाया था, यह नहीं कि आज कितने आप पर भरोसा करते हैं।\n\nसेव और शेयर बताते हैं कि कंटेंट रखने या आगे भेजने लायक़ था। क्लिक-थ्रू बताता है कि आपकी माँग काम कर गई। कन्वर्ज़न बताता है कि प्रोडक्ट और दर्शक सचमुच मेल खाए।\n\nजब कोई ब्रांड पूछे कि आपका कंटेंट कैसा चला, तो क्लिक और बिक्री में जवाब दें। वही भाषा है जिसमें वे ख़रीदते हैं।',
      },
      keyConcepts: [
        { en: 'Vanity metrics vs. decision metrics', ta: 'பகட்டு அளவீடுகள் vs. முடிவெடுக்கும் அளவீடுகள்', hi: 'दिखावटी आँकड़े बनाम निर्णय वाले आँकड़े' },
        { en: 'Saves and shares signal usefulness', ta: 'சேமிப்புகளும் பகிர்வுகளும் பயனை உணர்த்துகின்றன', hi: 'सेव और शेयर उपयोगिता दर्शाते हैं' },
        { en: 'Conversion rate = sales ÷ clicks', ta: 'மாற்று விகிதம் = விற்பனை ÷ கிளிக்குகள்', hi: 'कन्वर्ज़न दर = बिक्री ÷ क्लिक' },
      ],
      examples: [
        {
          en: '800 clicks and 40 sales is a 5% conversion rate - strong enough to quote in your next pitch.',
          ta: '800 கிளிக்குகள், 40 விற்பனைகள் என்பது 5% மாற்று விகிதம் - உங்கள் அடுத்த முன்மொழிவில் சொல்லும் அளவுக்கு வலிமையானது.',
          hi: '800 क्लिक और 40 बिक्री यानी 5% कन्वर्ज़न दर - अगली पिच में बताने लायक़ मज़बूत आँकड़ा।',
        },
        {
          en: 'A post with 200 saves often out-earns one with 20,000 views and no saves.',
          ta: '200 சேமிப்புகள் உள்ள ஒரு பதிவு, 20,000 பார்வைகள் இருந்தும் சேமிப்புகள் இல்லாத ஒன்றை விட அதிகம் சம்பாதிக்கும்.',
          hi: '200 सेव वाली पोस्ट अक्सर 20,000 व्यूज़ पर बिना सेव वाली पोस्ट से ज़्यादा कमाती है।',
        },
      ],
      steps: [
        { en: 'After each post, write down views, saves, clicks and sales.', ta: 'ஒவ்வொரு பதிவுக்குப் பிறகும் பார்வைகள், சேமிப்புகள், கிளிக்குகள், விற்பனையை எழுதுங்கள்.', hi: 'हर पोस्ट के बाद व्यूज़, सेव, क्लिक और बिक्री लिख लें।' },
        { en: 'Calculate clicks ÷ views and sales ÷ clicks.', ta: 'கிளிக்குகள் ÷ பார்வைகள், விற்பனை ÷ கிளிக்குகள் என்று கணக்கிடுங்கள்.', hi: 'क्लिक ÷ व्यूज़ और बिक्री ÷ क्लिक निकालें।' },
        { en: 'Compare posts against each other, not against other creators.', ta: 'உங்கள் பதிவுகளை ஒன்றோடொன்று ஒப்பிடுங்கள், மற்ற படைப்பாளர்களுடன் அல்ல.', hi: 'अपनी पोस्टों की आपस में तुलना करें, दूसरे क्रिएटर्स से नहीं।' },
        { en: 'Repeat the format that converted, not the one that got views.', ta: 'விற்பனையாக மாறிய வடிவத்தை மீண்டும் செய்யுங்கள், பார்வைகள் பெற்றதை அல்ல.', hi: 'जिस फ़ॉर्मैट ने बिक्री कराई उसे दोहराएँ, जिसे व्यूज़ मिले उसे नहीं।' },
      ],
      keyTakeaways: [
        { en: 'Track saves, clicks and conversions. Follower count is not an income metric.', ta: 'சேமிப்புகள், கிளிக்குகள், விற்பனையைக் கண்காணியுங்கள். பின்தொடர்பவர் எண்ணிக்கை வருமான அளவீடு அல்ல.', hi: 'सेव, क्लिक और बिक्री ट्रैक करें। फ़ॉलोअर संख्या आमदनी का पैमाना नहीं है।' },
        { en: 'Brands pay for outcomes they can measure.', ta: 'நிறுவனங்கள் அவர்கள் அளக்கக்கூடிய முடிவுகளுக்குப் பணம் தருகின்றன.', hi: 'ब्रांड उन नतीजों के पैसे देते हैं जिन्हें वे माप सकते हैं।' },
      ],
      flow: {
        shape: 'vertical',
        title: { en: 'From a view to an income', ta: 'ஒரு பார்வையிலிருந்து வருமானம் வரை', hi: 'एक व्यू से आमदनी तक' },
        nodes: [
          { label: { en: 'View', ta: 'பார்வை', hi: 'व्यू' }, note: { en: 'Someone watched', ta: 'யாரோ பார்த்தார்', hi: 'किसी ने देखा' } },
          { label: { en: 'Save or share', ta: 'சேமிப்பு அல்லது பகிர்வு', hi: 'सेव या शेयर' }, note: { en: 'It was useful', ta: 'அது பயனுள்ளதாக இருந்தது', hi: 'यह उपयोगी था' } },
          { label: { en: 'Click', ta: 'கிளிக்', hi: 'क्लिक' }, note: { en: 'The ask worked', ta: 'கோரிக்கை வேலை செய்தது', hi: 'माँग काम कर गई' } },
          { label: { en: 'Sale', ta: 'விற்பனை', hi: 'बिक्री' }, note: { en: 'Product and audience matched', ta: 'பொருளும் பார்வையாளரும் பொருந்தினர்', hi: 'प्रोडक्ट और दर्शक मेल खाए' } },
          { label: { en: 'Your income', ta: 'உங்கள் வருமானம்', hi: 'आपकी आमदनी' }, note: { en: 'Fee or commission', ta: 'கட்டணம் அல்லது கமிஷன்', hi: 'फ़ीस या कमीशन' } },
        ],
      },
    },
    {
      durationMinutes: 6,
      title: {
        en: 'Choosing where to post',
        ta: 'எங்கே பதிவிடுவது என்பதைத் தேர்ந்தெடுத்தல்',
        hi: 'कहाँ पोस्ट करना है यह चुनना',
      },
      summary: {
        en: 'Platforms are not interchangeable. Pick by intent, not by popularity.',
        ta: 'தளங்கள் ஒன்றுக்கொன்று மாற்றாக இல்லை. புகழைப் பார்த்து அல்ல, நோக்கத்தைப் பார்த்துத் தேர்ந்தெடுங்கள்.',
        hi: 'हर प्लेटफ़ॉर्म एक जैसा नहीं है। लोकप्रियता से नहीं, इरादे से चुनें।',
      },
      content: {
        en: 'People arrive on each platform in a different state of mind. On Instagram they are browsing. On YouTube they are researching. On WhatsApp they are already interested and asking a friend.\n\nThat state of mind decides what content works. A 30-second reel suits browsing. A seven-minute honest review suits researching. A voice note suits someone deciding.\n\nAs a creator working with brands, you often do not choose the platform - the brand does. But you should know why they chose it, because it changes how you shoot. Content made for a browsing audience and posted to a researching audience under-performs, and the brand will blame the content.',
        ta: 'ஒவ்வொரு தளத்திற்கும் மக்கள் வெவ்வேறு மனநிலையில் வருகிறார்கள். இன்ஸ்டாகிராமில் அவர்கள் உலாவுகிறார்கள். யூடியூபில் ஆராய்கிறார்கள். வாட்ஸ்அப்பில் ஏற்கனவே ஆர்வத்துடன் நண்பரிடம் கேட்கிறார்கள்.\n\nஅந்த மனநிலை எந்த உள்ளடக்கம் வேலை செய்யும் என்பதை முடிவு செய்கிறது. 30 வினாடி ரீல் உலாவலுக்குப் பொருந்தும். ஏழு நிமிட நேர்மையான விமர்சனம் ஆராய்ச்சிக்குப் பொருந்தும்.\n\nநிறுவனங்களுடன் பணிபுரியும் படைப்பாளியாக, பெரும்பாலும் தளத்தை நீங்கள் தேர்ந்தெடுப்பதில்லை - நிறுவனம் தேர்ந்தெடுக்கிறது. ஆனால் அவர்கள் ஏன் தேர்ந்தெடுத்தார்கள் என்பதை நீங்கள் அறிந்திருக்க வேண்டும், ஏனெனில் அது நீங்கள் படமாக்கும் விதத்தை மாற்றுகிறது.',
        hi: 'लोग हर प्लेटफ़ॉर्म पर अलग मनःस्थिति में आते हैं। इंस्टाग्राम पर वे टहल रहे होते हैं। यूट्यूब पर वे शोध कर रहे होते हैं। व्हाट्सऐप पर वे पहले से इच्छुक हैं और किसी दोस्त से पूछ रहे हैं।\n\nयही मनःस्थिति तय करती है कि कौन-सा कंटेंट चलेगा। 30 सेकंड की रील टहलने वालों के लिए है। सात मिनट की ईमानदार समीक्षा शोध करने वालों के लिए।\n\nब्रांड के साथ काम करते हुए अक्सर प्लेटफ़ॉर्म आप नहीं चुनतीं - ब्रांड चुनता है। पर आपको पता होना चाहिए कि उन्होंने वह क्यों चुना, क्योंकि इससे शूट करने का तरीक़ा बदलता है।',
      },
      keyConcepts: [
        { en: 'Browsing intent vs. research intent', ta: 'உலாவும் நோக்கம் vs. ஆராயும் நோக்கம்', hi: 'टहलने का इरादा बनाम शोध का इरादा' },
        { en: 'Format follows platform, not the other way round', ta: 'வடிவம் தளத்தைப் பின்பற்றுகிறது, தலைகீழாக அல்ல', hi: 'फ़ॉर्मैट प्लेटफ़ॉर्म के पीछे चलता है, उल्टा नहीं' },
        { en: 'One shoot can be recut for two platforms', ta: 'ஒரு படப்பிடிப்பை இரு தளங்களுக்காக மறுதொகுப்பு செய்யலாம்', hi: 'एक शूट को दो प्लेटफ़ॉर्म के लिए दोबारा काटा जा सकता है' },
      ],
      examples: [
        {
          en: 'The same product shoot becomes a 30-second reel for Instagram and a 4-minute "is it worth it" video for YouTube.',
          ta: 'அதே படப்பிடிப்பு இன்ஸ்டாகிராமுக்கு 30 வினாடி ரீலாகவும், யூடியூபுக்கு 4 நிமிட "இது மதிப்புள்ளதா" வீடியோவாகவும் மாறுகிறது.',
          hi: 'वही शूट इंस्टाग्राम के लिए 30 सेकंड की रील और यूट्यूब के लिए 4 मिनट का "क्या यह लायक़ है" वीडियो बन जाता है।',
        },
        {
          en: 'A brand asking for WhatsApp-forwardable content wants something square, short and readable on mute.',
          ta: 'வாட்ஸ்அப்பில் பகிரக்கூடிய உள்ளடக்கம் கேட்கும் நிறுவனம், சதுரமான, குறுகிய, ஒலி இல்லாமல் படிக்கக்கூடிய ஒன்றை விரும்புகிறது.',
          hi: 'व्हाट्सऐप पर फ़ॉरवर्ड होने लायक़ कंटेंट माँगने वाला ब्रांड चौकोर, छोटा और बिना आवाज़ पढ़ा जा सकने वाला कुछ चाहता है।',
        },
      ],
      steps: [
        { en: 'Ask the brand where the content will be posted.', ta: 'உள்ளடக்கம் எங்கே பதிவிடப்படும் என்று நிறுவனத்திடம் கேளுங்கள்.', hi: 'ब्रांड से पूछें कि कंटेंट कहाँ पोस्ट होगा।' },
        { en: 'Identify the viewer state: browsing, researching or deciding.', ta: 'பார்வையாளர் நிலையைக் கண்டறியுங்கள்: உலாவல், ஆராய்ச்சி அல்லது முடிவு.', hi: 'दर्शक की स्थिति पहचानें: टहलना, शोध या निर्णय।' },
        { en: 'Match length and pace to that state.', ta: 'நீளத்தையும் வேகத்தையும் அந்த நிலைக்குப் பொருத்துங்கள்.', hi: 'लंबाई और रफ़्तार उसी स्थिति से मिलाएँ।' },
        { en: 'Shoot once, deliver both cuts if the brand wants two platforms.', ta: 'ஒரு முறை படமாக்குங்கள், நிறுவனம் இரு தளங்களை விரும்பினால் இரு தொகுப்புகளையும் தாருங்கள்.', hi: 'एक बार शूट करें; अगर ब्रांड को दो प्लेटफ़ॉर्म चाहिए तो दोनों कट दें।' },
      ],
      keyTakeaways: [
        { en: 'Shoot for the viewer’s state of mind, not for the app icon.', ta: 'செயலியின் சின்னத்திற்காக அல்ல, பார்வையாளரின் மனநிலைக்காகப் படமாக்குங்கள்.', hi: 'ऐप के आइकॉन के लिए नहीं, दर्शक की मनःस्थिति के लिए शूट करें।' },
        { en: 'Asking the brand where it will be posted is a professional question, not a naive one.', ta: 'எங்கே பதிவிடப்படும் என்று கேட்பது தொழில்முறை கேள்வி, அப்பாவித்தனமான கேள்வி அல்ல.', hi: 'कहाँ पोस्ट होगा यह पूछना पेशेवर सवाल है, नादान सवाल नहीं।' },
      ],
      flow: {
        shape: 'vertical',
        title: { en: 'Choosing the format', ta: 'வடிவத்தைத் தேர்ந்தெடுத்தல்', hi: 'फ़ॉर्मैट चुनना' },
        nodes: [
          { label: { en: 'Where will it be posted?', ta: 'எங்கே பதிவிடப்படும்?', hi: 'यह कहाँ पोस्ट होगा?' } },
          { label: { en: 'What state is the viewer in?', ta: 'பார்வையாளர் எந்த நிலையில் இருக்கிறார்?', hi: 'दर्शक किस स्थिति में है?' }, note: { en: 'Browsing / researching / deciding', ta: 'உலாவல் / ஆராய்ச்சி / முடிவு', hi: 'टहलना / शोध / निर्णय' } },
          { label: { en: 'Pick length and pace', ta: 'நீளத்தையும் வேகத்தையும் தேர்ந்தெடுங்கள்', hi: 'लंबाई और रफ़्तार चुनें' } },
          { label: { en: 'Shoot once, cut twice', ta: 'ஒரு முறை படமாக்கி, இரு முறை தொகுங்கள்', hi: 'एक बार शूट, दो बार कट' } },
        ],
      },
    },
    {
      durationMinutes: 6,
      title: {
        en: 'Turning one campaign into the next one',
        ta: 'ஒரு பிரச்சாரத்தை அடுத்ததாக மாற்றுதல்',
        hi: 'एक कैंपेन को अगले में बदलना',
      },
      summary: {
        en: 'The work after delivery is what makes marketing a business rather than a series of one-off jobs.',
        ta: 'வழங்கிய பிறகான வேலைதான் மார்க்கெட்டிங்கை ஒரு தொழிலாக மாற்றுகிறது.',
        hi: 'डिलीवरी के बाद का काम ही मार्केटिंग को एक व्यवसाय बनाता है, अलग-अलग नौकरियों की कड़ी नहीं।',
      },
      content: {
        en: 'Most creators disappear after delivering. They send the file, get paid, and start again from zero the next month. The ones who build an actual income do two small things every single time.\n\nFirst, they report results. A short message a week later - "this drove 342 clicks and 28 sales" - turns you from a vendor into a partner, and it is the single most effective way to raise your rate.\n\nSecond, they ask what is next. Brands plan in quarters. The person who asks in week one is remembered in month three. Neither of these takes more than five minutes, and together they are the difference between hunting for work and being offered it.',
        ta: 'பெரும்பாலான படைப்பாளர்கள் வழங்கிய பிறகு மறைந்துவிடுகிறார்கள். கோப்பை அனுப்பி, பணம் பெற்று, அடுத்த மாதம் பூஜ்ஜியத்திலிருந்து மீண்டும் தொடங்குகிறார்கள். உண்மையான வருமானத்தை உருவாக்குபவர்கள் ஒவ்வொரு முறையும் இரண்டு சிறிய விஷயங்களைச் செய்கிறார்கள்.\n\nமுதலில், அவர்கள் முடிவுகளைத் தெரிவிக்கிறார்கள். ஒரு வாரம் கழித்து ஒரு குறுஞ்செய்தி - "இது 342 கிளிக்குகளையும் 28 விற்பனைகளையும் கொண்டு வந்தது" - உங்களை விற்பனையாளரிலிருந்து கூட்டாளியாக மாற்றுகிறது.\n\nஇரண்டாவதாக, அடுத்து என்ன என்று கேட்கிறார்கள். நிறுவனங்கள் காலாண்டுகளில் திட்டமிடுகின்றன. முதல் வாரத்தில் கேட்பவர் மூன்றாம் மாதத்தில் நினைவில் இருப்பார்.',
        hi: 'ज़्यादातर क्रिएटर डिलीवरी के बाद ग़ायब हो जाते हैं। फ़ाइल भेजी, पैसे लिए, और अगले महीने फिर शून्य से शुरू। जो सचमुच आमदनी बनाते हैं, वे हर बार दो छोटे काम करते हैं।\n\nपहला, वे नतीजे बताते हैं। एक हफ़्ते बाद एक छोटा संदेश - "इससे 342 क्लिक और 28 बिक्री हुई" - आपको विक्रेता से साझेदार बना देता है, और यही आपकी दर बढ़ाने का सबसे असरदार तरीक़ा है।\n\nदूसरा, वे पूछते हैं कि आगे क्या है। ब्रांड तिमाही में योजना बनाते हैं। जो पहले हफ़्ते पूछती है, वह तीसरे महीने याद रहती है।',
      },
      keyConcepts: [
        { en: 'Result reporting as a rate-raising tool', ta: 'கட்டணத்தை உயர்த்தும் கருவியாக முடிவு அறிக்கை', hi: 'दर बढ़ाने के औज़ार के रूप में नतीजों की रिपोर्ट' },
        { en: 'Repeat work costs a fraction of new work', ta: 'மீண்டும் வரும் வேலை புதிய வேலையை விட மிகக் குறைவான முயற்சி', hi: 'दोबारा मिला काम नए काम की तुलना में बहुत कम मेहनत माँगता है' },
        { en: 'A short written review is portable proof', ta: 'ஒரு குறுகிய எழுத்து விமர்சனம் எடுத்துச் செல்லக்கூடிய சான்று', hi: 'एक छोटी लिखित समीक्षा ले जाने योग्य सबूत है' },
      ],
      examples: [
        {
          en: '"Here is how the reel performed in its first week, and one thing I would change next time." That message gets replies.',
          ta: '"முதல் வாரத்தில் ரீல் எப்படிச் செயல்பட்டது, அடுத்த முறை நான் மாற்றும் ஒரு விஷயம் இதோ." அந்தச் செய்திக்குப் பதில் வரும்.',
          hi: '"पहले हफ़्ते में रील ने कैसा प्रदर्शन किया, और अगली बार मैं एक चीज़ बदलूँगी।" ऐसे संदेश का जवाब आता है।',
        },
        {
          en: 'Asking "what are you planning for the festive season?" in July puts you on the list before it is written.',
          ta: 'ஜூலையில் "பண்டிகைக் காலத்திற்கு என்ன திட்டமிடுகிறீர்கள்?" என்று கேட்பது, பட்டியல் எழுதப்படும் முன்பே உங்களை அதில் சேர்க்கிறது.',
          hi: 'जुलाई में "त्योहारों के लिए क्या योजना है?" पूछना आपको सूची बनने से पहले ही उसमें डाल देता है।',
        },
      ],
      steps: [
        { en: 'One week after delivery, send the numbers you have.', ta: 'வழங்கிய ஒரு வாரத்திற்குப் பிறகு, உங்களிடம் உள்ள எண்களை அனுப்புங்கள்.', hi: 'डिलीवरी के एक हफ़्ते बाद, अपने पास मौजूद आँकड़े भेजें।' },
        { en: 'Ask for one line of written feedback you can show other brands.', ta: 'மற்ற நிறுவனங்களுக்குக் காட்டக்கூடிய ஒரு வரி எழுத்துக் கருத்தைக் கேளுங்கள்.', hi: 'एक लाइन की लिखित प्रतिक्रिया माँगें जिसे आप दूसरे ब्रांड को दिखा सकें।' },
        { en: 'Ask what they are planning next quarter.', ta: 'அடுத்த காலாண்டில் அவர்கள் என்ன திட்டமிடுகிறார்கள் என்று கேளுங்கள்.', hi: 'पूछें कि वे अगली तिमाही में क्या योजना बना रहे हैं।' },
        { en: 'Add the result and the feedback to your portfolio the same day.', ta: 'அதே நாளில் முடிவையும் கருத்தையும் உங்கள் போர்ட்ஃபோலியோவில் சேருங்கள்.', hi: 'उसी दिन नतीजा और प्रतिक्रिया अपने पोर्टफ़ोलियो में जोड़ें।' },
      ],
      keyTakeaways: [
        { en: 'Always report results after delivering. It is the cheapest way to raise your rate.', ta: 'வழங்கிய பிறகு எப்போதும் முடிவுகளைத் தெரிவியுங்கள். கட்டணத்தை உயர்த்த இதுவே எளிய வழி.', hi: 'डिलीवरी के बाद हमेशा नतीजे बताएँ। दर बढ़ाने का यह सबसे सस्ता तरीक़ा है।' },
        { en: 'Ask what is next before the conversation ends.', ta: 'உரையாடல் முடிவதற்குள் அடுத்து என்ன என்று கேளுங்கள்.', hi: 'बातचीत ख़त्म होने से पहले पूछें कि आगे क्या है।' },
      ],
      flow: {
        shape: 'cycle',
        title: { en: 'The loop that creates repeat work', ta: 'மீண்டும் வேலையை உருவாக்கும் சுழற்சி', hi: 'वह चक्र जो दोबारा काम दिलाता है' },
        nodes: [
          { label: { en: 'Deliver the work', ta: 'வேலையை வழங்குங்கள்', hi: 'काम पूरा करके दें' } },
          { label: { en: 'Report the results', ta: 'முடிவுகளைத் தெரிவியுங்கள்', hi: 'नतीजे बताएँ' }, note: { en: 'One week later', ta: 'ஒரு வாரம் கழித்து', hi: 'एक हफ़्ते बाद' } },
          { label: { en: 'Collect feedback', ta: 'கருத்தைப் பெறுங்கள்', hi: 'प्रतिक्रिया लें' }, note: { en: 'One quotable line', ta: 'மேற்கோள் காட்டக்கூடிய ஒரு வரி', hi: 'एक उद्धरण योग्य लाइन' } },
          { label: { en: 'Ask what is next', ta: 'அடுத்து என்ன என்று கேளுங்கள்', hi: 'पूछें आगे क्या है' } },
          { label: { en: 'Get the next campaign', ta: 'அடுத்த பிரச்சாரத்தைப் பெறுங்கள்', hi: 'अगला कैंपेन पाएँ' } },
        ],
      },
    },
  ],
};
