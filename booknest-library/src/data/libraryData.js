export const LIBRARY_CONTACT = {
  address: '420 Scholar Avenue, Heritage Knowledge District, New Haven, CT 06511',
  phone: '+1 (555) 284-7910',
  email: 'hello@booknestlibrary.org',
  hoursWeekday: 'Mon – Fri: 8:00 AM – 9:30 PM',
  hoursWeekend: 'Sat – Sun: 9:30 AM – 7:00 PM',
};

export const CATEGORIES_DATA = [
  {
    id: 'fiction',
    name: 'Fiction',
    count: '9,400+ Volumes',
    description: 'Award-winning novels, contemporary storytelling, and timeless literary worlds.',
    image:
      'https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'science',
    name: 'Science',
    count: '6,200+ Volumes',
    description: 'Physics, astronomy, biology, and breakthroughs shaping our universe.',
    image:
      'https://images.unsplash.com/photo-1532094349884-543bc11b234d?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'technology',
    name: 'Technology',
    count: '5,150+ Volumes',
    description: 'Computer science, AI, software architecture, and modern engineering.',
    image:
      'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'history',
    name: 'History',
    count: '4,800+ Volumes',
    description: 'Civilizations, archival chronicles, and pivotal global turning points.',
    image:
      'https://images.unsplash.com/photo-1461360370896-922624d12aa1?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'literature',
    name: 'Literature',
    count: '7,100+ Volumes',
    description: 'Classical poetry, world drama, essays, and critical anthologies.',
    image:
      'https://images.unsplash.com/photo-1457369804613-52c61a468e7d?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'biography',
    name: 'Biography',
    count: '3,450+ Volumes',
    description: 'Inspiring memoirs and lives of pioneers, scientists, and leaders.',
    image:
      'https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'education',
    name: 'Education',
    count: '5,300+ Volumes',
    description: 'Academic textbooks, pedagogy guides, exam prep, and research journals.',
    image:
      'https://images.unsplash.com/photo-1497633762265-9d179a990aa6?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'childrens',
    name: "Children's Books",
    count: '4,100+ Volumes',
    description: 'Illustrated adventures, early readers, and imaginative young-reader tales.',
    image:
      'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=900&q=80',
  },
];

export const BOOKS_DATA = [
  {
    id: 1,
    title: 'The Midnight Cartographer',
    author: 'Eleanor Vance',
    category: 'Fiction',
    status: 'Available',
    rating: '4.9',
    year: 2023,
    pages: 384,
    shelf: 'Wing A • Shelf 14',
    isbn: '978-1-90482-311-4',
    description:
      'An atmospheric novel about a rare-map restorer who uncovers an uncharted archipelago hidden inside 19th-century maritime ledgers.',
    cover:
      'https://images.unsplash.com/photo-1544947950-fa07a98d237f?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 2,
    title: 'Cosmos & Quantum Horizons',
    author: 'Dr. Aris Thorne',
    category: 'Science',
    status: 'Available',
    rating: '4.8',
    year: 2024,
    pages: 442,
    shelf: 'Wing B • Shelf 03',
    isbn: '978-0-88124-905-2',
    description:
      'A lucid exploration bridging general relativity, deep-space interferometry, and the emerging frontiers of quantum cosmology.',
    cover:
      'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 3,
    title: 'Designing Resilient Systems',
    author: 'Marcus Lin & Priya Nair',
    category: 'Technology',
    status: 'Checked Out',
    rating: '4.9',
    year: 2025,
    pages: 518,
    shelf: 'Wing C • Shelf 09',
    isbn: '978-1-49208-741-0',
    description:
      'Practical architectural patterns for distributed computing, fault-tolerant APIs, and ethical artificial intelligence infrastructure.',
    cover:
      'https://images.unsplash.com/photo-1516116216624-53e697fedbea?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 4,
    title: 'Empires of Paper & Ink',
    author: 'Prof. Julian Sterling',
    category: 'History',
    status: 'Available',
    rating: '4.7',
    year: 2021,
    pages: 612,
    shelf: 'Wing D • Shelf 22',
    isbn: '978-0-30025-118-9',
    description:
      'From Alexandria to Baghdad and Renaissance Florence, discover how great libraries preserved human civilization across millennia.',
    cover:
      'https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 5,
    title: 'Sonnets of the Winter Harbor',
    author: 'Clara Beaumont',
    category: 'Literature',
    status: 'Available',
    rating: '4.8',
    year: 2022,
    pages: 256,
    shelf: 'Wing A • Shelf 06',
    isbn: '978-0-57136-402-7',
    description:
      'An acclaimed collection of lyrical essays and verse celebrating memory, quiet coastal towns, and the enduring solace of reading.',
    cover:
      'https://images.unsplash.com/photo-1474932430478-367dbb6832c1?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 6,
    title: 'Ada Lovelace: Visionary of Code',
    author: 'Dr. Helena Croft',
    category: 'Biography',
    status: 'Available',
    rating: '4.9',
    year: 2023,
    pages: 396,
    shelf: 'Wing B • Shelf 18',
    isbn: '978-0-19884-220-3',
    description:
      'A richly researched portrait of the 19th-century mathematician who imagined poetic computing centuries before silicon existed.',
    cover:
      'https://images.unsplash.com/photo-1495640388908-05fa85288e61?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 7,
    title: 'Foundations of Academic Inquiry',
    author: 'Dr. Samuel Okafor',
    category: 'Education',
    status: 'Reference Only',
    rating: '4.6',
    year: 2024,
    pages: 480,
    shelf: 'Reading Hall • Ref 02',
    isbn: '978-1-10849-510-8',
    description:
      'A comprehensive handbook on critical reasoning, scholarly research methodology, citation ethics, and interdisciplinary synthesis.',
    cover:
      'https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 8,
    title: 'The Lantern Owl & the Whispering Oak',
    author: 'Maya Alverez',
    category: "Children's Books",
    status: 'Available',
    rating: '5.0',
    year: 2024,
    pages: 128,
    shelf: 'Junior Nest • Shelf 04',
    isbn: '978-0-59361-889-1',
    description:
      'An enchanting illustrated fable following two young forest friends on a midnight quest to return lost stories to their village.',
    cover:
      'https://images.unsplash.com/photo-1519682337058-a94d519337bc?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 9,
    title: 'The Silent Observatory',
    author: 'Henrik Solberg',
    category: 'Fiction',
    status: 'Available',
    rating: '4.7',
    year: 2022,
    pages: 352,
    shelf: 'Wing A • Shelf 19',
    isbn: '978-0-38554-771-2',
    description:
      'Set high in the Nordic fjords, a retired astronomer discovers a sequence of letters linking three generations of dreamers.',
    cover:
      'https://images.unsplash.com/photo-1516979187457-637abb4f9353?auto=format&fit=crop&w=800&q=80',
  },
];

export const MEMBERSHIP_PLANS = [
  {
    id: 'student',
    name: 'Student Membership',
    price: '$12',
    period: '/ month',
    description:
      'Tailored for school, college, and university learners seeking quiet study spaces and academic databases.',
    featured: false,
    benefits: [
      'Borrow up to 6 physical books simultaneously',
      'Full access to digital journals & e-books',
      'Priority booking for quiet study carrels',
      'Free exam-prep workshops & citation clinics',
      'Extended 21-day lending period',
    ],
  },
  {
    id: 'standard',
    name: 'Standard Membership',
    price: '$24',
    period: '/ month',
    description:
      'Ideal for avid everyday readers, families, and lifelong learners exploring our full curated collection.',
    featured: true,
    badge: 'Most Popular',
    benefits: [
      'Borrow up to 12 books & audiobooks at once',
      'Unlimited e-Library & mobile reader access',
      '2 monthly guest passes for reading rooms',
      'Invitations to author talks & book clubs',
      'Free inter-library book reservations',
    ],
  },
  {
    id: 'premium',
    name: 'Premium Membership',
    price: '$45',
    period: '/ month',
    description:
      'Our flagship scholar & patron tier with private archive privileges, research concierge, and home delivery.',
    featured: false,
    benefits: [
      'Borrow up to 25 volumes with 45-day loans',
      'Access to Rare & Archival Heritage Vault',
      'Dedicated private study suite reservations',
      'Complimentary monthly book courier delivery',
      '1-on-1 librarian research support sessions',
    ],
  },
];

export const GALLERY_ITEMS = [
  {
    id: 1,
    title: 'The Grand Heritage Reading Hall',
    category: 'Library Interior',
    wide: true,
    image:
      'https://images.unsplash.com/photo-1521587760476-6c12a4b040da?auto=format&fit=crop&w=1200&q=80',
  },
  {
    id: 2,
    title: 'Mahogany Scholar Stacks',
    category: 'Bookshelves',
    wide: false,
    image:
      'https://images.unsplash.com/photo-1568667256549-094345857637?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 3,
    title: 'Focused Academic Study Sessions',
    category: 'Students Reading',
    wide: false,
    image:
      'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 4,
    title: 'Quiet Lamp-Lit Study Alcoves',
    category: 'Study Areas',
    wide: false,
    image:
      'https://images.unsplash.com/photo-1481627834876-b7833e8f5570?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 5,
    title: 'Weekend Book Club & Storytelling',
    category: 'Reading Activities',
    wide: false,
    image:
      'https://images.unsplash.com/photo-1529158062015-cad636e205a0?auto=format&fit=crop&w=900&q=80',
  },
];
