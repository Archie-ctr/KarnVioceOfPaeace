// All image assets used across the site
export const IMAGES = {
  logo: '/images/logo copy.jpg',
  stationHouse: '/images/House1 copy.jpg',
  studio: '/images/Studio.jpg',
  studio1: '/images/Studio1.jpg',
  house1: '/images/House1.jpg',

  // Pexels - Radio/Studio
  radioStudio1: 'https://images.pexels.com/photos/7598545/pexels-photo-7598545.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  radioStudio2: 'https://images.pexels.com/photos/32213246/pexels-photo-32213246.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  radioStudio3: 'https://images.pexels.com/photos/164755/pexels-photo-164755.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  radioStudio4: 'https://images.pexels.com/photos/270288/pexels-photo-270288.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  radioStudio5: 'https://images.pexels.com/photos/682082/pexels-photo-682082.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  radioStudio6: 'https://images.pexels.com/photos/9381749/pexels-photo-9381749.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  radioPresenter1: 'https://images.pexels.com/photos/7598550/pexels-photo-7598550.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  radioPresenter2: 'https://images.pexels.com/photos/9387374/pexels-photo-9387374.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',

  // Pexels - Liberia/Africa/Community
  liberia1: 'https://images.pexels.com/photos/36188072/pexels-photo-36188072.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  liberia2: 'https://images.pexels.com/photos/27651195/pexels-photo-27651195.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  liberia3: 'https://images.pexels.com/photos/28397919/pexels-photo-28397919.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  liberia4: 'https://images.pexels.com/photos/28344263/pexels-photo-28344263.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  liberia5: 'https://images.pexels.com/photos/31948227/pexels-photo-31948227.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  community1: 'https://images.pexels.com/photos/34735590/pexels-photo-34735590.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  community2: 'https://images.pexels.com/photos/38113337/pexels-photo-38113337.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',

  // Pexels - Podcast
  podcast1: 'https://images.pexels.com/photos/11449473/pexels-photo-11449473.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  podcast2: 'https://images.pexels.com/photos/36357088/pexels-photo-36357088.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  podcast3: 'https://images.pexels.com/photos/10933702/pexels-photo-10933702.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  podcast4: 'https://images.pexels.com/photos/38125420/pexels-photo-38125420.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',

  // Pexels - News/Journalism
  news1: 'https://images.pexels.com/photos/158651/news-newsletter-newspaper-information-158651.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  news2: 'https://images.pexels.com/photos/3866816/pexels-photo-3866816.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  news3: 'https://images.pexels.com/photos/6305505/pexels-photo-6305505.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
};

// Rotating news article images
export const NEWS_IMAGES = [
  IMAGES.liberia1, IMAGES.radioStudio1, IMAGES.community1,
  IMAGES.liberia2, IMAGES.radioPresenter1, IMAGES.community2,
  IMAGES.liberia3, IMAGES.radioStudio2, IMAGES.liberia4,
];

// Hero slider slides
export const HERO_SLIDES = [
  {
    image: IMAGES.stationHouse,
    title: 'The Voice of Peace',
    subtitle: 'Broadcasting from Karnplay City since 2005',
    label: 'Radio Karn · 102.5 FM',
  },
  {
    image: IMAGES.radioStudio1,
    title: 'Live on Air Every Day',
    subtitle: 'Quality programming 24 hours a day, 7 days a week',
    label: 'On Air',
  },
  {
    image: IMAGES.liberia1,
    title: 'Serving Our Community',
    subtitle: 'Connecting the people of Nimba County through trusted broadcasting',
    label: 'Nimba County · Liberia',
  },
  {
    image: IMAGES.radioPresenter1,
    title: 'Your Stories, Your Voice',
    subtitle: 'News, education, health, sports and entertainment for Liberia',
    label: 'Community Radio',
  },
  {
    image: IMAGES.community1,
    title: 'Peace & Development',
    subtitle: 'Promoting unity, reconciliation, and progress through the airwaves',
    label: 'Karnplay City',
  },
  {
    image: IMAGES.radioStudio2,
    title: 'Professional Broadcasting',
    subtitle: 'State-of-the-art studios, experienced presenters, trusted journalism',
    label: 'Since 2005',
  },
];

// Gallery images
export const GALLERY_IMAGES = [
  { src: IMAGES.stationHouse, title: 'Station Building & Tower', category: 'Facility' },
  { src: IMAGES.studio, title: 'Main Broadcast Studio', category: 'Studio' },
  { src: IMAGES.studio1, title: 'Production Room', category: 'Studio' },
  { src: IMAGES.radioStudio1, title: 'Live Broadcasting', category: 'On Air' },
  { src: IMAGES.radioStudio2, title: 'News Recording Session', category: 'Studio' },
  { src: IMAGES.radioPresenter1, title: 'Morning Show', category: 'Programs' },
  { src: IMAGES.liberia1, title: 'Community Outreach', category: 'Events' },
  { src: IMAGES.community1, title: 'Community Festival Coverage', category: 'Events' },
  { src: IMAGES.liberia2, title: 'Market Coverage', category: 'News' },
  { src: IMAGES.radioStudio4, title: 'Studio Microphones', category: 'Studio' },
  { src: IMAGES.liberia5, title: 'Cultural Event', category: 'Events' },
  { src: IMAGES.podcast1, title: 'Podcast Recording', category: 'Podcast' },
];

// Roles system
export const ROLES = [
  { id: 'super_admin', label: 'Super Administrator', level: 1 },
  { id: 'station_director', label: 'Station Director / General Manager', level: 2 },
  { id: 'deputy_manager', label: 'Deputy Station Manager', level: 3 },
  { id: 'administrator', label: 'Administrator', level: 4 },
  { id: 'news_director', label: 'News Director', level: 5 },
  { id: 'news_editor', label: 'News Editor', level: 6 },
  { id: 'journalist', label: 'Journalist / Reporter', level: 7 },
  { id: 'program_manager', label: 'Program Manager', level: 8 },
  { id: 'presenter', label: 'Presenter / Host', level: 9 },
  { id: 'producer', label: 'Producer', level: 10 },
  { id: 'dj', label: 'DJ / Music Coordinator', level: 11 },
  { id: 'engineering_manager', label: 'Engineering Manager', level: 12 },
  { id: 'broadcast_engineer', label: 'Broadcast Engineer / Technician', level: 13 },
  { id: 'marketing_manager', label: 'Marketing & Advertising Manager', level: 14 },
  { id: 'finance_manager', label: 'Finance Manager', level: 15 },
  { id: 'accountant', label: 'Accountant', level: 16 },
  { id: 'hr_manager', label: 'Human Resource Manager', level: 17 },
  { id: 'it_admin', label: 'IT Administrator', level: 18 },
  { id: 'receptionist', label: 'Receptionist / Secretary', level: 19 },
  { id: 'librarian', label: 'Librarian / Media Archivist', level: 20 },
  { id: 'registered_listener', label: 'Registered Listener / Member', level: 21 },
  { id: 'guest', label: 'Guest / Public Visitor', level: 22 },
] as const;

export type RoleId = (typeof ROLES)[number]['id'];

// Role permission checks
export const isAdminRole = (role: string) =>
  ['super_admin','station_director','deputy_manager','administrator'].includes(role);

export const canPublishNews = (role: string) =>
  ['super_admin','station_director','deputy_manager','administrator','news_director','news_editor'].includes(role);

export const canWriteNews = (role: string) =>
  canPublishNews(role) || ['journalist'].includes(role);

export const canManagePrograms = (role: string) =>
  isAdminRole(role) || ['program_manager','producer'].includes(role);

export const canManageFinance = (role: string) =>
  isAdminRole(role) || ['finance_manager','accountant'].includes(role);

export const canManageHR = (role: string) =>
  isAdminRole(role) || ['hr_manager'].includes(role);

export const canManageInventory = (role: string) =>
  isAdminRole(role) || ['engineering_manager','broadcast_engineer','it_admin'].includes(role);

export const canManageAds = (role: string) =>
  isAdminRole(role) || ['marketing_manager'].includes(role);
