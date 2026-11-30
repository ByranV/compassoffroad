/* Site content data — Compass Off Road Trailers */
const UP = 'assets/uploads/';

const SITE = {
  phone: '+27 (0)82 786 5674',
  phoneHref: 'tel:+27827865674',
  whatsapp: '27827865674',
  email: 'info@compassoffroad.co.za',
  address: '72 Kerk street (behind Choppies Super market at entrance gate in Zendeling street), Rustenburg 0299',
  contacts: [
    { name: 'Naudine Myburgh', phone: '071 422 4259' },
    { name: 'Duan Myburgh', phone: '082 786 5674' }
  ],
  social: {
    facebook: 'https://www.facebook.com/compassoffroad',
    youtube: 'https://www.youtube.com/channel/UCcYhcIZdkbL3I-fwbPTzK7g',
    instagram: 'https://www.instagram.com/compass_offroad/'
  },
  mapEmbed: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2018.3178877938358!2d27.249344060951675!3d-25.663552814941216!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x1ebe0be17eadd53d%3A0x5f1aeabc8b0f4697!2s72%20Kerk%20St%2C%20Rustenburg%2C%202999!5e0!3m2!1sen!2sza!4v1612431177535!5m2!1sen!2sza'
};

const INCLUDED_BASE = [
  '270 ° Awning', 'Cupboards', '5L Geyser', '2 Plate gas burner',
  'Interior wash basin (hot and cold water)',
  '4x Exterior amber & white Lumeno lights', '2x Interior amber & white Lumeno lights',
  'High density foam matress', 'Fridge slide for 90L National Luna fridge freezer',
  'Front fold out double bed'
];

const OPTIONAL_ACCESSORIES = [
  'Cellphone bags by Main beds', 'Interior Washbasin Bag (toothbrush)', 'Footbin at Bed',
  'Cutlery Bag', 'Tool Bag', 'Compartimental Door Bag', 'Interior Liquor Cabinet',
  '105 Hour amp Deltec Battery', 'Tent Pole Bag for Nose cone', 'Electrical Plug at main bed',
  'Shower cubicle', 'Tarzan Bars', '1x 3kg Gas cylinder', '1x 5kg Gas cylinder'
];

const TRAILERS = [
  {
    id: 'renoster', sleepers: 2, name: 'Renoster', option: 'Renoster - 2 Sleeper / 1 Door',
    lines: ['2 sleeper', '1 door'],
    icon: UP + '2022/07/rhino-2-sleeper.png', animal: UP + '2022/08/rhino.png',
    price: 'R309,000',
    photos: ['2021/02/compass_off_road_trailer_image2.png', '2021/02/compass-off-road-4x4-trailer-photo-features-1.jpg',
      '2021/02/compass_off_road_4x4_trailers_specifications_cupboards.jpg', '2021/02/compass-off-road-4x4-trailer-photo-features-11.jpg'],
    specs: ['2 Sleeper', '1x Main entrance door', 'Length (hitch to spare wheel): 4700mm', 'Width: 1800mm',
      'Height (pitched): 2600mm', 'Height (folded): 1950mm', 'Dry weight estimate: 860kg', 'Interior: 1700mm x 1100mm'],
    included: INCLUDED_BASE
  },
  {
    id: 'gemsbok', sleepers: 2, name: 'Gemsbok', option: 'Gemsbok - 2 Sleeper / 2 Doors',
    lines: ['2 sleeper', '2 doors'],
    icon: UP + '2022/07/gemsbok-2-sleeper-2-doors.png', animal: UP + '2022/08/oryx.png',
    price: 'R315,000', note: 'BLACK NOVEMBER SPECIAL – ORDER BEFORE 30 NOV 2024',
    photos: ['2022/08/Trailer-left-right-door.png'],
    specs: ['2 Sleeper', '2x Main entrance doors', 'Length (hitch to spare wheel): 4700mm', 'Width: 1800mm',
      'Height (pitched): 2600mm', 'Height (folded): 1950mm', 'Dry weight estimate: 860kg', 'Interior: 1700mm x 1100mm'],
    included: INCLUDED_BASE
  },
  {
    id: 'rooikat', sleepers: 3, name: 'Rooikat', option: 'Rooikat - 3 Sleeper / 1 Door',
    lines: ['2 sleeper with Dinette', '1 door'],
    icon: UP + '2022/07/rooikat-3-sleeper.png', animal: UP + '2022/08/rooikat.png',
    price: 'R322,575',
    photos: ['2021/02/compass_off_road_trailer_image2.png', '2022/08/compass_off_road_trailers_rooikat-2.jpg',
      '2022/08/compass_off_road_trailers_rooikat-1.jpg', '2021/02/compass-off-road-4x4-trailer-photo-features-11.jpg'],
    specs: ['2 Sleeper', 'Dinette', '1x Main entrance door', 'Length (hitch to spare wheel): 4700mm', 'Width: 1800mm',
      'Height (pitched): 2600mm', 'Height (folded): 1950mm', 'Dry weight estimate: 860kg', 'Interior: 1700mm x 1100mm'],
    included: INCLUDED_BASE.map(i => i.startsWith('4x Exterior') ? '3x Exterior amber & white Lumeno lights' : i)
  },
  {
    id: 'seekoei', sleepers: 4, name: 'Seekoei', option: 'Seekoei - 4 Sleeper / 1 Door',
    lines: ['4 sleeper', '1 door'],
    icon: UP + '2022/07/hippo-4-sleeper.png', animal: UP + '2022/08/hippo.png',
    price: 'R315,000',
    photos: ['2021/02/compass_off_road_trailer_image2.png', '2021/02/compass-off-road-4x4-trailer-photo-features-10.jpg',
      '2021/02/compass-off-road-4x4-trailer-photo-features-11.jpg', '2021/02/compass-off-road-4x4-trailer-photo-features-16.jpg'],
    specs: ['4 Sleeper', '1x Main entrance door', 'Length (hitch to spare wheel): 4700mm', 'Width: 1800mm',
      'Height (pitched): 2600mm', 'Height (folded): 1950mm', 'Dry weight estimate: 860kg', 'Interior: 1700mm x 1100mm'],
    included: INCLUDED_BASE.map(i => i === 'Front fold out double bed' ? 'Front and side fold out double bed' : i)
  },
  {
    id: 'viking-valhalla', sleepers: 2, name: 'Viking Valhalla', option: 'Viking Valhalla - 2 Sleeper / 2 Door', isNew: true,
    lines: ['2 sleeper', '2 doors'],
    icon: UP + '2022/07/gemsbok-2-sleeper-2-doors.png', animal: UP + '2025/05/offroad_trailer_valhalla_viking.png',
    price: 'R315,000',
    description: 'The Viking offers a comfortable living space larger than that of the Compass for outdoor adventures, with 4×4 capabilities, all while enabling you to experience nature away from traditional accommodations',
    specIntro: 'The Viking has all the same standard features as the Compass. with added floor Space. cupboards and Cupboard space. Also being able to chose from different colours. and customisations to make it your own.',
    photos: ['2025/05/off_Road_Trailer_valhalla_viking.png', '2025/05/off-road-trailer_viking-valhala_2.jpg',
      '2021/02/compass-off-road-4x4-trailer-photo-features-11.jpg', '2021/02/compass-off-road-4x4-trailer-photo-features-16.jpg',
      '2025/05/off-road-trailer_viking-valhala_3.jpg', '2025/05/off-road-trailer_viking-valhala_1.jpg'],
    specs: ['2 Sleeper', '2x Main entrance door', 'Length (hitch to spare wheel): 5220mm', 'Width: 1800mm',
      'Height (pitched): 2600mm', 'Height (folded): 1950mm', 'Dry weight estimate: 860kg', 'Interior: 1700mm x 1100mm'],
    included: INCLUDED_BASE.map(i => i === 'Front fold out double bed' ? 'Front and side fold out double bed' : i)
  }
];

const INTERIOR_EXTRAS = ['Cellphone bags by main beds', 'Bag for sink wash station', 'Interior washbasin bag (toothbrush)',
  'Interior mosquito nets', 'Footbin at bed', 'Cutlery bag', 'Tool bag', 'Compartmental door bag', 'Interior Liquor Cabinet'];
const EXTERIOR_EXTRAS = ['105 hour amp Deltec battery', 'Tent pole bag for nose cone', 'Electrical plug at main bed',
  'Shower cubicle', 'Tarzan bars', '90L Fridge', '3kg Gas cylinder + Bracket', '5kg Gas cylinder + Bracket'];

const ACCESSORIES = [
  { title: 'front double bed', img: '2021/02/compass-off-road-4x4-trailer-photo-features-11.jpg', text: 'The 2/3 and 4 sleeper has a front foldout double bed – custom made.' },
  { title: 'side double bed', img: '2021/02/compass-off-road-4x4-trailer-photo-features-16.jpg', text: 'The 4 sleeper has a side foldout double bed.' },
  { title: 'cupboards', img: '2021/02/compass-off-road-4x4-trailer-photo-features-1-1.jpg', text: 'Cupboard section with basin included. Add additonal extra interior cupboards with shelves & space for a porta-potty.' },
  { title: '270 ° awning', img: '2021/02/compass_off_road_4x4_trailers_specifications_awning.jpg', text: 'High quality 270° awning with ripstop silver canvas.' },
  { title: 'geyser', img: '2021/02/compass-off-road-4x4-trailer-photo-features-5.jpg', text: '5 Liter geyser.' },
  { title: 'stove', img: '2021/02/compass-off-road-4x4-trailer-photo-features-22.jpg', text: '2 plate gas stove.' },
  { title: 'basin', img: '2021/02/compass_off_road_4x4_trailers_specifications_basin.jpg', text: 'Washbasin inside with hot & cold water.' },
  { title: 'outside lighting', img: '2021/02/compass-off-road-4x4-trailer-photo-features-20.jpg', text: '4 Amber & white Lumeno lights outside.' },
  { title: 'inside lighting', img: '2021/02/compass-off-road-4x4-trailer-photo-features-21.jpg', text: '2 White Lumeno lights inside.' },
  { title: 'mattress', img: '2021/02/compass-off-road-4x4-trailer-photo-features-14.jpg', text: 'High density foam mattress.' },
  { title: 'fridge slide', img: '2021/02/compass-off-road-4x4-trailer-photo-features-2-1.jpg', text: 'Fridge slide to fit a 90 liter National Luna.' }
];

const GALLERY_PHOTOS = [
  'IMG-20210112-WA0005', 'compass-off-road-4x4-trailer-photo-1', 'compass-off-road-4x4-trailer-photo-2',
  'compass-off-road-4x4-trailer-photo-3', 'compass-off-road-4x4-trailer-photo-4', 'compass-off-road-4x4-trailer-photo-5',
  ...[1, 2, 3, 4, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 18, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 34, 35,
    36, 37, 38, 39, 40, 41, 42, 44, 45].map(n => 'compass-off-road-4x4-trailer-photo-6-' + n),
  ...['24', '23', '19', '10', '9', '8', '12', '17', '18', '4', '2', '1', '6', '22', '26', '1-1', '2-1', '16', '13', '11']
    .map(n => 'compass-off-road-4x4-trailer-photo-features-' + n)
].map(n => ({ thumb: UP + '2021/02/' + n + '-400x284.jpg', full: UP + '2021/02/' + n + '.jpg' }));

const TRIP_PHOTOS = Array.from({ length: 102 }, (_, i) => i + 5)
  .filter(n => n !== 48 && n !== 71)
  .map(n => UP + '2021/11/IMG-20211110-WA' + String(n).padStart(4, '0') + '.jpg');

const SPONSORS = ['wimpy', 'spar', 'sanlam', 'pick-n-pay', 'magalies-canvas', 'laudre', 'cape-union-mart', 'afsaal',
  'koedoesrus', 'Drie-berge', 'Erasmus-bush-camp2', 'burning-bush2'].map(n => UP + '2021/11/' + n + '.png');

const PRIZES = [
  { img: 'afsaal', text: 'Afsaal karavaan en Boskamp.' },
  { img: 'Erasmus-bush-camp2', text: 'Erasmus bush camp situated in the Dinokeng game reserve.', by: 'Pieter Erasmus' },
  { img: 'doornrivier', text: 'Doornrivier 4×4 vir 2 gesinne op die kampterrein', by: 'Andre Van der Merwe' },
  { img: 'kyleu', text: '2 Nights for 4 adults at Kyleu Bush Camp.', by: 'Sherry Symmons' },
  { img: 'koedoesrus', text: 'A weekend for 4 people at Koedoesrus Bushcamp & Accommodation.', by: 'H C Van der Westhuizen' },
  { img: 'Drie-berge', text: 'Naweek kamp by Drie Berge Karavaanpark.' },
  { img: 'burning-bush2', text: 'Braai wood and blits for the weekend and individual give-aways.', by: 'Ernie Pieterse' },
  { img: 'compass', text: 'Various camp gear & vouchers.' }
].map(p => ({ ...p, img: UP + '2021/11/' + p.img + '.png' }));

/* Menu order: newest model first */
const MENU_TRAILERS = [TRAILERS[4], ...TRAILERS.slice(0, 4)];

/* Card cover photos (home page trailer cards) */
const COVERS = {
  'renoster': '2021/02/compass_off_road_trailer_image2.png',
  'gemsbok': '2022/08/Trailer-left-right-door.png',
  'rooikat': '2022/08/compass_off_road_trailers_rooikat-2.jpg',
  'seekoei': '2021/02/compass-off-road-4x4-trailer-photo-features-16.jpg',
  'viking-valhalla': '2025/05/off_Road_Trailer_valhalla_viking.png'
};
TRAILERS.forEach(t => { t.cover = UP + COVERS[t.id]; t.doors = t.lines[1]; });

/* YouTube videos. short: true = vertical YouTube Short (shown in a 9:16 frame, not 16:9). */
const VIDEOS = {
  viHgVRJas1A: { title: 'Compass off Road 4x4 Trailers - River Crossing', short: false },
  N46_2QKczFI: { title: 'Off-Road 4x4 trailer - Drone footage', short: false },
  Xe3t86OHkNo: { title: 'Compass off Road 4x4 Trailers - River Crossing', short: false },
  sSxqs8JhKBw: { title: 'Off-Road Trailer', short: true },
  roXf6ChnvaA: { title: 'Off-Road Trailer', short: true },
  yBpEveHEo3M: { title: 'Off-Road Trailer', short: true },
  JnDVhodF9Ig: { title: 'Off-Road Trailer', short: true }
};
