# استیک‌من نقاش — Stickman Painter

A fully-offline coloring game for kids (2000 drawings across 20 categories), built with
Next.js 16 + TypeScript + Tailwind + shadcn/ui, shipped as **two localized Android APKs**
via Capacitor.

## What's new in v2.22 / تازه‌های نسخه ۲.۲۲

- **دسته ۵ «استیک‌من‌های بامزه» fully re-drawn in mascot style**: all 100 drawings now use
  the app mascot design (halo head, capsule limbs, rounded-rect body with 3 buttons,
  sparkle stars) — each stickman doing a **different activity** with a unique prop:
  painter with brush+palette, soccer/basketball/tennis/baseball/golf/bowling players,
  archer, cyclist, runner, jumper, dancer, singer, guitarist, drummer, pianist,
  violinist, trumpeter, flutist, rope skipper, hula hooper, weightlifter, karate kid,
  skateboarder, swimmer, mountain climber, reader, writer, thinker, sleepy head, chef,
  baker, doctor, firefighter, police, astronaut, angel, fairy, wizard, pirate, knight,
  ninja, superhero, king, clown, cowboy, skier, snowboarder, surfer, fisherman,
  gardener, photographer, hiker, tourist, teacher, student, baby with balloon, grandma,
  grandpa, mom, dad, kite flyer, balloon seller, ice cream seller, popcorn seller,
  cooking chef, easel painter, selfie taker, gamer, coder, yoga, meditation, stretching,
  push-up, high five, thumbs up, celebrating, winner, medal, heart friend, blowing
  kiss, laughing, surprised, cool guy, detective, scientist, sweeper, washer, shopper,
  box carrier, hammerer, sawyer, roller painter, watering helper, ladder climber, cart
  pusher, horse rider, bird feeder — every drawing is a **single shape** with **no
  duplicates** (ids, names, SVG structure all unique).
  Source: `src/lib/templates-stickman.ts` (validated by `scripts/stickman-check.ts`).
- The 10 old generated stickman items in templates-core.ts have been removed —
  this category is now fully hand-curated (100 drawings).
- versionCode 33 / versionName 2.22.

## What's new in v2.21 / تازه‌های نسخه ۲.۲۱


- **دسته ۱ «حیوانات بامزه» completely re-composed**: all 100 drawings got **new scenes and
  poses** — tiger prowling, leopard lying on a branch, cheetah running, jaguar swimming,
  panther crouching, snow leopard on a cliff, wolf howling at the moon, panda eating
  bamboo, red panda on a branch, giraffe bending to drink, hippo open-mouth in water,
  elephant trunk-up spraying, meerkat sentinel, monkey hanging by tail, gorilla
  knuckle-walking, orangutan hanging from a branch, gibbon swinging, sloth upside-down,
  hedgehog curled, beaver gnawing wood, raccoon washing paws, mole digging, kangaroo
  hopping, koala hugging eucalyptus, sugar glider gliding, peacock full tail fan, macaw
  flying, swan swimming, crocodile in water and more — every animal drawn to look like
  the real thing, each a **single shape** with **no duplicates** (ids, names, SVG
  structure all unique).
  Source: `src/lib/templates-animals.ts` (validated by `scripts/animals-check.ts`).
- versionCode 32 / versionName 2.21.

## What's new in v2.20 / تازه‌های نسخه ۲.۲۰


- **دسته ۱ «حیوانات بامزه» re-drawn as realistic coloring-book animals**: all 100 drawings
  are now realistic side-view animals — proper four-legged bodies, real heads, snouts,
  ears, horns, manes, tails and species features (lion with mane and tail tuft, tiger
  stripes, giraffe long neck, elephant trunk, rhino double horn, crocodile long jaw,
  kangaroo standing with pouch, snake coil, peacock tail fan, monkey curled tail,
  sloth hanging, porcupine quills and 88 more) — every drawing is a **single shape**
  with **no duplicates** of any kind (ids, names and SVG structure are all unique).
  Source: `src/lib/templates-animals.ts` (validated by `scripts/animals-check.ts`).
- versionCode 31 / versionName 2.20.

## What's new in v2.19 / تازه‌های نسخه ۲.۱۹


- **دسته ۱ «حیوانات بامزه» fully re-drawn in the Stickman mascot style (matching the app
  logo reference)**: all 100 drawings now use the mascot design language — round head with
  halo ring, big cartoon eyes, stick arms with round gloves, stick legs with ellipse feet,
  and sparkle stars — while every animal keeps its real identifying features (lion mane,
  tiger stripes, leopard spots, zebra stripes, giraffe long neck, rhino horns, elephant
  family, kangaroo pouch, koala ears, sloth long arms, flamingo S-neck, toucan beak,
  crocodile jaw, walrus tusks, panda eye patches and 80 more) — every drawing is a
  **single shape** with **no duplicates** of any kind (ids, names and SVG structure are
  all unique).
  Source: `src/lib/templates-animals.ts` (validated by `scripts/animals-check.ts`).
- versionCode 30 / versionName 2.19.

## What's new in v2.18 / تازه‌های نسخه ۲.۱۸


- **دسته ۱ «حیوانات بامزه» (Cute Animals) fully re-drawn**: all 100 drawings are now
  hand-crafted, each one a **different animal drawn to look like the real thing** (big
  cats — lion, tiger, leopard, cheetah, jaguar, black panther, snow leopard, cougar,
  lynx, caracal; wild dogs — wolf, coyote, jackal, dingo, aardwolf; bears — giant panda,
  red panda, polar bear, sun bear; African giants — giraffe, zebra, hippo, rhino,
  warthog, okapi, wildebeest, antelope, gazelle, meerkat, aardvark; primates — monkey,
  gorilla, chimpanzee, orangutan, gibbon, lemur, tarsier, loris, proboscis monkey,
  mandrill; rodents — hamster, chinchilla, capybara, guinea pig, chipmunk, prairie dog,
  marmot, muskrat, pika, jerboa; small mammals — raccoon, sloth, hedgehog, beaver,
  otter, badger, ferret, wolverine, pine marten, honey badger; unusual — anteater,
  armadillo, pangolin, platypus, mole, tapir, coati, binturong, dormouse, springhare;
  Australia — kangaroo, koala, wombat, quokka, sugar glider; birds — flamingo, ostrich,
  emu, kiwi, puffin, pelican, stork, heron, vulture, toucan; reptiles — crocodile,
  lizard, chameleon, iguana, gecko; arctic & misc — walrus, manatee, caribou, moose,
  bison, yak, camel, hyena, fennec fox, penguin) — every drawing is a **single shape**
  with **no duplicates** of any kind (ids, names and SVG structure are all unique).
  Source: `src/lib/templates-animals.ts` (validated by `scripts/animals-check.ts`).
- The GEN2 generator can no longer add generated animal items to this category.
- versionCode 29 / versionName 2.18.

## What's new in v2.17 / تازه‌های نسخه ۲.۱۷


- **دسته ۲ «ماشین‌های رنگی» (Colorful Vehicles) fully re-drawn**: all 100 drawings are now
  hand-crafted, each one a **different thing drawn to look like the real vehicle** (15 cars
  — sedan, SUV, sports car, hatchback, pickup, limousine, cabriolet, taxi, police car,
  ambulance, race car, vintage car, electric car, off-road jeep, driving school car; 16
  trucks & heavy — fire truck, dump truck, cement mixer, crane truck, garbage truck, semi
  truck, tanker, delivery truck, ice cream truck, camper van, tow truck, bulldozer,
  excavator, forklift, street sweeper, flatbed; 12 buses & vans — city bus, double
  decker, minibus, shuttle van, food truck, vintage van, tour bus, snow plow, mobile
  clinic, cattle truck, minivan, vintage bus; 14 two-wheelers — motorcycle, scooter,
  bicycle, moped, tricycle, quad bike, dirt bike, delivery motorcycle, sidecar, chopper,
  snowmobile, electric scooter, tandem bicycle, kick scooter; 13 trains — steam
  locomotive, freight, passenger, high speed, metro, tram, mine cart, diesel, maglev,
  toy train, monorail, cable car (+ gondola in extras); 17 water & air — sailboat, ferry,
  cargo ship, fishing boat, speedboat, tugboat, submarine, jet ski, rowboat, paddle
  steamboat, helicopter, airplane, jet plane, biplane, seaplane, hang glider, airship;
  13 special — tank, armored car, golf cart, fire boat, police boat, hovercraft, drone,
  water bomber, water taxi, rail repair car, horse carriage, rescue helicopter, tuk tuk)
  — every drawing is a **single shape** with **no duplicates** of any kind (ids, names and
  SVG structure are all unique).
  Source: `src/lib/templates-vehicles.ts` (validated by `scripts/vehicles-check.ts`).
- The GEN2 generator can no longer add generated vehicle items to this category.
- versionCode 28 / versionName 2.17.

## What's new in v2.16 / تازه‌های نسخه ۲.۱۶


- **دسته ۲۱ «قلعه و سلطنتی» (Castle & Royal) fully re-drawn**: all 100 drawings are now
  hand-crafted, each one a **different thing** (13 castles & towers — grand fortress,
  round tower, keep, gate house, wall, moat, drawbridge, flag tower, guard tower, ruins,
  chapel, royal balcony, knights hall; 18 royalty — king, queen, prince, princess,
  knight, royal guard, court jester, castle page, royal cook, blacksmith, knight on
  horse, king on throne, village girl, village boy, royal messenger, royal painter,
  torch bearer, royal map maker; 21 royal items — crown, tiara, throne, scepter, sword,
  shield, banner, jewel, dagger, sword rack, treasure chest, gold coins, portrait,
  birdcage, sundial, velvet cushion, goblet, fireplace, candelabra, bird bath,
  astrolabe; 15 castle life — dragon, cannons, armor suit, crossed swords, dungeon door,
  wall torch, feast platter, carriage, rose garden, royal falcon, royal swans, knight
  helmet, arrow bundle, catapult, royal pigeon; 31 extras — knight training, coat of
  arms, mace, garden fountain, king statue, sword in stone, carpet, wise owl, quill,
  royal orb, dragon statue, lion statue, garden bench, horse statue, portcullis, arrow
  slits, tapestry, stained glass, tower raven, golden egg, round table, village houses,
  stone bridge, knights tent, hedge maze, siege tower, dragon cave, royal stable,
  royal peacock, watch fire, royal scribe, garden pavilion, princess doll) — every
  drawing is a **single shape** with **no duplicates** of any kind (ids, names and SVG
  structure are all unique).
  Source: `src/lib/templates-castle.ts` (validated by `scripts/castle-check.ts`).
- The GEN2 generator can no longer add generated castle items to this category.
- versionCode 27 / versionName 2.16.

## What's new in v2.15 / تازه‌های نسخه ۲.۱۵


- **دسته ۲۰ «مزرعه و روستا» (Farm & Village) fully re-drawn**: all 100 drawings are now
  hand-crafted, each one a **different thing** (20 animals — cow, pig, sheep, chicken,
  rooster, duck, goose, turkey, horse, goat, donkey, rabbit, cat, dog, mouse, pony,
  duckling, chick, alpaca, quail; 14 buildings — barn, silo, farmhouse, windmill, water
  tower, fence, gate, chicken coop, doghouse, well, shed, greenhouse, scarecrow, trough;
  16 produce — wheat, corn, pumpkin, hay bale, hay stack, egg basket, milk bottle, milk
  can, vegetable basket, honey jar, cheese, sunflower, beehive, butter churn, wool ball,
  onion string; 18 machines & tools — tractor, harvester, trailer, wheelbarrow, shovel,
  rake, watering can, axe, pitchfork, sickle, bucket, lantern, egg tray, sprinkler,
  ladder, crop fields, barrel, wagon; 16 scenes — barn yard, sheep field, chickens
  feeding, horse riding, apple tree, duck pond, farmer, farmer woman, vegetable garden,
  egg hunt, cows in field, market stand, duck family, apple picking, chick hatching, cow
  feeding; 16 extras — rooster wind vane, wooden sign, milk crate, grain sack, chicken
  feeder, garden gnome, birdhouse, horse shoe, corn stalk, cider jug, barn door, shepherd
  crook, farm landscape, honey dipper, plow, milking stool) — every drawing is a **single
  shape** with **no duplicates** of any kind (ids, names and SVG structure are all unique).
  Source: `src/lib/templates-farm.ts` (validated by `scripts/farm-check.ts`).
- The GEN2 generator can no longer add generated farm items to this category.
- versionCode 26 / versionName 2.15.

## What's new in v2.14 / تازه‌های نسخه ۲.۱۴


- **دسته ۱۹ «جشن و تولد» (Party & Birthday) fully re-drawn**: all 100 drawings are now
  hand-crafted, each one a **different thing** (14 cakes & treats — birthday cake, layer
  cake, cupcake, cheesecake, pancake stack, cake pop, macarons, sundae, cotton candy,
  lollipop, wrapped candy, popcorn, pie, jelly; 16 balloons & decor — balloon, bunch,
  heart balloon, star balloon, arch, confetti rain, cannon, streamer, bunting, tassel
  garland, paper fan, honeycomb ball, pom-pom, balloon dog, balloon flower, fringe
  banner; 14 gifts & cards — gift box, bow box, gift bags, gift stack, love envelope,
  invitation card, birthday card, gift tag, surprise box, hamper, party soda, photo
  frame, sign board, age banner; 16 hats & dress-up — cone hat, pom hat, paper crown,
  flower crown, butterfly mask, blower, horn, star glasses, feather boa, wig, sash,
  badge, glow stick, hand clapper, disco ball, pinata; 16 celebrations — blowing
  candles, birthday kid, clown, opening presents, confetti dance, bubbles, sparkler,
  fireworks, balloon release, party table, hug, wish candle, musical chairs, pass the
  parcel, dance party, cake cutting; 24 extras — wrapping paper, ribbon roll, candle
  pack, cake server, plates, cups, napkins, straws, favor cone, treats bowl, photo
  garland, cake topper, number candle, heart candle, wrap bow, door decor, welcome sign,
  checklist, string lights, candy pile, thank-you card, singing kids, balloon bunny,
  confetti balloon) — every drawing is a **single shape** with **no duplicates** of any
  kind (ids, names and SVG structure are all unique).
  Source: `src/lib/templates-party.ts` (validated by `scripts/party-check.ts`).
- The GEN2 generator can no longer add generated party items to this category.
- versionCode 25 / versionName 2.14.

## What's new in v2.13 / تازه‌های نسخه ۲.۱۳


- **دسته ۱۸ «لوازم مدرسه» (School Supplies) fully re-drawn**: all 100 drawings are now
  hand-crafted, each one a **different thing** (14 writing tools — pencil, pen, marker,
  crayon, highlighter, fountain pen, chalk, chalk box, pencil case, sharpener, eraser,
  ruler, glue stick, glue bottle; 14 paper & books — notebook, textbook, open book, book
  stack, bookshelf, clipboard, notepad, sticky notes, paper stack, envelope, certificate,
  bookmark, paper plane, magazine; 16 desk tools — scissors, stapler, hole puncher, tape
  dispenser, paper clip, binder clips, push pins, magnifier, calculator, compass,
  protractor, set square, abacus, correction fluid, stamp, dictionary; 10 bags — backpack,
  lunch box, thermos, pencil pouch, trolley bag, name tag, locker, library card, art
  supply jar, pen holder; 16 classroom — blackboard, whiteboard, desk, chair, teacher,
  student, clock, calendar, world map, microscope, lab flask, magnet, easel, palette,
  brush, watercolor set; 16 school life — bus, stop sign, apple for teacher, award star,
  star chart, graduation cap, diploma, homework, alphabet blocks, ABC cards, counting
  cubes, reading kid, writing kid, raised hand, juice box, school friends; 14 extras —
  timetable, art smock, playdough, sticker sheet, timer, board eraser, computer, printer,
  numbers, math symbols, book worm, banner, homework diary, classroom door) — every
  drawing is a **single shape** with **no duplicates** of any kind (ids, names and SVG
  structure are all unique).
  Source: `src/lib/templates-school.ts` (validated by `scripts/school-check.ts`).
- The GEN2 generator can no longer add generated school items to this category.
- versionCode 24 / versionName 2.13.

## What's new in v2.12 / تازه‌های نسخه ۲.۱۲


- **دسته ۱۷ «لباس و اکسسوری» (Clothes & Accessories) fully re-drawn**: all 100 drawings are now
  hand-crafted, each one a **different thing** (15 tops — t-shirt, formal shirt, hoodie,
  sweater, tank top, blouse, suit jacket, denim jacket, puffer jacket, raincoat, bathrobe,
  sweatshirt, flannel shirt, winter coat, vest; 13 bottoms — jeans, shorts, skirt, pleated
  skirt, overalls, trousers, leggings, cargo pants, joggers, ballet tutu, jumpsuit, capri;
  10 dresses & costumes — sundress, ball gown, wedding dress, princess dress, pinafore,
  fairy costume, wizard robe, superhero cape, kimono, dinosaur costume; 12 shoes — boot,
  rain boot, sandal, flip flop, slippers, high heel, loafer, hiking boot, ballet flats,
  cowboy boot, snow boot, dress shoe; 12 headwear — sun hat, beanie, straw hat, cowboy
  hat, beret, top hat, pom-pom hat, headband, scarf, headscarf, earmuffs, bucket hat;
  14 accessories — glasses, sunglasses, gloves, mittens, belt, necktie, bow tie, purse,
  tote bag, watch, necklace, earrings, ring, hair bow; 23 extras — socks, knee socks,
  iron, washing machine, clothesline, hanger, wardrobe, dresser, mirror, ironing board,
  sewing machine, needle & thread, button, zipper, tailor mannequin, fabric roll,
  measuring tape, pajamas, onesie, apron, handkerchief, suspenders, ghost costume,
  superhero mask, laundry basket) — every drawing is a **single shape** with **no
  duplicates** of any kind (ids, names and SVG structure are all unique).
  Source: `src/lib/templates-clothes.ts` (validated by `scripts/clothes-check.ts`).
- The GEN2 generator can no longer add generated clothes items to this category.
- versionCode 23 / versionName 2.12.

## What's new in v2.11 / تازه‌های نسخه ۲.۱۱


- **دسته ۱۶ «آلات موسیقی» (Music & Instruments) fully re-drawn**: all 100 drawings are now
  hand-crafted, each one a **different thing** (16 strings — guitar, electric guitar,
  violin, cello, harp, banjo, ukulele, piano, grand piano, keyboard, accordion, double
  bass, sitar, lyre, mandolin, balalaika; 14 wind — trumpet, saxophone, flute, clarinet,
  trombone, french horn, harmonica, pan flute, recorder, ocarina, didgeridoo, bagpipes,
  tuba, kazoo; 16 percussion — drum kit, snare, bass drum, timpani, bongos, conga, djembe,
  tambourine, xylophone, triangle, cymbals, cowbell, metronome, chimes, gong, maracas;
  16 musicians — guitarist, pianist, violinist, drummer, singer, conductor, flutist,
  trumpeter, DJ, choir kid, dancer, harpist, saxophonist, opera singer, rapper, street
  performer; 16 gear — microphone, headphones, speaker, amplifier, boombox, turntable,
  vinyl, CD, cassette, radio, notes, clefs, sheet music, equalizer; 22 extras — concert
  stage, spotlight, piano keys, pick, drumsticks, tuning fork, jukebox, gramophone, music
  box, bell, melodica, ticket, violin case, bench, stand, steel drum, karaoke, note heart,
  dancing notes, crowd, curtains, sound wave) — every drawing is a **single shape** with
  **no duplicates** of any kind (ids, names and SVG structure are all unique).
  Source: `src/lib/templates-music.ts` (validated by `scripts/music-check.ts`).
- The GEN2 generator can no longer add generated music items to this category.
- versionCode 22 / versionName 2.11.

## What's new in v2.10 / تازه‌های نسخه ۲.۱۰

- **دسته ۱۵ «ورزش و بازی» (Sports & Play) fully re-drawn**: all 100 drawings are now
  hand-crafted, each one a **different thing** (14 balls from soccer to cricket, gear —
  rackets, bats, clubs, trophy, medal, whistle, stopwatch, scoreboard, jersey, sneakers,
  cap, boxing glove, water bottle, 22 athletes — soccer/basketball/tennis players, runner,
  marathon runner, swimmer, diver, boxer, karate, gymnast, weightlifter, cyclist,
  skateboarder, roller skater, archer, fencer, golfer, volleyball player, baseball batter,
  hockey player, referee, cheerleader, 16 venues — fields, courts, pool, track, podium,
  stadium, gym, boxing ring, finish line, goal net, hoop, diving board, lights, starting
  blocks, bleachers, 14 games — Olympic rings, torch, chess, checkers, domino, dice,
  cards, puzzle, jump rope, hula hoop, yo-yo, dartboard, billiards, and extras — dumbbell,
  exercise ball, yoga, trampoline, seesaw, swing, slide, megaphone, clipboard, cone,
  pennant, towel, bag, ribbon, karate belt, hopscotch) — every drawing is a **single
  shape** with **no duplicates** of any kind (ids, names and SVG structure are all unique).
  Source: `src/lib/templates-sports.ts` (validated by `scripts/sports-check.ts`).
- The GEN2 generator can no longer add generated sports items to this category.
- versionCode 21 / versionName 2.10.

## What's new in v2.9 / تازه‌های نسخه ۲.۹

- **دسته ۱۴ «فضا و ستاره‌ها» (Space & Stars) fully re-drawn**: all 100 drawings are now
  hand-crafted, each one a **different thing** (all 8 planets + Pluto, 20+ real moons &
  dwarf planets, star cluster, north star, red giant, binary star, white dwarf, pulsar,
  Milky Way, spiral galaxy, nebula, black hole, supernova, comet, rocket, shuttle,
  astronaut, space walk, satellite, telescope, station, docking, rover, capsule, probe,
  robot, sputnik, antenna, launch pad, UFO, alien, space dog, moon landing, moon base,
  moon surface, earth from moon, star gazing, helmet, desk globe, space elevator, lunar
  eclipse, solar system, constellation, orbit, asteroid belt, space food & more) — every
  drawing is a **single shape** with **no duplicates** of any kind (ids, names and SVG
  structure are all unique).
  Source: `src/lib/templates-space.ts` (validated by `scripts/space-check.ts`).
- The GEN2 generator can no longer add generated space items to this category.
- versionCode 20 / versionName 2.9.

## What's new in v2.8 / تازه‌های نسخه ۲.۸

- **دسته ۱۳ «آب‌وهوا و فصل‌ها» (Weather & Seasons) fully re-drawn**: all 100 drawings are now
  hand-crafted, each one a **different thing** (sun, clouds, rain, rainbow, lightning, snow,
  wind, tornado, moon & stars, seasons gear — umbrella, boots, snowman, sled, kite, igloo,
  coat, scarf, skates, sled, cocoa, fireplace & more) — every drawing is a **single shape**
  with **no duplicates** of any kind (ids, names and SVG structure are all unique).
  Source: `src/lib/templates-weather.ts` (validated by `scripts/weather-check.ts`).
- The GEN2 generator can no longer add generated weather items to this category.
- versionCode 19 / versionName 2.8.

## What's new in v2.7 / تازه‌های نسخه ۲.۷

- **دسته ۱۲ «دنیای دایناسورها» (Dino World) fully re-drawn**: all 100 drawings are now
  hand-crafted, each one a **different thing** (T-Rex, raptors, sauropods, armored &
  horned dinos, duck-bills, pterosaurs, marine reptiles, plus eggs, nests, skeletons,
  fossils & dig-site objects) — every drawing is a **single shape** with **no duplicates**
  of any kind (ids, names and SVG structure are all unique).
  Source: `src/lib/templates-dino.ts` (validated by `scripts/dino-check.ts`).
- The GEN2 generator can no longer add generated dinos to this category.
- versionCode 18 / versionName 2.7.

## What's new in v2.6 / تازه‌های نسخه ۲.۶

- **دسته ۱۱ «حشرات کوچولو» (Little Bugs) fully re-drawn**: all 100 drawings are now
  hand-crafted, each one a **different thing** (butterflies & moths, beetles, bees &
  wasps, flies, hoppers, mantis, dragonflies, spiders & scorpion, ants & termites,
  centipede & millipede, worms & snail, plus hive/web/cocoon objects) — every drawing
  is a **single shape** with **no duplicates** of any kind (ids, names and SVG
  structure are all unique).
  Source: `src/lib/templates-insects.ts` (validated by `scripts/insects-check.ts`).
- The GEN2 generator can no longer add generated bugs to this category.
- versionCode 17 / versionName 2.6.

## What's new in v2.5 / تازه‌های نسخه ۲.۵

- **دسته ۱۰ «زیر دریا» (Under the Sea) fully re-drawn**: all 100 drawings are now
  hand-crafted, each one a **different thing** (fish, sharks & rays, whales &
  dolphins, turtles, octopuses & jellies, crustaceans, shells, corals, sunken
  pirate treasures) — every drawing is a **single shape** with **no duplicates**
  of any kind (ids, names and SVG structure are all unique).
  Source: `src/lib/templates-sea.ts` (validated by `scripts/sea-check.ts`).
- The GEN2 generator can no longer add generated sea creatures to this category.
- versionCode 16 / versionName 2.5.

## What's new in v2.4 / تازه‌های نسخه ۲.۴

- **دسته ۹ «پرنده‌های شاد» (Happy Birds) fully re-drawn**: all 100 drawings are now
  hand-crafted, each one a **different thing** (songbirds, parrots, raptors, water
  birds, flightless giants, farm birds, plus nest/feather/cage objects) — every
  drawing is a **single shape** with **no duplicates** of any kind (ids, names and
  SVG structure are all unique).
  Source: `src/lib/templates-birds.ts` (validated by `scripts/birds-check.ts`).
- The GEN2 generator can no longer add generated birds to this category.
- versionCode 15 / versionName 2.4.

## What's new in v2.3 / تازه‌های نسخه ۲.۳

- **دسته ۸ «اشکال و نقاشی آزاد» (Shapes & Free Draw) fully re-drawn**: all 100 drawings
  are now hand-crafted, each one a **different thing** (shape buddies, patterns,
  mandalas & mazes, paper crafts & toys, doodles, geometric solids & pixel art) —
  every drawing is a **single shape** with **no duplicates** of any kind (ids, names
  and SVG structure are all unique).
  Source: `src/lib/templates-shapes.ts` (validated by `scripts/shapes-check.ts`).
- A hard guard in `templates.ts` guarantees the category always holds exactly these
  100 drawings — no generated variant can sneak back in.
- versionCode 14 / versionName 2.3.

## What's new in v2.2 / تازه‌های نسخه ۲.۲

- **دسته ۵ «خوراکی‌های خوشمزه» (Yummy Food) fully re-drawn**: all 100 drawings are now
  hand-crafted, each one a **different thing** (fruits, veggies, meals, breads, sweets,
  drinks) — every drawing is a **single shape** with **no duplicates** of any kind
  (ids, names and SVG structure are all unique).
  Source: `src/lib/templates-food.ts` (validated by `scripts/food-check.ts`).
- A hard guard in `templates.ts` guarantees the category always holds exactly these
  100 drawings — no generated variant can sneak back in.
- versionCode 13 / versionName 2.2.

## What's new in v2.1 / تازه‌های نسخه ۲.۱

- **دسته ۴ «طبیعت زیبا» (Beautiful Nature) fully re-drawn**: all 100 drawings are now
  hand-crafted, each one a **different thing** (trees of many kinds, flowers, mushrooms,
  leaves, landscapes, waters, gardens, sky) — every drawing is a **single shape** with
  **no duplicates** of any kind (ids, names and SVG structure are all unique).
  Source: `src/lib/templates-nature.ts` (validated by `scripts/nature-check.ts`).
- A hard guard in `templates.ts` guarantees the category always holds exactly these
  100 drawings — no generated variant can sneak back in.
- versionCode 12 / versionName 2.1.

## What's new in v2.0 / تازه‌های نسخه ۲.۰

- **دسته ۳ «دنیای پری‌ها» (Magic World) fully re-drawn**: all 100 drawings are now
  hand-crafted, each one a **different thing** (creatures, castles, wizard items,
  magical rides, magical nature) — every drawing is a **single shape** with **no
  duplicates** of any kind (ids, names and SVG structure are all unique).
  Source: `src/lib/templates-magic.ts` (validated by `scripts/magic-check.ts`).
- A hard guard in `templates.ts` guarantees the category always holds exactly these
  100 drawings — no generated variant can sneak back in.
- New in-app **Download section** (web version, Settings page): Persian APK,
  English APK and the full source ZIP are served from `/api/apk/fa`, `/api/apk/en`
  and `/api/download`.
- versionCode 11 / versionName 2.0.

<p>
  <img src="public/icons/icon-512.png" width="120" alt="Stickman Painter icon" />
  <img src="public/candy-team-logo.webp" width="180" alt="Candy Team Game Studio logo" />
</p>

## Downloads / فایل‌های نصب

| File | Language | App name on phone | applicationId |
|---|---|---|---|
| [`download/color-world-fa.apk`](download/color-world-fa.apk) | فارسی | استیک‌من نقاش | `com.candyteam.colorworld` |
| [`download/color-world-en.apk`](download/color-world-en.apk) | English | Stickman Painter | `com.candyteam.colorworld.en` |

- Fully offline: all 20 categories / 2000 drawings, sounds and artwork storage live inside the APK.
- Single-language builds: the Persian APK is Persian-only and the English APK is English-only (no language chooser, no switcher, other-language voice packs stripped).
- The two builds have different `applicationId`s, so both can be installed side-by-side.
- At app start the **Candy Team Game Studio logo** intro plays on a **black background**, then the game splash follows.

## Build / ساخت

```bash
npm install            # or bun install
npm run build:apk:fa   # → download/color-world-fa.apk
npm run build:apk:en   # → download/color-world-en.apk
```

Requires JDK 21+ and the Android SDK (`ANDROID_HOME` or `android/local.properties`).
See [HOW-TO-BUILD-APK.md](HOW-TO-BUILD-APK.md) for the full guide.

### App icon / splash sources

- Launcher icon artwork (shown as itself, no added blue background): `upload/gyf-Photoroom.png` → regenerated everywhere via
  `node scripts/make-icons.js` + `bunx capacitor-assets generate --android`.
- Studio intro logo: `upload/candy-studio.webp` → `public/candy-team-logo.webp`.

## Web / hosted version

The normal web build is untouched:

```bash
npm run build && npm start   # Next.js standalone server + /api/artworks (SQLite)
```

Screens auto-detect whether the API exists (hosted) or not (APK) and store artworks
accordingly (IndexedDB on device).

## Project layout

- `src/components/color-world/` — all game screens (intro, splash, home, coloring, gallery, rewards, settings)
- `src/app/` — Next.js App Router entry + API routes (hosted mode)
- `scripts/` — APK build pipeline, icon/voice generators
- `android/` — Capacitor Android wrapper (Gradle 8.14, AGP 8.13, SDK 36)
- `public/voice/` — TTS voice lines used by the game

---

Candy Team Game Studio © 2025
