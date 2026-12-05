export const hero = {
  greeting: "Hi, I'm James.",
  title: 'I build',
  connector: 'digital experiences where',
  highlight: 'design meets engineering.',
  text: 'Breathing life into design through thoughtful development & an obsession with the finer details.',
  primary: { label: 'See selected work', href: '/#work' },
  secondary: { label: 'About me', href: '/about/' },
  facts: [
    { value: 'Frontend', label: 'development' },
    { value: 'WordPress', label: 'engineering' },
    { value: 'Creative', label: 'digital experiences' },
  ],
};

export const work = {
  eyebrow: 'Selected work',
  title: 'Built with intention',
  text: '',
  /** How many featured case studies the homepage shows. */
  limit: 4,
};

export const services = {
  eyebrow: 'What I do',
  title: 'From pixels to production',
  items: [
    {
      icon: 'code-2',
      title: 'Frontend development',
      text: 'Thoughtful, responsive interfaces built with modern technologies, clean code and an eye for detail.',
    },
    {
      icon: 'layers',
      title: 'WordPress & Multisites',
      text: 'Custom themes, advanced content architectures and scalable multisite networks with reusable components, centralized management and intuitive editing experiences.',
    },
    {
      icon: 'sparkles',
      title: 'Creative experiences',
      text: 'Expressive motion, fluid transitions and purposeful interactions that transform static designs into immersive digital experiences.',
    },
    {
      icon: 'server',
      title: 'Web infrastructure',
      text: 'Performance, hosting, integrations and technical solutions that keep the experience running behind the scenes.',
    },
  ],
};

export const testimonials = {
  eyebrow: 'Kind words',
  title: 'Beyond the deliverables',
  items: [
    {
      quote:
        "James is super important both in the work he does and the kindness he brings, and I'm so thankful we have him!",
      name: 'Hannah Vold',
      role: 'Owner & Director of Finance, RE3 Creative',
    },
    // Draft testimonial — pending Robert's approval before publication.
    {
      quote:
        "He takes ownership of complex projects, isn't afraid to dig into unfamiliar territory, and consistently finds ways to make things work better.",
      name: 'Robert Swedeen',
      role: 'Founder & Owner, Einstein SEO',
    },
    // Draft testimonial — pending Joshua's approval before publication.
    {
      quote:
        'James has design chops. He understands the nuances of a design and knows how to translate them into a polished digital experience.',
      name: 'Joshua Kennedy',
      role: 'Founder & Managing Partner, North61',
    },
  ],
};

export const closing = {
  eyebrow: "Let's work together",
  title: 'Got something worth building?',
  highlight: "Let's talk.",
  text: "I'm open to full-time developer opportunities and select freelance projects. Tell me what you are working on.",
};
