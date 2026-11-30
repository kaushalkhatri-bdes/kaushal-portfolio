export const profile = {
  name: 'Kaushal Khatri',
  role: 'UX/UI Designer',
  location: 'Udaipur, Rajasthan, India',
  email: 'kaushalkhatri191@gmail.com',
  phone: '+91 6375890481',
  phoneHref: 'tel:+916375890481',
  linkedin: 'https://www.linkedin.com/in/kaushal-khatri-443814324/',
  behance: 'https://www.behance.net/kaushalkhatri3',
  portrait: null,
  about: "I'm Kaushal Khatri, a UX/UI Designer passionate about creating meaningful, intuitive, and visually engaging digital experiences. I enjoy turning complex problems into simple, user-friendly solutions through research, creativity, and thoughtful design. Currently exploring the world of product design, I'm constantly learning, experimenting, and refining my skills to build digital products that make a difference.",
  degree: 'Bachelor of Design (B.Des)',
  university: 'Sir Padampat Singhania University',
  academicYear: '3rd Year',
  graduation: 2028,
};

export const projects = [
  { title: 'EatZo', theme: 'eatzo' },
  { title: 'Forge', theme: 'forge' },
  { title: 'Luma', theme: 'luma' },
  { title: 'Royal Blue Store', theme: 'royal' },
].map((project) => ({
  image: null,
  imageAlt: '',
  description: '',
  category: '',
  tools: [],
  caseStudy: '',
  ...project,
}));
