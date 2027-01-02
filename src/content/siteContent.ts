import { siteConfig } from '../config/siteConfig';

export type ServiceCategoryId =
  | 'at-home'
  | 'out-and-about'
  | 'skills-and-independence'
  | 'work';

export interface ServiceItem {
  id: string;
  name: string;
  description: string;
  availabilityNote?: string;
}

export interface ServiceCategory {
  id: ServiceCategoryId;
  title: string;
  summary: string;
  items: ServiceItem[];
}

export function getServiceCategories(): ServiceCategory[] {
  const atHomeItems: ServiceItem[] = [
    {
      id: 'personal-care',
      name: 'Personal care and daily activities',
      description:
        'Respectful help with daily routines such as showering, dressing, meals and getting ready for your day.',
    },
    {
      id: 'household-tasks',
      name: 'Household tasks',
      description:
        'Practical support with cleaning, laundry, dishes and keeping your home comfortable and safe.',
    },
    {
      id: 'complex-personal-care',
      name: 'Complex and high-intensity personal care',
      description:
        'Careful, attentive personal support for people who have higher or more complex daily care needs.',
      availabilityNote: 'Ask us about availability',
    },
    {
      id: 'community-nursing-care',
      name: 'Community nursing care',
      description:
        'Health and nursing care provided at home to support your wellbeing and everyday comfort.',
      availabilityNote: 'Ask us about availability',
    },
  ];

  if (siteConfig.showSIL) {
    atHomeItems.push({
      id: 'sil',
      name: 'Supported independent living (SIL)',
      description:
        'Day-to-day support in your home to help you live as independently as possible.',
    });
  }

  return [
    {
      id: 'at-home',
      title: 'At home',
      summary:
        'Personal care, household tasks and everyday help so you feel comfortable and supported at home.',
      items: atHomeItems,
    },
    {
      id: 'out-and-about',
      title: 'Out and about',
      summary:
        'Support to get to appointments, join local activities, meet people and stay connected in your community.',
      items: [
        {
          id: 'community-participation',
          name: 'Community participation',
          description:
            'Support to enjoy hobbies, visit local places, attend events and stay connected with the people and places you like.',
        },
        {
          id: 'travel-and-transport',
          name: 'Travel and transport',
          description:
            'Safe, reliable help getting to appointments, social outings, work or other places you need to go.',
        },
        {
          id: 'group-activities',
          name: 'Group and centre-based activities',
          description:
            'Friendly group activities where you can spend time with others, share interests and try new things.',
        },
        {
          id: 'innovative-community',
          name: 'Innovative community activities',
          description:
            'Creative and flexible ways to get involved in your local community based on what matters to you.',
        },
      ],
    },
    {
      id: 'skills-and-independence',
      title: 'Skills and independence',
      summary:
        'Practical coaching to build everyday skills and steady support through big changes in life.',
      items: [
        {
          id: 'life-skills',
          name: 'Life skills development',
          description:
            'Hands-on support to build everyday skills like cooking, shopping, budgeting, using public transport and planning your week.',
        },
        {
          id: 'life-transitions',
          name: 'Support through life changes and transitions',
          description:
            'Steady guidance when things change, such as finishing school, moving home or starting a new stage of life.',
        },
      ],
    },
    {
      id: 'work',
      title: 'Work',
      summary:
        'Support to look for work, settle into a role and stay confident in your job.',
      items: [
        {
          id: 'find-and-keep-job',
          name: 'Help to find and keep a job',
          description:
            'Support to explore work options, prepare for job applications and build confidence in the workplace.',
        },
        {
          id: 'specialised-employment',
          name: 'Specialised support in employment',
          description:
            'Tailored support on the job to help you manage tasks, learn workplace routines and feel supported at work.',
        },
      ],
    },
  ];
}

export const whoWeSupportList: string[] = [
  'Autism',
  'Intellectual disability',
  'Physical and sensory disability',
  'Mental health',
  'Acquired brain injury',
  'Dementia',
  'Spinal injury',
  'People who use a ventilator',
];

export const gettingStartedSteps = [
  {
    number: '1',
    title: 'Get in touch.',
    description: `Call ${siteConfig.phoneDisplay} or use our contact page. You can reach out yourself, or ask a family member, carer or support coordinator to contact us.`,
  },
  {
    number: '2',
    title: 'Tell us what matters to you.',
    description:
      'We listen to your goals, routines and preferences so we understand what good support looks like in your everyday life.',
  },
  {
    number: '3',
    title: 'Agree on the support that suits you.',
    description:
      'Together, we work out a clear plan for the times and types of support you want, at your pace.',
  },
];

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  note?: string;
}

export function getServicesFaq(): FaqItem[] {
  const registrationAnswer =
    siteConfig.registrationStatus === 'pending'
      ? `Not yet. ${siteConfig.registrationPendingText} Call us to talk about your plan and whether we can support you.`
      : 'Call us to talk about your plan and how we can support you.';

  return [
    {
      id: 'supports',
      question: 'What support do you offer?',
      answer:
        'We help with personal care, household tasks, transport, community and group activities, everyday skills, life changes, and finding and keeping a job.',
    },
    {
      id: 'who',
      question: 'Who do you support?',
      answer:
        'We support people with many types of disability, including autism, intellectual, physical and sensory disability, acquired brain injury and spinal injury. We also support people with mental health conditions or dementia. If you are not sure, call us and ask.',
    },
    {
      id: 'getting-started',
      question: 'How do I get started?',
      answer: `Call us on ${siteConfig.phoneDisplay}. We listen to what matters to you, then agree together on the times and types of support you want.`,
    },
    {
      id: 'areas',
      question: 'Which areas do you cover?',
      answer: `We support people across ${siteConfig.serviceArea}. Our office is at ${siteConfig.officeAddress}.`,
    },
    {
      id: 'after-hours',
      question: 'When are you open?',
      answer:
        'We are open 24 hours a day, 7 days a week, including overnight. Talk to us about the times you need support.',
      note: siteConfig.emergencyNotice,
    },
    {
      id: 'ndis-registration',
      question: 'Are you a registered NDIS provider?',
      answer: registrationAnswer,
    },
    {
      id: 'nursing',
      question: 'Do you provide community nursing or high-intensity care?',
      answer:
        'Please call us to ask about availability. We will talk through what you need before we agree to any support.',
    },
    {
      id: 'third-party-contact',
      question: 'Can a family member or support coordinator contact you for me?',
      answer:
        'Yes, with your permission. A family member, carer or support coordinator is welcome to call us on your behalf.',
    },
    {
      id: 'feedback',
      question: 'How do I give feedback or make a complaint?',
      answer: `Call us on ${siteConfig.phoneDisplay}, or see our Feedback and complaints page. You can also contact the ${siteConfig.ndisCommission.name} on ${siteConfig.ndisCommission.phoneDisplay}.`,
    },
  ];
}

export const navLinks = [
  { label: 'Home', path: '/' },
  { label: 'About', path: '/about' },
  { label: 'Services', path: '/services' },
  { label: 'Contact', path: '/contact' },
] as const;
