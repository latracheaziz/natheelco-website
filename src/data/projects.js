// `pos` is a percentage position on the Hail map plane; `icon` maps to a lucide icon in MapPin.
// `logoImage` is the brand logo shown inside the card's circle on hover. `size` and `position` are CSS
// background values that zoom past the logo file's empty margins so the mark fills the circle;
// `bg` matches the logo file's own background so the circle edges blend in.
import bakeologyProjectImage from '../../Screenshot_1128.png';

export const projects = [
  {
    id: 1,
    nameAr: 'بيكولوجي شوب',
    nameEn: 'Bakeology Shop',
    logo: 'بيكولوجي شوب',
    logoSize: 'text-xl font-bold',
    logoImage: { src: '/logos/1_backeology.jpg', bg: '#ffffff', size: '81.1%', position: '50% 40.7%' },
    category: 'متجر مخبوزات وحلويات',
    categoryEn: 'Bakery & Sweets Shop',
    shortDesc: 'متجر مخبوزات وحلويات',
    shortDescEn: '(Under Development)',
    description: 'متجر مخبوزات وحلويات ضمن محفظة مشاريع نثيل في حائل، قيد التطوير حاليًا.',
    descriptionEn: 'A bakery and sweets shop in the Natheel portfolio in Hail, currently under development.',
    year: '2027',
    status: 'قيد التطوير',
    statusEn: 'Under Development',
    location: 'حائل',
    locationEn: 'Hail',
    image: bakeologyProjectImage,
    cover: bakeologyProjectImage,
    pos: { x: 38, y: 58 },
    icon: 'croissant',
    color: '#ffc9b9',
  },
  {
    id: 2,
    nameAr: 'هاجس',
    nameEn: 'HAJISS',
    logo: 'هاجس',
    logoSize: 'text-3xl font-bold',
    logoImage: { src: '/logos/2_hajiss.jpeg', bg: '#ffffff', size: '137.8%', position: '46.9% 38.8%' },
    category: 'قهوة مختصة',
    categoryEn: 'Specialty Coffee',
    shortDesc: 'قهوة مختصة',
    shortDescEn: '(01/01/2027)',
    description: 'مقهى للقهوة المختصة ضمن محفظة مشاريع نثيل في حائل، ويخضع للافتتاح في 01/01/2027.',
    descriptionEn: 'A specialty coffee concept in the Natheel portfolio in Hail, scheduled to open on 01/01/2027.',
    website: 'https://www.hajiss.com/',
    year: '2027',
    status: 'نشط',
    statusEn: 'Active',
    location: 'حائل',
    locationEn: 'Hail',
    image: '/slides/hajiss.jpg',
    cover: '/hajiss.jpeg',
    pos: { x: 62, y: 44 },
    icon: 'coffee',
    color: '#588157',
  },

  {
    id: 6,
    nameAr: 'غالية',
    nameEn: 'GHALIA',
    logo: 'غالية',
    logoSize: 'text-2xl font-bold',
    logoImage: { src: '/logos/3_ghalia.jpeg', bg: '#e8dac4', size: '128.8%', position: '52.7% 44.2%' },
    category: 'ضيافة ومطاعم',
    categoryEn: 'Hospitality & Restaurant',
    shortDesc: 'ضيافة ومطاعم',
    shortDescEn: '(Under Development)',
    description: 'مشروع ضيافة ومطاعم ضمن محفظة مشاريع نثيل في حائل، قيد التطوير حاليًا.',
    descriptionEn: 'A hospitality and restaurant project in the Natheel portfolio in Hail, currently under development.',
    year: '2027',
    status: 'قيد التطوير',
    statusEn: 'Under Development',
    location: 'حائل',
    locationEn: 'Hail',
    image: '/ghalia.jpeg',
    cover: '/ghalia.jpeg',
    pos: { x: 80, y: 62 },
    icon: 'cake',
    color: '#a98467',
  },
  {
    id: 3,
    nameAr: 'داني سكوير',
    nameEn: 'Dani Square',
    logo: 'داني سكوير',
    logoSize: 'text-2xl font-bold',
    logoImage: { src: '/logos/4_dani_square.jpg', bg: '#f4f3ed', size: '102.6%', position: '106.2% 52.8%' },
    category: 'وجهة حضرية',
    categoryEn: 'Urban Destination',
    shortDesc: 'وجهة حضرية عصرية على طريق الملك عبدالعزيز في حائل',
    shortDescEn: 'A contemporary urban destination on King Abdulaziz Road in Hail',
    description: 'وجهة حضرية عصرية على طريق الملك عبدالعزيز في حائل، تجمع بين التصميم المدروس بعناية، ومجموعة مختارة من العلامات التجارية، وتجربة مجتمعية نابضة بالحياة.',
    descriptionEn: 'A contemporary urban destination on King Abdulaziz Road in Hail, Dani Square brings together thoughtful design, a curated mix of tenants, and a vibrant community experience.',
    // Extra headed sections shown in the project modal under the description.
    // Each section has either a `body` paragraph or a list of `items` ({ name, desc }).
    sections: [
      {
        title: 'ضمن منظومة نثيل',
        body: 'يندرج المشروع ضمن منظومة نثيل، الشركة السعودية التي تعمل على تحويل الأفكار الواعدة إلى مشاريع منظمة وقابلة للتوسع، مستندةً إلى خبرة تتجاوز 30 عامًا في حائل.',
      },
      {
        title: 'وجهة لحائل',
        body: 'صُمّم داني سكوير ليكون إحدى أبرز الوجهات الحضرية في حائل، حيث يلتقي التصميم المعماري المدروس بالموقع الاستراتيجي وتجربة الزائر المميزة. ويشكّل وجهة تجارية واجتماعية تستقطب السكان والمهنيين والزوار على مدار اليوم.',
      },
      {
        title: 'العلامات التجارية',
        items: [
          { name: 'هاجس كافيه', desc: 'مقهى وخدمات توريد ومتجر إلكتروني' },
          { name: 'بيكولوجي', desc: 'وجبات البرنش والكرواسون الفرنسي' },
          { name: 'غالية', desc: 'الحلويات والمعجنات' },
        ],
      },
      {
        title: 'الموقع وسهولة الوصول',
        body: 'يقع داني سكوير في حي الزبارة على طريق الملك عبدالعزيز، أحد أكثر المناطق التجارية حيويةً في حائل. ويتمتع بواجهة مباشرة على طريق الملك عبدالعزيز وبالقرب من ملعب حائل الرياضي، كما يضم أربع واجهات ومواقف سيارات مخصصة لزواره.',
      },
    ],
    sectionsEn: [
      {
        title: 'Part of the Natheel ecosystem',
        body: 'The project is part of Natheel, a Saudi company that transforms promising ideas into well-structured, scalable ventures, drawing on more than 30 years of experience in Hail.',
      },
      {
        title: 'A destination for Hail',
        body: 'Designed to become one of Hail’s leading urban destinations, Dani Square combines considered architecture, a strategic location, and a welcoming visitor experience. It serves as a commercial and social hub, attracting residents, professionals, and visitors throughout the day.',
      },
      {
        title: 'Tenant mix',
        items: [
          { name: 'Hajiss Café', desc: 'café, supply services, and online store' },
          { name: 'Bakeology', desc: 'brunch and French croissants' },
          { name: 'Ghalia', desc: 'sweets and pastries' },
        ],
      },
      {
        title: 'Location and access',
        body: 'Located in Al Zibarah District on King Abdulaziz Road, one of Hail’s busiest commercial corridors, Dani Square benefits from direct road frontage and close proximity to Hail Sports Stadium. The development features four frontages and dedicated parking.',
      },
    ],
    year: '2027',
    status: 'قيد التطوير',
    statusEn: 'Under Development',
    location: 'حي الزبارة، حائل',
    locationEn: 'Al Zibarah, Hail',
    image: '/dani-square-building.jpg',
    cover: '/dani-square-building.jpg',
    pos: { x: 26, y: 36 },
    icon: 'store',
    color: '#5b7a99',
  },
];

export const hq = {
  id: 'hq',
  nameAr: 'نثيل',
  nameEn: 'NATHEEL',
  category: 'حائل، المملكة العربية السعودية',
  categoryEn: "Hail, Kingdom of Saudi Arabia",
  pos: { x: 48, y: 26 },
  icon: 'landmark',
};

export const heroStats = [
  { value: '+250', label: 'إجمالي المتابعين', labelEn: 'Total Followers' },
  { value: '+45', label: 'المنشورات والتفاعلات', labelEn: 'Posts & Engagement' },
  { value: '04', label: 'منصات التواصل', labelEn: 'Social Platforms' },
  { value: '+1200', label: 'وصول الصفحة', labelEn: 'Page Reach' },
];
