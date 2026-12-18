
export type PageInfo = {
  title: string;
  eyebrow: string;
  intro: string;
  image: string;
  body: string;
  features?: string[];
};

export const mattresses = [
  { slug: 'orthopedic', title: 'Orthopedic', description: 'Thoughtful support for more restorative nights.' },
  { slug: 'latex', title: 'Latex', description: 'Responsive comfort with a naturally buoyant feel.' },
  { slug: 'spring', title: 'Spring', description: 'A classic, gently responsive sleep surface.' },
  { slug: 'memory-foam', title: 'Memory Foam', description: 'A cushioning embrace that adapts to you.' },
  { slug: 'hr-foam', title: 'HR Foam', description: 'Resilient comfort made for everyday rest.' },
  { slug: 'coir', title: 'Coir', description: 'A firmer foundation with a familiar feel.' },
  { slug: 'bonded-foam', title: 'Bonded Foam', description: 'A supportive foundation for peaceful sleep.' },
];

export const sofas = [
  { slug: 'l-shape', title: 'L-Shape Sofas', description: 'Generous comfort for the moments you share.' },
  { slug: 'luxury', title: 'Luxury Sofas', description: 'Considered details for beautiful everyday living.' },
  { slug: 'customized', title: 'Customized Sofas', description: 'Made to complement the way you live.' },
];

export const pages: Record<string, PageInfo> = {
  'about': {
    title: 'A little more like home.',
    eyebrow: 'OUR STORY',
    intro: 'Comfort is more than sleep. It is the feeling of home.',
    image: '/images/lifestyle.png',
    body: 'At Mothers Nest, we believe the most meaningful spaces are the ones that make you feel at ease. From finding the right mattress to creating a sofa for your home, we are here to help you make room for comfort.',
    features: ['Thoughtful choices', 'A personal experience', 'Made for everyday living']
  },

  'gallery': {
    title: 'A world of comfort.',
    eyebrow: 'THE GALLERY',
    intro: 'A little inspiration for spaces made to be lived in.',
    image: '/images/sofa-room.png',
    body: 'Explore our collection of inspiring bedrooms, inviting living spaces, thoughtfully selected furniture and comfortable interiors. Discover ideas that bring warmth and character to your home.'
  },

  'videos': {
    title: 'See comfort differently.',
    eyebrow: 'VIDEOS & STORIES',
    intro: 'Discover the details, designs and everyday moments that make Mothers Nest special.',
    image: '/images/lifestyle.png',
    body: 'Step inside the world of Mothers Nest through our videos and Instagram stories. Explore our mattress and sofa collections, discover product highlights, get a closer look at our designs and follow the latest updates from our showroom. Every post gives you another reason to make comfort part of your everyday life.',
    features: [
      'Explore our mattress and sofa collections',
      'Discover product highlights and details',
      'Get inspiration for your living spaces',
      'Stay connected with our latest updates'
    ]
  },

  'contact': {
    title: 'Let’s make room for comfort.',
    eyebrow: 'GET IN TOUCH',
    intro: 'A good conversation is the beginning of a more comfortable home.',
    image: '/images/sofa-room.png',
    body: 'Visit our Karimnagar showroom or get in touch with our team. We would be delighted to help you find the right fit.'
  },

  'mattresses': {
    title: 'Your kind of comfort.',
    eyebrow: 'THE MATTRESS COLLECTION',
    intro: 'Better days begin with better nights.',
    image: '/images/bedroom-hero.png',
    body: 'Every sleeper is different. Explore a considered range of mattress types and find the feel that is right for you.'
  },

  'sofas-furniture': {
    title: 'Made for living beautifully.',
    eyebrow: 'SOFAS & FURNITURE',
    intro: 'Spaces that bring people together.',
    image: '/images/sofa-room.png',
    body: 'From relaxed evenings to celebrations with loved ones, find a sofa that feels at home in your home.'
  },

  'furniture': {
    title: 'The details that feel like home.',
    eyebrow: 'FURNITURE',
    intro: 'Considered pieces for the spaces you love.',
    image: '/images/furniture.png',
    body: 'Explore furniture ideas that bring comfort and character to everyday life. Ask our team about the current selection.'
  },

  'custom-manufacturing': {
    title: 'Made around your space.',
    eyebrow: 'CUSTOM MANUFACTURING',
    intro: 'Crafted around your vision.',
    image: '/images/craftsmanship.png',
    body: 'Your home is unique. Talk to us about your space, preferred dimensions, fabric and style to explore a custom sofa made for you.',
    features: ['Share your ideas', 'Discuss dimensions and materials', 'Create a sofa for your space']
  },

  'book-now': {
    title: 'Let’s find your comfort.',
    eyebrow: 'BOOK A VISIT',
    intro: 'Make time for a more comfortable home.',
    image: '/images/lifestyle.png',
    body: 'Connect with our team on WhatsApp or call us to plan your showroom visit. Please confirm your preferred date and availability directly with us.'
  },

  'payment-options': {
    title: 'Made more convenient.',
    eyebrow: 'PAYMENT OPTIONS',
    intro: 'A simpler way to bring comfort home.',
    image: '/images/mattress-detail.png',
    body: 'Ask our team about available payment options, including bank transfer and EMI. Eligibility and terms are subject to confirmation.'
  },

  'delivery': {
    title: 'Comfort, closer to home.',
    eyebrow: 'DELIVERY',
    intro: 'From our showroom to your space.',
    image: '/images/lifestyle.png',
    body: 'Local delivery may be available approximately 30 km around Karimnagar. Please contact us to confirm your location, charges and timing.'
  },

  'mattress-buying-guide': {
    title: 'Find your perfect feel.',
    eyebrow: 'THE BUYING GUIDE',
    intro: 'A little guidance for a lot more comfort.',
    image: '/images/mattress-detail.png',
    body: 'Start with how you sleep and the feel you prefer. Consider the size of your bed, your preferred firmness and the material that feels most comfortable to you. Visit us to try the options in person.',
    features: ['Consider your sleeping position', 'Choose your preferred feel', 'Measure your bed', 'Try before you decide']
  },

  'faq': {
    title: 'A little clarity, a lot of comfort.',
    eyebrow: 'FREQUENTLY ASKED QUESTIONS',
    intro: 'The details that help you feel at home.',
    image: '/images/bedroom-hero.png',
    body: 'Have a question not answered here? Our team is just a call or message away.'
  },

  'terms-and-conditions': {
    title: 'Terms & conditions.',
    eyebrow: 'THE DETAILS',
    intro: 'Please contact us for current purchase terms.',
    image: '/images/lifestyle.png',
    body: 'Product details, availability, pricing, delivery and payment terms are confirmed at the time of enquiry or purchase. Please contact our team for the terms applicable to your order.'
  },

  'privacy-policy': {
    title: 'Your privacy matters.',
    eyebrow: 'THE DETAILS',
    intro: 'A thoughtful approach to your information.',
    image: '/images/lifestyle.png',
    body: 'When you contact us by phone, email or WhatsApp, the information you choose to share is used to respond to your enquiry. Please contact our team with any questions about your information.'
  },

  'cancellation-return-policy': {
    title: 'Cancellation & returns.',
    eyebrow: 'THE DETAILS',
    intro: 'Please confirm order-specific terms with our team.',
    image: '/images/lifestyle.png',
    body: 'Cancellation, return and exchange eligibility may depend on the product and whether it is customized. Please ask for the applicable terms before placing an order.'
  },

  'social-media': {
    title: 'A little inspiration, every day.',
    eyebrow: 'FOLLOW OUR JOURNEY',
    intro: 'Explore the world of Mothers Nest, one post at a time.',
    image: '/images/sofa-room.png',
    body: 'Stay connected with Mothers Nest Mattresses on Instagram. Discover our latest collections, explore product details, find inspiration for your home and get a glimpse of the comfort, craftsmanship and everyday moments behind our brand.',
    features: [
      'Discover our latest products and collections',
      'Explore mattress and sofa inspiration',
      'Watch our latest videos and reels',
      'Follow the Mothers Nest story'
    ]
  }
};

for (const item of mattresses) {
  pages[`mattresses/${item.slug}`] = {
    title: `${item.title} mattresses.`,
    eyebrow: 'THE MATTRESS COLLECTION',
    intro: item.description,
    image: '/images/mattress-detail.png',
    body: `Explore ${item.title.toLowerCase()} mattresses at Mothers Nest. Our team can help you understand the available sizes, specifications and options so you can find the right fit for your home.`,
    features: [
      'Explore available sizes',
      'Ask about material and specifications',
      'Visit us to experience the comfort'
    ]
  };
}

for (const item of sofas) {
  pages[`sofas-furniture/${item.slug}`] = {
    title: `${item.title}.`,
    eyebrow: 'THE SOFA COLLECTION',
    intro: item.description,
    image: '/images/sofa-room.png',
    body: `Explore ${item.title.toLowerCase()} at Mothers Nest. Talk to our team about available designs, upholstery, dimensions and customization for your space.`,
    features: [
      'Discuss dimensions',
      'Explore upholstery options',
      'Enquire about customization'
    ]
  };
}
