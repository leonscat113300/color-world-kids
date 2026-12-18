// Voice pack texts for Rango — generated per language by scripts/gen-voices.ts.
// NOTE: deliberately avoids the removed «چه رنگ قشنگی» praise line and the old
// app name «دنیای رنگ‌ها» everywhere.

export interface VoiceTexts {
  variants: Record<string, string[]> // base key -> variant texts (rReady1..)
  colors: Record<string, [string, string]> // hex -> [fa, en]
  cats: Record<string, [string, string]> // category id -> [fa, en]
  facts: Record<string, [string, string]> // category id -> [fa, en]
  nums: string[] // 1..20
}

export const VOICE_TEXTS: VoiceTexts = {
  variants: {
    rReady: [
      'سلام رفیق! بریم یه نقاشی فوق‌العاده بکشیم!',
      'ایول! من رنگو هستم، بیا با هم نقاشی بکشیم!',
      'سلام بچه‌ها! امروز چی نقاشی بکشیم؟',
      'من الان آماده‌ام! تو هم آماده‌ای؟',
      'هی‌هو! وقت نقاشیه!',
      'بیا با هم رنگ‌آمیزی کنیم!',
      'قلم‌مو آماده! تو آماده‌ای؟',
      'سلام سلام! خوشحالم که اینجایی!',
    ],
    rGood: [
      'آفرین! خیلی عالی بود!',
      'ایول! دمت گرم!',
      'واای! چه هنرمندی هستی!',
      'عالی شد! من خیلی خوشحالم!',
      'به به! دستت طلاست!',
      'چه باهوشی! آفرین به تو!',
      'فوق‌العاده بود! تو ستاره‌ی نقاشی هستی!',
      'همینطوری ادامه بده! عالییی!',
      'تو یه نقاش واقعی هستی!',
      'مرسی! نقاشیت خیلی قشنگ شد!',
    ],
    rAnother: [
      'حالا یه رنگ دیگه امتحان کن!',
      'یه رنگ تازه انتخاب کن!',
      'بذار یه رنگ دیگه بزنیم!',
      'کدوم رنگ بعدی؟ خودت انتخاب کن!',
      'هنوز جا برای رنگ‌های بیشتر هست!',
      'بیا این قسمت رو هم رنگ کنیم!',
      'یه قلم رنگ دیگه، فقط برای تو!',
      'رنگ بعدی چی باشه؟',
    ],
    rPick: [
      'یه نقاشی دوست‌داشتنی انتخاب کن!',
      'کدوم یکی رو می‌کشی؟',
      'از بین اینا یکی رو بردار!',
      'هر کدوم رو بکشی، من کمکت می‌کنم!',
      'انتخاب با توئه! بزن بریم!',
      'کدوم نقاشی به دلت نشسته؟',
    ],
    rStar: [
      'واای! یه ستاره گرفتی!',
      'آفرین! ستاره‌ت مال گالری‌ته!',
      'یه ستاره‌ی طلایی! دمت گرم!',
      'ستاره‌ها دارن جمع می‌شن! عالیی!',
      'به به! تو ستاره‌ی نقاشی هستی!',
      'یه ستاره‌ی دیگه به گالریت اضافه شد!',
      'هورا! ستاره گرفتی!',
      'می‌درخشی! مثل یه ستاره!',
    ],
  },

  colors: {
    '#E63946': ['قرمز', 'Red'],
    '#F77F00': ['نارنجی', 'Orange'],
    '#FFD65A': ['زرد', 'Yellow'],
    '#8BC34A': ['سبز روشن', 'Light green'],
    '#4CC178': ['سبز', 'Green'],
    '#78C8F8': ['آبی روشن', 'Light blue'],
    '#B9A0F5': ['بنفش', 'Purple'],
    '#FF91B8': ['صورتی', 'Pink'],
    '#8B5E3C': ['قهوه‌ای', 'Brown'],
    '#35445B': ['آبی تیره', 'Dark blue'],
    '#FFFFFF': ['سفید', 'White'],
    '#303030': ['سیاه', 'Black'],
  },

  cats: {
    animals: ['حیوانات بامزه', 'Cute animals'],
    vehicles: ['ماشین‌های رنگی', 'Colorful vehicles'],
    magic: ['دنیای پری‌ها', 'Magic world'],
    nature: ['طبیعت زیبا', 'Beautiful nature'],
    food: ['خوراکی‌های خوشمزه', 'Yummy food'],
    stickman: ['استیک‌من‌های بامزه', 'Funny stickmen'],
    shapes: ['اشکال و نقاشی آزاد', 'Shapes and free draw'],
    birds: ['پرنده‌های شاد', 'Happy birds'],
    sea: ['زیر دریا', 'Under the sea'],
    insects: ['حشرات کوچولو', 'Little bugs'],
    dino: ['دنیای دایناسورها', 'Dino world'],
    weather: ['آب‌وهوا و فصل‌ها', 'Weather and seasons'],
    space: ['فضا و ستاره‌ها', 'Space and stars'],
    sports: ['ورزش و بازی', 'Sports and play'],
    music: ['آلات موسیقی', 'Music time'],
    clothes: ['لباس و اکسسوری', 'Dress up'],
    school: ['لوازم مدرسه', 'School time'],
    party: ['جشن و تولد', 'Party time'],
    farm: ['مزرعه و روستا', 'Farm life'],
    castle: ['قلعه و سلطنتی', 'Royal castle'],
  },

  facts: {
    animals: ['می‌دونستی گربه‌ها وقتی خوشحالن خرخر می‌کنن؟ اونا خیلی وقت پیش با آدم‌ها دوست شدن!', "Did you know cats purr when they are happy? Cats have been friends with people for a very long time!"],
    vehicles: ['سریع‌ترین ماشین‌های مسابقه از سیصد کیلومتر در ساعت تندتر می‌رن! اونا چرخ‌های مخصوص دارن!', 'The fastest race cars go faster than three hundred kilometers an hour! They have special tires!'],
    magic: ['پری‌ها توی قصه‌ها با چوب‌جادوشون آرزوها رو واقعی می‌کنن! تو هم با نقاشی‌هات جادو می‌کنی!', 'Fairies in stories make wishes come true with their magic wands! You make magic with your drawings too!'],
    nature: ['درخت‌ها هوای تمیز می‌سازن! یه درخت بلند می‌تونه برای ده نفر اکسیژن بسازه!', 'Trees make fresh air! One tall tree can make oxygen for ten people!'],
    food: ['توت‌فرنگی دونه‌هاش بیرونش هست! هر توت‌فرنگی حدود دویست تا دونه کوچولو داره!', 'Strawberries wear their seeds on the outside! One strawberry has about two hundred tiny seeds!'],
    stickman: ['استیک‌من‌ها با یه خط ساده شروع می‌شن! اول سر، بعد بدن، بعد دست و پا!', 'Stickmen start with one simple line! First the head, then the body, then arms and legs!'],
    shapes: ['دایره هیچ گوشه‌ای نداره! چرخ‌ها، ساعت‌ها و خورشید همه شکل دایره دارن!', 'A circle has no corners! Wheels, clocks and the sun are all circle shaped!'],
    birds: ['طوطی‌ها می‌تونن حرف بزنن! بعضی طوطی‌ها بیش از صد تا کلمه یاد می‌گیرن!', 'Parrots can talk! Some parrots learn more than one hundred words!'],
    sea: ['دلفین‌ها با صداشون با هم حرف می‌زنن! اونا می‌تونن خیلی بالا از آب بپرن بیرون!', 'Dolphins talk to each other with sounds! They can jump really high out of the water!'],
    insects: ['زنبورهای کوچولو عسل می‌سازن! یه زنبور توی یه روز هزار تا گل می‌بینه!', 'Little bees make honey! A bee visits one thousand flowers in a single day!'],
    dino: ['دایناسور تی‌رکس دندون‌های به بزرگی موز داشت! ولی دست‌هاش کوچیک‌تر از دست تو بود!', 'The T-Rex had teeth as big as bananas! But its arms were smaller than yours!'],
    weather: ['رنگین‌کمان هفت تا رنگ داره! وقتی آفتاب با قطره‌های بارون بازی می‌کنه، رنگین‌کمان میاد!', 'A rainbow has seven colors! It appears when sunshine plays with raindrops!'],
    space: ['روی ماه جاذبه کمه! اگه روی ماه بودی، می‌تونستی شش برابر بلندتر بپری!', 'The moon has low gravity! If you were on the moon, you could jump six times higher!'],
    sports: ['ورزش کردن قوی و شادت می‌کنه! هر روز کمی بپر و بدو تا قوی بشی!', 'Playing sports makes you strong and happy! Jump and run a little every day!'],
    music: ['موسیقی با هفت تا نُت ساخته می‌شه! دو، ر، می، فا، سل، لا، سی!', 'Music is made with seven notes! Do, re, mi, fa, sol, la, ti!'],
    clothes: ['جوراب‌ها جفت‌جفت هستن! هر جفت دو تا جوراب داره که مثل دوقلوها شباهت دارن!', 'Socks come in pairs! Every pair has two socks that look like twins!'],
    school: ['مدادها با گرافیت می‌نویسن! گرافیت یه کلمه‌ی یونانیه که معنیش می‌شه سنگ!', 'Pencils write with graphite! Graphite is a Greek word that means stone!'],
    party: ['بادکنک‌ها با گاز هلیم بالا می‌رن! هلیم صدات رو بامزه و عوض می‌کنه!', 'Balloons float up with helium gas! Helium makes your voice sound funny!'],
    farm: ['گاوها چهار تا معده دارن! اونا چمن تازه رو به شیر خوشمزه تبدیل می‌کنن!', 'Cows have four stomachs! They turn fresh grass into yummy milk!'],
    castle: ['قلعه‌های قدیمی دورتادورشون خندق آب داشتن! بعضی قلعه‌ها هزار سال عمر کردن!', 'Old castles had water moats all around them! Some castles are one thousand years old!'],
  },

  nums: [
    'یک', 'دو', 'سه', 'چهار', 'پنج', 'شش', 'هفت', 'هشت', 'نه', 'ده',
    'یازده', 'دوازده', 'سیزده', 'چهارده', 'پانزده', 'شانزده', 'هفده', 'هجده', 'نوزده', 'بیست',
  ],
}

export const EN_NUMS = [
  'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten',
  'eleven', 'twelve', 'thirteen', 'fourteen', 'fifteen', 'sixteen', 'seventeen', 'eighteen', 'nineteen', 'twenty',
]
