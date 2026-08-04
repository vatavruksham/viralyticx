const pricing = [
  {
    id: 1,
    name: 'Starter',
    price: 15,
    period: '/mo',
    description: 'Ideal for solo creators managing a couple of channels.',
    features: [
      '2 connected platforms',
      '30 scheduled posts per month',
      'Best-time AI suggestions',
      'Basic growth insights',
      'Email support',
    ],
    highlighted: false,
  },
  {
    id: 2,
    name: 'Pro',
    price: 29,
    period: '/mo',
    description: 'For creators and small brands posting consistently everywhere.',
    features: [
      'All 5 platforms',
      'Unlimited scheduled posts',
      'Auto-publish across every channel',
      'Full growth insights & trends',
      'Cross-post content adaptation',
      'Priority support',
    ],
    highlighted: true,
  },
  {
    id: 3,
    name: 'Business',
    price: 69,
    period: '/mo',
    description: 'For agencies and teams managing growth across multiple brands.',
    features: [
      'Everything in Pro',
      'Up to 10 team seats',
      'Multiple brand workspaces',
      'Advanced analytics exports',
      'Approval workflows',
      'Dedicated success manager',
    ],
    highlighted: false,
  },
];

export const comparisonFeatures = [
  { feature: 'Connected platforms', starter: '2', pro: 'All 5', business: 'All 5' },
  { feature: 'Scheduled posts', starter: '30 / mo', pro: 'Unlimited', business: 'Unlimited' },
  { feature: 'Auto-publish', starter: '—', pro: 'Yes', business: 'Yes' },
  { feature: 'Best-time AI', starter: 'Basic', pro: 'Full', business: 'Full' },
  { feature: 'Growth insights', starter: 'Basic', pro: 'Full', business: 'Full + exports' },
  { feature: 'Brand workspaces', starter: '1', pro: '1', business: 'Multiple' },
  { feature: 'Team seats', starter: '1', pro: '3', business: 'Up to 10' },
  { feature: 'Support', starter: 'Email', pro: 'Priority', business: 'Dedicated' },
];

export const faqs = [
  {
    question: 'How many social platforms can I connect?',
    answer:
      'Starter includes 2 platforms of your choice. Pro and Business unlock all 5 supported platforms — Instagram, TikTok, X, LinkedIn, and Facebook.',
  },
  {
    question: 'Does Viralyticx actually publish posts automatically?',
    answer:
      'Yes. Once you connect an account and approve your queue, Pro and Business plans publish posts automatically at their scheduled time — no manual clicking required.',
  },
  {
    question: 'Do you offer a free trial?',
    answer:
      'We do not offer a free trial. Instead, use the live AI Demo on the homepage to generate a real weekly schedule preview before you subscribe.',
  },
  {
    question: 'What are growth insights?',
    answer:
      'Growth insights show which content angles, platforms, and time slots are driving the most reach and follower growth, so you know what to repeat.',
  },
  {
    question: 'Is there a satisfaction guarantee?',
    answer:
      'Absolutely. If you are not happy within 14 days of purchase, contact support for a full refund — no questions asked.',
  },
  {
    question: 'Can agencies manage multiple client brands?',
    answer:
      'Yes. Business includes multiple brand workspaces, team seats, and approval workflows built for agencies managing several clients at once.',
  },
];

export default pricing;
