/**
 * Dedicated Portfolio Data Store for Memories Photo Studio
 * 4 Distinct Categories: Wedding, Baby Shower, Commercial, Pre-Wedding
 * Each category contains its own dedicated Videos and Photographs.
 */

export const categories = [
  {
    id: 'wedding',
    slug: 'wedding',
    name: 'Wedding',
    shortTitle: 'Wedding',
    title: 'Wedding Cinematography & Photography',
    tagline: 'Timeless vows, sacred rituals, and the poetic celebration of two souls uniting.',
    badge: 'CINEMATIC & EDITORIAL',
    coverImage: 'https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=1200&auto=format&fit=crop',
    videos: [
      {
        id: 'w-v1',
        title: 'Dharmik & Zeel — The Royal Vows',
        subtitle: 'Palace Heritage Wedding · Udaipur',
        tag: 'Featured 4K Film',
        duration: '03:45',
        thumbnail: 'https://images.unsplash.com/photo-1583939003579-730e3918a45a?q=80&w=1200&auto=format&fit=crop',
        videoUrl: '/cinematic-hero.mp4',
        featured: true
      },
      {
        id: 'w-v2',
        title: 'Aarav & Meera — Golden Hour Symphony',
        subtitle: 'Sunset Mandap & Coastal Reverie',
        tag: 'Cinematic Highlight',
        duration: '04:12',
        thumbnail: 'https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=1200&auto=format&fit=crop',
        videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4'
      },
      {
        id: 'w-v3',
        title: 'Rohan & Ananya — Sacred Flames',
        subtitle: 'Traditional Vedic Rituals & Pheras',
        tag: 'Heritage Film',
        duration: '02:50',
        thumbnail: 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?q=80&w=1200&auto=format&fit=crop',
        videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4'
      },
      {
        id: 'w-v4',
        title: 'Kabir & Rhea — Sangeet & Celebration',
        subtitle: 'Starlight Reception & Dance Gala',
        tag: 'Party Teaser',
        duration: '05:10',
        thumbnail: 'https://images.unsplash.com/photo-1520854221256-17451cc331bf?q=80&w=1200&auto=format&fit=crop',
        videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4'
      }
    ],
    images: [
      {
        id: 'w-i1',
        title: 'The Crimson Solitude',
        caption: 'Handcrafted bridal lehenga detail in morning window light',
        src: 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?q=80&w=1400&auto=format&fit=crop',
        aspect: 'portrait'
      },
      {
        id: 'w-i2',
        title: 'The Royal Procession',
        caption: 'Groom royal entrance with traditional turban and emerald jewels',
        src: 'https://images.unsplash.com/photo-1583939003579-730e3918a45a?q=80&w=1400&auto=format&fit=crop',
        aspect: 'portrait'
      },
      {
        id: 'w-i3',
        title: 'Under the Floral Canopy',
        caption: 'Sacred mandap adorned with jasmine and lotus blossoms',
        src: 'https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=1400&auto=format&fit=crop',
        aspect: 'landscape'
      },
      {
        id: 'w-i4',
        title: 'The Golden Embrace',
        caption: 'Post-ceremony couple portrait during sunset golden hour',
        src: 'https://images.unsplash.com/photo-1537633552985-df8429e8048b?q=80&w=1400&auto=format&fit=crop',
        aspect: 'landscape'
      },
      {
        id: 'w-i5',
        title: 'Heirloom & Henna',
        caption: 'Macro study of bridal mehndi and antique gold kadas',
        src: 'https://images.unsplash.com/photo-1544078751-58fee2d8a03b?q=80&w=1400&auto=format&fit=crop',
        aspect: 'square'
      },
      {
        id: 'w-i6',
        title: 'Seven Vows around the Flame',
        caption: 'The sacred saat phere around the holy agni',
        src: 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?q=80&w=1400&auto=format&fit=crop',
        aspect: 'landscape'
      },
      {
        id: 'w-i7',
        title: 'Flower Rain of Blessings',
        caption: 'Elders showering rose petals upon the newlyweds',
        src: 'https://images.unsplash.com/photo-1520854221256-17451cc331bf?q=80&w=1400&auto=format&fit=crop',
        aspect: 'landscape'
      },
      {
        id: 'w-i8',
        title: 'A Shared Whisper',
        caption: 'Intimate candid moment between the couple before reception dinner',
        src: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=1400&auto=format&fit=crop',
        aspect: 'portrait'
      }
    ]
  },
  {
    id: 'baby-shower',
    slug: 'baby-shower',
    name: 'Baby Shower',
    shortTitle: 'Baby Shower',
    title: 'Baby Shower & Maternity Moments',
    tagline: 'Gentle beginnings, glowing motherhood, and the warmth of a family welcoming new life.',
    badge: 'MATERNITY & BLESSINGS',
    coverImage: 'https://images.unsplash.com/photo-1555252333-9f8e92e65df9?q=80&w=1200&auto=format&fit=crop',
    videos: [
      {
        id: 'b-v1',
        title: 'Aditi’s Godh Bharai — A Ceremony of Love',
        subtitle: 'Traditional Blessings & Green Bangles',
        tag: 'Godh Bharai Film',
        duration: '02:40',
        thumbnail: 'https://images.unsplash.com/photo-1555252333-9f8e92e65df9?q=80&w=1200&auto=format&fit=crop',
        videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyBlazes.mp4',
        featured: true
      },
      {
        id: 'b-v2',
        title: 'A New Chapter Begins — Pastel Garden Shower',
        subtitle: 'Outdoor Brunch & Laughter with Loved Ones',
        tag: 'Celebration Film',
        duration: '03:15',
        thumbnail: 'https://images.unsplash.com/photo-1544126592-807ade215a0f?q=80&w=1200&auto=format&fit=crop',
        videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/WeAreGoingOnBullrun.mp4'
      },
      {
        id: 'b-v3',
        title: 'Motherhood In Bloom — Studio Portraiture',
        subtitle: 'Fine Art Maternity Video Portrait',
        tag: 'Studio Highlight',
        duration: '01:55',
        thumbnail: 'https://images.unsplash.com/photo-1516627145497-ae6968895b74?q=80&w=1200&auto=format&fit=crop',
        videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/WhatCarCanYouGetForAGrand.mp4'
      }
    ],
    images: [
      {
        id: 'b-i1',
        title: 'The Maternal Radiance',
        caption: 'Fine art maternity portrait bathed in soft studio backlight',
        src: 'https://images.unsplash.com/photo-1555252333-9f8e92e65df9?q=80&w=1400&auto=format&fit=crop',
        aspect: 'portrait'
      },
      {
        id: 'b-i2',
        title: 'Together in Anticipation',
        caption: 'Parents-to-be holding hands over the baby bump',
        src: 'https://images.unsplash.com/photo-1544126592-807ade215a0f?q=80&w=1400&auto=format&fit=crop',
        aspect: 'square'
      },
      {
        id: 'b-i3',
        title: 'Traditional Yellow Turmeric Ritual',
        caption: 'Elders applying sacred kumkum and haldi blessings',
        src: 'https://images.unsplash.com/photo-1516627145497-ae6968895b74?q=80&w=1400&auto=format&fit=crop',
        aspect: 'landscape'
      },
      {
        id: 'b-i4',
        title: 'Pastel Garden Dream',
        caption: 'Floral cradle and delicate bohemian party decor',
        src: 'https://images.unsplash.com/photo-1519689680058-324335c77eba?q=80&w=1400&auto=format&fit=crop',
        aspect: 'portrait'
      },
      {
        id: 'b-i5',
        title: 'Laughter Among Sisters',
        caption: 'Joyous family smiles during the godh bharai games',
        src: 'https://images.unsplash.com/photo-1492725764893-90b379c2b6e7?q=80&w=1400&auto=format&fit=crop',
        aspect: 'landscape'
      },
      {
        id: 'b-i6',
        title: 'Generations of Love',
        caption: 'Grandmother touching the bump with ancestral blessings',
        src: 'https://images.unsplash.com/photo-1576765608535-5f04d1e3f289?q=80&w=1400&auto=format&fit=crop',
        aspect: 'portrait'
      },
      {
        id: 'b-i7',
        title: 'First Footsteps',
        caption: 'Handmade wool baby booties and vintage keepsake box',
        src: 'https://images.unsplash.com/photo-1515488042361-ee00e0ddd4e4?q=80&w=1400&auto=format&fit=crop',
        aspect: 'square'
      },
      {
        id: 'b-i8',
        title: 'Sunlit Motherhood',
        caption: 'Natural golden light outdoor maternity portrait in botanical gardens',
        src: 'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?q=80&w=1400&auto=format&fit=crop',
        aspect: 'landscape'
      }
    ]
  },
  {
    id: 'commercial',
    slug: 'commercial',
    name: 'Commercial',
    shortTitle: 'Commercial',
    title: 'Commercial & Editorial Campaigns',
    tagline: 'Precision lighting, bold artistic vision, and high-impact visual storytelling for visionary brands.',
    badge: 'EDITORIAL & BRAND FILMS',
    coverImage: 'https://images.unsplash.com/photo-1509631179647-0177331693ae?q=80&w=1200&auto=format&fit=crop',
    videos: [
      {
        id: 'c-v1',
        title: 'LUMEN Haute Horlogerie — Brand Film',
        subtitle: 'Precision Timepiece Commercial Campaign',
        tag: 'Commercial Film',
        duration: '01:20',
        thumbnail: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?q=80&w=1200&auto=format&fit=crop',
        videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/TearsOfSteel.mp4',
        featured: true
      },
      {
        id: 'c-v2',
        title: 'VOGUE Haute Couture — Shadows & Silk',
        subtitle: 'Monochrome Fashion Editorial Campaign',
        tag: 'Fashion Reel',
        duration: '02:15',
        thumbnail: 'https://images.unsplash.com/photo-1509631179647-0177331693ae?q=80&w=1200&auto=format&fit=crop',
        videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4'
      },
      {
        id: 'c-v3',
        title: 'AURA Botanical Fragrance — Visual Identity',
        subtitle: 'Fragrance Campaign & Water Refraction',
        tag: 'Product Commercial',
        duration: '01:45',
        thumbnail: 'https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?q=80&w=1200&auto=format&fit=crop',
        videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4'
      }
    ],
    images: [
      {
        id: 'c-i1',
        title: 'Avant-Garde Silhouette',
        caption: 'High-fashion editorial lighting for international designer showcase',
        src: 'https://images.unsplash.com/photo-1509631179647-0177331693ae?q=80&w=1400&auto=format&fit=crop',
        aspect: 'portrait'
      },
      {
        id: 'c-i2',
        title: 'The Minimalist Chronograph',
        caption: 'High-precision studio tabletop lighting for luxury watch brand',
        src: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?q=80&w=1400&auto=format&fit=crop',
        aspect: 'square'
      },
      {
        id: 'c-i3',
        title: 'Crystalline Perfume Flask',
        caption: 'Refraction and fluid caustic lighting on bespoke fragrance bottle',
        src: 'https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?q=80&w=1400&auto=format&fit=crop',
        aspect: 'portrait'
      },
      {
        id: 'c-i4',
        title: 'Architectural Geometric Form',
        caption: 'Commercial architecture interior portfolio for urban developer',
        src: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=1400&auto=format&fit=crop',
        aspect: 'landscape'
      },
      {
        id: 'c-i5',
        title: 'Sculptural Footwear Studio',
        caption: 'Monochrome athletic luxury campaign showcasing dynamic leather contours',
        src: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=1400&auto=format&fit=crop',
        aspect: 'landscape'
      },
      {
        id: 'c-i6',
        title: 'Handcrafted Organic Ceramics',
        caption: 'Natural earth tone catalog imagery for artisanal home design house',
        src: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?q=80&w=1400&auto=format&fit=crop',
        aspect: 'square'
      },
      {
        id: 'c-i7',
        title: 'Monochrome Editorial Study',
        caption: 'Bold directional contrast highlighting textured couture fabric',
        src: 'https://images.unsplash.com/photo-1485230405346-71acb9518d9c?q=80&w=1400&auto=format&fit=crop',
        aspect: 'portrait'
      },
      {
        id: 'c-i8',
        title: 'Optical Eyewear Campaign',
        caption: 'Clean studio framing and razor-sharp reflection on titanium frames',
        src: 'https://images.unsplash.com/photo-1508296695146-257a814070b4?q=80&w=1400&auto=format&fit=crop',
        aspect: 'landscape'
      }
    ]
  },
  {
    id: 'pre-wedding',
    slug: 'pre-wedding',
    name: 'Pre-Wedding',
    shortTitle: 'Pre-Wedding',
    title: 'Pre-Wedding Cinematic Stories',
    tagline: 'Intimate chemistry, sun-drenched landscapes, and the cinematic prelude to your forever.',
    badge: 'LOVE STORIES & ESCAPES',
    coverImage: 'https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8?q=80&w=1200&auto=format&fit=crop',
    videos: [
      {
        id: 'p-v1',
        title: 'Lost in Udaipur — Sameer & Tanvi',
        subtitle: 'Palace Archways & Lake Pichola Dusk',
        tag: 'Story Film',
        duration: '03:20',
        thumbnail: 'https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8?q=80&w=1200&auto=format&fit=crop',
        videoUrl: '/cinematic-hero.mp4',
        featured: true
      },
      {
        id: 'p-v2',
        title: 'Dusk on the Golden Dunes — Vivaan & Diya',
        subtitle: 'Desert Silhouettes & Flying Chiffon',
        tag: 'Destination Teaser',
        duration: '02:45',
        thumbnail: 'https://images.unsplash.com/photo-1529636798458-92182e662485?q=80&w=1200&auto=format&fit=crop',
        videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/SubaruOutbackSeeTheWorld.mp4'
      },
      {
        id: 'p-v3',
        title: 'Coastal Romance — Sahil & Nikita',
        subtitle: 'Ocean Spray & Cliffside Embrace',
        tag: 'Cinematic Reel',
        duration: '04:05',
        thumbnail: 'https://images.unsplash.com/photo-1469371670807-013ccf25f16a?q=80&w=1200&auto=format&fit=crop',
        videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerMeltdowns.mp4'
      }
    ],
    images: [
      {
        id: 'p-i1',
        title: 'The Mountain Solitude',
        caption: 'Couple embracing on a mist-covered cliff at golden sunrise',
        src: 'https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8?q=80&w=1400&auto=format&fit=crop',
        aspect: 'portrait'
      },
      {
        id: 'p-i2',
        title: 'The Tides of Romance',
        caption: 'Ocean waves lapping at their feet during dramatic low tide sunset',
        src: 'https://images.unsplash.com/photo-1469371670807-013ccf25f16a?q=80&w=1400&auto=format&fit=crop',
        aspect: 'landscape'
      },
      {
        id: 'p-i3',
        title: 'Desert Wind & Velvet',
        caption: 'Flowing crimson train across the wind-sculpted sand dunes',
        src: 'https://images.unsplash.com/photo-1529636798458-92182e662485?q=80&w=1400&auto=format&fit=crop',
        aspect: 'portrait'
      },
      {
        id: 'p-i4',
        title: 'Heritage Palace Archway',
        caption: 'Intricate marble carvings framing the couple in romantic candlelight',
        src: 'https://images.unsplash.com/photo-1583939003579-730e3918a45a?q=80&w=1400&auto=format&fit=crop',
        aspect: 'square'
      },
      {
        id: 'p-i5',
        title: 'Golden Fields of Mustard',
        caption: 'Candid smiles running through sunlit countryside meadows',
        src: 'https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?q=80&w=1400&auto=format&fit=crop',
        aspect: 'landscape'
      },
      {
        id: 'p-i6',
        title: 'Old Town Cobblestones',
        caption: 'Vintage scooter and laughter in the narrow historic blue city streets',
        src: 'https://images.unsplash.com/photo-1517849845537-4d257902454a?q=80&w=1400&auto=format&fit=crop',
        aspect: 'portrait'
      },
      {
        id: 'p-i7',
        title: 'Campfire by the Lake',
        caption: 'A cozy twilight moment wrapped in cashmere wool blankets',
        src: 'https://images.unsplash.com/photo-1522673607200-164d1b6ce486?q=80&w=1400&auto=format&fit=crop',
        aspect: 'square'
      },
      {
        id: 'p-i8',
        title: 'Monsoon Magic',
        caption: 'Reflections on wet pavement under a shared black umbrella',
        src: 'https://images.unsplash.com/photo-1518199266791-5375a83190b7?q=80&w=1400&auto=format&fit=crop',
        aspect: 'landscape'
      }
    ]
  }
];

export function getCategoryBySlug(slug) {
  if (!slug) return null;
  const cleanSlug = slug.toLowerCase().trim();
  return categories.find(cat => cat.slug === cleanSlug) || null;
}
