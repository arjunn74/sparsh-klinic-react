export interface ClinicContact {
  name: string;
  tagline: string;
  hairPhone: string;
  hairPhoneHref: string;
  skinPhone: string;
  skinPhoneHref: string;
  landline: string;
  landlineHref: string;
  primaryEmail: string;
  doctorEmail: string;
  addressLines: string[];
  fullAddress: string;
  mapUrl: string;
  facebookUrl: string;
}

export const CLINIC: ClinicContact = {
  name: 'The Sparsh Klinic',
  tagline: 'Hair Transplant & Dermatology Centre',
  hairPhone: '+91 99185 48555',
  hairPhoneHref: 'tel:+919918548555',
  skinPhone: '+91 78971 55575',
  skinPhoneHref: 'tel:+917897155575',
  landline: '0522-4002770',
  landlineHref: 'tel:05224002770',
  primaryEmail: 'sparshkliniclucknow@gmail.com',
  doctorEmail: 'drankitkapoor@gmail.com',
  addressLines: [
    '4/491, Vivek Khand',
    'Near Patrakar Puram Crossing',
    'Gomti Nagar, Lucknow - 226010',
  ],
  fullAddress:
    '4/491, Vivek Khand, Near Patrakar Puram Crossing, Gomti Nagar, Lucknow - 226010, Uttar Pradesh',
  mapUrl:
    'https://www.google.com/maps/search/?api=1&query=4%2F491+Vivek+Khand+Patrakar+Puram+Crossing+Gomti+Nagar+Lucknow+226010',
  facebookUrl: 'https://www.facebook.com/sparshhairtransplantindia/',
};

export interface NavLinkItem {
  label: string;
  to: string;
  description?: string;
}

export const PROCEDURE_SIDEBAR_LINKS: NavLinkItem[] = [
  { label: 'Hair Transplant Procedures', to: '/procedures', description: 'FUT, FUE, FoEx & Body Hair Transplant' },
  { label: 'FUE Hair Transplantation', to: '/fue', description: 'Stitch-less micro-punch extraction' },
  { label: 'FUT Hair Transplantation', to: '/fut', description: 'High-yield follicular strip method' },
  { label: 'Skin Care', to: '/skincare', description: 'Dermatology, Cosmetology & Dermato-Surgery' },
  { label: 'Result Gallery', to: '/result', description: 'Before & after outcomes' },
  { label: 'Video Gallery', to: '/videogallery', description: 'Hair, skin & laser clinic videos' },
  { label: 'Testimonials', to: '/testimonials', description: 'Stories from domestic & global patients' },
  { label: 'NEWS', to: '/news', description: 'Awards, press & BMJ certification' },
  { label: 'FAQ', to: '/faq', description: 'Candidacy, growth timeline & care' },
  { label: 'Medical Tourism', to: '/medicaltourism', description: 'Care for USA, Canada, UK & Gulf guests' },
];

export const HERO_SLIDES = [
  {
    id: 'men-hair-transplant',
    eyebrow: 'Gomti Nagar, Lucknow · Icons of Health Honoree',
    title: 'Hair Restoration with Natural, Lasting Results',
    subtitle:
      'World-class FUE, FUT, and stitch-less FoEx hair restoration performed by qualified MD specialists and experienced technicians in a serene, modern clinic.',
    image: '/images/hero-clinic-lounge.jpg',
    imageAlt: 'Calm modern reception and consultation lounge aesthetic representing The Sparsh Klinic',
    ctaLabel: 'Book Consultation',
    ctaTo: '/contact',
    secondaryLabel: 'Explore FUE & FUT',
    secondaryTo: '/procedures',
  },
  {
    id: 'infrastructure',
    eyebrow: 'World-Class Infrastructure',
    title: 'Precision Surgical Care & Modern Laser Aesthetics',
    subtitle:
      'A multispecialty aesthetic, cosmetic, dermatology, and hair transplant centre trusted by patients across India and from the USA, Canada, UK, and Gulf Countries.',
    image: '/images/hero-treatment-room.jpg',
    imageAlt: 'Modern dermatological and surgical treatment suite aesthetic',
    ctaLabel: 'Meet Our Doctors',
    ctaTo: '/doctor',
    secondaryLabel: 'Skin & Laser',
    secondaryTo: '/laser',
  },
];

export const HOME_VIDEOS = [
  {
    id: 'xVVjosU-Qs8',
    title: 'Donor Area Assessment & Hair Transplant Result',
    category: 'Hair Transplant',
    description:
      'Close-up inspection showing natural hair coverage and discrete donor area healing after hair restoration.',
    thumbnail: '/images/yt-xVVjosU-Qs8.jpg',
    embedUrl: 'https://www.youtube.com/embed/xVVjosU-Qs8?rel=0&autoplay=1',
    watchUrl: 'https://www.youtube.com/watch?v=xVVjosU-Qs8',
  },
  {
    id: 'bXNU6ktHm9I',
    title: 'Limitations of Medicines in Androgenetic Alopecia',
    category: 'Patient Education',
    description:
      'Why medications can only pause hair loss temporarily while no medicine — Allopathic, Homeopathy, or Ayurvedic — can create new hair follicles.',
    thumbnail: '/images/education-editorial.jpg',
    embedUrl: 'https://www.youtube.com/embed/bXNU6ktHm9I?rel=0&autoplay=1',
    watchUrl: 'https://www.youtube.com/watch?v=bXNU6ktHm9I',
  },
  {
    id: 'RRo7MwJtgB4',
    title: 'Advanced Skin & Laser Treatment at The Sparsh Klinic',
    category: 'Skin & Laser',
    description:
      'Inside the clinic procedure room showing supervised dermatological laser therapy performed with protective protocols.',
    thumbnail: '/images/yt-RRo7MwJtgB4.jpg',
    embedUrl: 'https://www.youtube.com/embed/RRo7MwJtgB4?rel=0&autoplay=1',
    watchUrl: 'https://www.youtube.com/watch?v=RRo7MwJtgB4',
  },
];

export interface DoctorProfile {
  id: string;
  name: string;
  credentials: string;
  role: string;
  image?: string;
  summary: string;
  highlights: string[];
}

export const DOCTORS: DoctorProfile[] = [
  {
    id: 'ankit-kapoor',
    name: 'Dr. Ankit Kapoor',
    credentials: 'MBBS, MD (Skin - Ahmedabad), Fellow in Dermatosurgery',
    role: 'Dermatologist, Dermatosurgeon & Hair Transplant Surgeon',
    image: '/images/dr-ankit-portrait.jpg',
    summary:
      'The cosmetic surgery and dermatosurgery experience of Dr. Ankit Kapoor is the driving force behind The Sparsh Klinic’s hair transplant program. Known for consistent results and clear patient communication, he leads both FUE and FUT restoration procedures alongside a extensively trained team.',
    highlights: [
      'Honored with "Icons of Health 2016" by Times of India & Navbharat Times (presented by Hon. Governor Shri Ram Naik on April 10, 2016)',
      'Pioneer of stitch-less FUE hair transplantation in Central and Eastern Uttar Pradesh',
      'Participant, BMJ Masterclass Webinar series on Psoriasis (February – March 2021)',
      'Experienced in FUE, FUT, FoEx, and body hair transplantation with natural hairline design',
    ],
  },
  {
    id: 'bhavna-kapoor',
    name: 'Dr. (Mrs.) Bhavna Kapoor',
    credentials: 'MBBS, MD (Skin - Ahmedabad)',
    role: 'Medical Cosmetologist & Laser Specialist',
    summary:
      'Working alongside Dr. Ankit Kapoor, Dr. Bhavna Kapoor leads medical cosmetology, clinical dermatology, and advanced laser aesthetics at The Sparsh Klinic. Together with the clinic’s extensively trained technical team, she ensures safe, individualized skin, laser, and hair care.',
    highlights: [
      'Specializes in clinical dermatology, facial pigmentation, acne care, and anti-aging therapies',
      'Oversees advanced laser rejuvenation, Carbon Peel, Q-Switched tattoo removal, and HydraFacial protocols',
      'Collaborative leadership of The Sparsh Klinic’s hair restoration and aesthetic care team',
      'Dedicated to patient comfort, hygiene, and thorough post-procedure follow-up',
    ],
  },
];

export interface LaserTreatment {
  name: string;
  tag: string;
  description: string;
  idealFor: string;
}

export const LASER_TREATMENTS: LaserTreatment[] = [
  {
    name: 'Carbon Peel Laser',
    tag: 'Instant Glow',
    description:
      'A non-invasive laser facial designed to brighten, purify pores, and deliver an instant, refreshed skin glow ahead of important events or meetings.',
    idealFor: 'Dull skin, enlarged pores, pre-event radiance',
  },
  {
    name: 'Q-Switched Laser',
    tag: 'Tattoo & Pigment',
    description:
      'Targeted Q-Switched laser technology used for painless tattoo removal and correction of stubborn unwanted pigmentation.',
    idealFor: 'Tattoo removal, pigmentation correction',
  },
  {
    name: 'Photo Rejuvenation & HydraFacial',
    tag: 'Skin Refreshing',
    description:
      'Safe deep cleansing and photo-rejuvenation protocols suitable across varied skin types to revitalize tone, clarity, and hydration.',
    idealFor: 'Uneven tone, congestion, tired skin',
  },
  {
    name: '3-in-1 Laser Hair Reduction',
    tag: '755nm + 808nm + 1064nm',
    description:
      'Multi-wavelength laser system combining 755nm, 808nm, and 1064nm wavelengths for effective reduction of unwanted facial and body hair.',
    idealFor: 'Permanent hair reduction on face and body',
  },
  {
    name: 'mnRF Therapy',
    tag: 'Micro-Needling RF',
    description:
      'Modern micro-needling radiofrequency therapy that stimulates collagen remodeling to smooth acne scars, chickenpox scars, stretch marks, and open pores while tightening skin.',
    idealFor: 'Acne scars, stretch marks, skin tightening',
  },
  {
    name: 'PRF (Plasmo Lifting)',
    tag: 'Hair Thinning',
    description:
      'A specialized patented regenerative therapy used to support hair density and manage hair thinning in both men and women.',
    idealFor: 'Early thinning, supportive post-transplant care',
  },
  {
    name: 'Theradome LH80 Pro',
    tag: 'Laser Hair Helmet',
    description:
      'Low-level laser therapy helmet offered as part of non-surgical hair loss management to help strengthen existing follicles.',
    idealFor: 'Non-surgical hair loss management',
  },
];

export const SKINCARE_CATEGORIES = [
  {
    title: 'Clinical Dermatology',
    subtitle: 'Evidence-based medical care for acute and chronic skin and hair disorders.',
    treatments: [
      'Facial Pigmentation Management',
      'Acne & Breakout Treatment',
      'Hair Loss Evaluation & Therapy',
      'Psoriasis Care',
      'Vitiligo Treatment',
    ],
  },
  {
    title: 'Medical Cosmetology',
    subtitle: 'Refined, minimally invasive aesthetic treatments to refresh and rejuvenate.',
    treatments: [
      'Skin Polishing',
      'Chemical Peeling',
      'Bio-Peeling',
      'Botox & Dermal Fillers',
      'HydraFacial & Skin Brightening',
    ],
  },
  {
    title: 'Dermato-Surgery & Lasers',
    subtitle: 'Precision surgical and energy-based procedures performed under specialist supervision.',
    treatments: [
      'FUE & FUT Hair Transplants',
      'Derma Rollers for Acne Scars',
      'Scar Revision Surgery',
      'Radiofrequency Surgery',
      'Cryosurgery & Sclerotherapy',
    ],
  },
];

export interface TestimonialItem {
  name: string;
  location: string;
  procedure: string;
  quote: string;
}

export const TESTIMONIALS: TestimonialItem[] = [
  {
    name: 'Randhir Dutt',
    location: 'Jaipur, India',
    procedure: 'Hair Transplant',
    quote:
      'The hospitality of the team made the entire experience comfortable from start to finish. Dr. Ankit Kapoor communicated clearly and cared personally throughout my procedure.',
  },
  {
    name: 'Mohammad Anwar',
    location: 'Dubai, UAE',
    procedure: 'Medical Tourism · Hair Transplant',
    quote:
      'I was impressed by the cleanliness of The Sparsh Klinic, the well-behaved and attentive staff, and the operation theater equipped with modern instruments.',
  },
  {
    name: 'Govinda Sehwag',
    location: 'Allahabad, India',
    procedure: 'Hair Transplantation (1-Year Follow-up)',
    quote:
      'One year after my hair transplantation, I am very happy with my long-term result and full, natural-looking hair growth.',
  },
  {
    name: 'Virendra Singh',
    location: 'Lucknow, India',
    procedure: 'FUE Hair Transplant · 3,000 Grafts',
    quote:
      'I underwent an FUE hair transplant involving 3,000 grafts at The Sparsh Klinic and saw great, steady progress through recovery and growth.',
  },
];

export interface FaqItem {
  category: string;
  question: string;
  answer: string;
}

export const FAQS: FaqItem[] = [
  {
    category: 'Candidacy',
    question: 'Who is a good candidate for a hair transplant?',
    answer:
      'Candidacy is evaluated based on donor hair density at the back and sides of the head (occipital and temporal areas), hormonal stability of baldness, presence of burn or injury scars where restoration is needed, and whether prior medications have failed to deliver desired coverage.',
  },
  {
    category: 'Candidacy',
    question: 'Do I need to be completely bald before undergoing follicular unit micro grafting?',
    answer:
      'No. Male and female patients who wish to undergo follicular unit micro grafting need not be completely bald. Micro grafts can be placed carefully in between existing hair without damaging adjacent hair roots. Planning an early session lets your remaining natural hair provide good camouflage for initial stages.',
  },
  {
    category: 'Techniques',
    question: 'What is the difference between FUE and FUT hair transplantation?',
    answer:
      'In FUE (Follicular Unit Extraction), individual hair follicles are harvested directly from the donor area under local anesthesia using tiny micro-punches (0.6mm to 1.25mm), requiring no stitches and leaving minimal punctate marks — ideal for shorter hairstyles and faster recovery. In FUT (Follicular Unit Transplantation / Strip Technique), a thin strip of scalp is harvested and dissected under a stereo-microscope into individual grafts, making it very efficient for covering larger bald areas in a single session.',
  },
  {
    category: 'Techniques',
    question: 'What are FoEx and Body Hair Transplant?',
    answer:
      'Stitch-less Follicular Extraction Technique (FoEx) and Body Hair Transplant can be planned for suitable candidates — especially when additional donor follicles are needed beyond the scalp donor region.',
  },
  {
    category: 'Growth & Recovery',
    question: 'When does new hair growth begin after a hair transplant?',
    answer:
      'Following a hair transplant procedure, new hair growth generally begins around 3 months post-procedure, maturing gradually over subsequent months into fuller, natural coverage.',
  },
  {
    category: 'Growth & Recovery',
    question: 'How long is the recovery after FUE?',
    answer:
      'Because FUE is minimally invasive and requires no stitches or sutures, most patients experience a swift recovery time of roughly 7 days.',
  },
  {
    category: 'Cost & EMI',
    question: 'How is the cost of a hair transplant determined?',
    answer:
      'Hair transplantation cost is not a fixed flat rate. It depends on three factors: the chosen technique (FUE vs. FUT), the number of grafts required to be implanted, and the specific area of transplantation. 0% EMI options are also available to make treatment more accessible.',
  },
  {
    category: 'Consultation',
    question: 'How do medicines compare to a hair transplant in Androgenetic Alopecia?',
    answer:
      'As explained in our clinic education video, medicines can only pause hair loss temporarily for as long as one continues taking them. No medicine — whether Allopathic, Homeopathy, or Ayurvedic — can generate new hair follicles in bald areas.',
  },
  {
    category: 'Consultation',
    question: 'How can I submit an online inquiry or book an appointment?',
    answer:
      'You can fill out our online consultation form specifying whether your concern is hair, skin, laser, or cosmetic. Our team typically responds within 24 hours, or you can call us directly on +91 99185 48555 (Hair) or +91 78971 55575 (Skin & Laser).',
  },
];

export interface BlogArticle {
  slug: string;
  title: string;
  category: string;
  readTime: string;
  excerpt: string;
  paragraphs: string[];
  keyTakeaways: string[];
}

export const BLOG_ARTICLES: BlogArticle[] = [
  {
    slug: 'future-of-hair-transplant-lucknow',
    title: 'The Future of Hair Transplant: New Technologies and Trends in Lucknow',
    category: 'Hair Restoration',
    readTime: '4 min read',
    excerpt:
      'How minimally invasive FUE, refined micro-punches, regenerative PRF support, and experienced surgical planning are transforming outcomes in Uttar Pradesh.',
    paragraphs: [
      'Hair restoration in North India has evolved dramatically over the past decade. Patients in Lucknow no longer need to travel abroad or to metro cities for modern Follicular Unit Extraction (FUE), Follicular Unit Transplantation (FUT), or supportive regenerative therapies.',
      'Modern clinics now combine high-precision micro-punches (ranging from 0.6mm to 1.25mm) and micro-blade recipient placement with supportive non-surgical options such as PRF (Plasmo Lifting) and Theradome LH80 Pro low-level laser therapy to protect surrounding native hair.',
      'Equally important is surgical planning: addressing gradual hair loss early in staged sessions allows remaining natural hair to camouflage the recovery phase while preserving donor reserves for long-term natural density.',
    ],
    keyTakeaways: [
      'Stitch-less FUE minimizes donor scarring and supports faster ~7-day recovery.',
      'Staged early sessions help maintain a natural appearance throughout life.',
      'Regenerative PRF and laser helmets complement surgical hair restoration.',
    ],
  },
  {
    slug: 'fue-vs-fut-choosing-right-technique',
    title: 'FUE vs. FUT: Choosing the Right Hair Restoration Technique',
    category: 'Procedure Guide',
    readTime: '5 min read',
    excerpt:
      'A practical comparison of stitch-less Follicular Unit Extraction and the stereo-microscope Strip technique to help prepare for your consultation.',
    paragraphs: [
      'Both FUE and FUT are proven, internationally practiced follicular unit techniques that yield natural results when performed by qualified surgeons and trained technicians.',
      'FUE extracts individual follicular units directly from the donor area under local anesthesia, avoiding a linear incision or sutures. It is frequently chosen by patients who prefer shorter hairstyles or want the swiftest possible donor recovery.',
      'FUT harvests a thin linear strip of donor tissue that is meticulously dissected under a stereo-microscope into individual grafts. Because it maximizes graft yield efficiently in a single sitting, FUT remains a valuable choice for patients with larger balding areas.',
    ],
    keyTakeaways: [
      'FUE is stitch-less and suits shorter hairstyles with punctate, easily concealed marks.',
      'FUT excels at harvesting high graft volumes for extensive coverage in one session.',
      'Final selection depends on donor density, hairstyle preference, and target area.',
    ],
  },
  {
    slug: 'limitations-of-medicines-androgenetic-alopecia',
    title: 'Why Medicines Alone Cannot Grow New Hair Follicles',
    category: 'Patient Education',
    readTime: '3 min read',
    excerpt:
      'Understanding the realistic role — and clear limitations — of Allopathic, Homeopathic, and Ayurvedic medicines in pattern hair loss.',
    paragraphs: [
      'Many patients spend years trying oils, tonics, and oral medications before consulting a dermatosurgeon. While appropriate medical therapy can play a helpful supportive role in slowing active shedding, it is important to understand what medicines can and cannot achieve.',
      'In Androgenetic Alopecia, medicines can only stop hair loss temporarily for as long as one continues taking them. Once discontinued, progressive shedding typically resumes.',
      'More importantly, no medicine — whether Allopathic, Homeopathy, or Ayurvedic — can create brand-new hair follicles where they have already been lost. Permanent restoration of bald areas requires redistributing healthy donor follicles via FUE or FUT transplantation.',
    ],
    keyTakeaways: [
      'Medications temporarily stabilize shedding only while continuously used.',
      'Lost follicles cannot be regrown by any medicine across systems.',
      'Consult a specialist early to combine medical preservation with surgical planning.',
    ],
  },
];

export const WELCOME_PARAGRAPHS = [
  'The Sparsh Klinic is a multispecialty, aesthetic cosmetic and hair transplant centre situated in the most developed and posh area, Gomti Nagar, of the capital city of Uttar Pradesh — Lucknow.',
  'Our surgeons are well qualified and experienced in plastic and cosmetic surgery with consistently good results. The cosmetic surgery experience of Dr. Ankit Kapoor is the driving force in his involvement in Hair Transplant surgery. The team of Dr. Ankit Kapoor and Dr. (Mrs.) Bhavna Kapoor is comprised of well-trained technicians who have gone through extensive training and have long experience in hair transplantation.',
  'We provide WORLD CLASS TREATMENT AT THE BEST POSSIBLE PRICE to all our patients coming to us from all corners of the world. Many patients visit us from the USA, Canada, UK, and Gulf Countries. We have earned a very high reputation for being a center known for quality of work along with hospitality and care during surgery and post surgery.',
];

export const PROCEDURES_PARAGRAPHS = [
  'Hair transplant at our centre is done by experienced surgeons. We practice Follicular Unit Micro grafting (FUT) and the FUE Technique, which is the latest technique followed all over the world with consistent results. Male and female patients who wish to undergo follicular unit micro grafting need not be completely bald. These micro grafts can be added in between the existing hair, without any damage to the adjacent hair roots.',
  'Stitch-less Follicular Extraction Technique (FoEx) and Body Hair Transplant can be planned for a suitable candidate. Planning an early hair transplant session, before your hair loss has reached an advanced stage, has its advantages. Gradual hair loss is gradually replaced in stages. Your remaining natural hair provides good camouflage for the initial sessions. Your sessions can be well spaced, even a few years apart. At any stage in your life you will never look as bad as you would have appeared without a hair transplant.',
];
