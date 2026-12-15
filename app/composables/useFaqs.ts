import type { Faq, FaqCategory, FaqText } from '@/types/faq'

const playStoreUrl =
  'https://play.google.com/store/apps/details?id=com.multitexter.multitexterapp'

const categories: FaqCategory[] = [
  {
    id: 'getting-started',
    label: 'Getting started',
    title: 'Account registration and getting started',
    faqs: [
      {
        question: 'What is Multitexter.com?',
        answer:
          'Multitexter is an online bulk SMS platform that allows individuals, businesses, schools, churches and organisations to send text messages to multiple recipients from one dashboard.',
      },
      {
        question: 'How do I register on Multitexter?',
        answer: [
          'Visit www.multitexter.com, click ',
          { text: 'Sign Up', to: '/signup' },
          ', complete the registration form and log in to your account.',
        ],
      },
      {
        question: 'Can I send bulk SMS without installing software?',
        answer:
          'Yes. You can access Multitexter through an internet-connected device using its web platform.',
      },
      {
        question: 'Can I send SMS from my mobile phone?',
        answer: [
          'Yes. Multitexter supports mobile access and provides an ',
          { text: 'Android application', to: playStoreUrl },
          ' for sending and managing SMS campaigns.',
        ],
      },
    ],
  },
  {
    id: 'pricing',
    label: 'Pricing and funding',
    title: 'SMS pricing and wallet funding',
    faqs: [
      {
        question: 'How much does it cost to send bulk SMS?',
        answer: [
          'SMS pricing depends on the number of units purchased and the applicable pricing plan. Customers can check the current rates on the ',
          { text: 'pricing page', to: '/pricing' },
          '.',
        ],
      },
      {
        question: 'What is an SMS unit?',
        answer:
          'An SMS unit is the credit used to send a message. The number of units deducted depends on the message length and applicable network pricing.',
      },
      {
        question: 'How do I fund my Multitexter account?',
        answer:
          'You can fund your account through supported online card payments or bank transfer. Available payment instructions are displayed in your account dashboard.',
      },
      {
        question: 'How long does it take for my account to be credited?',
        answer:
          'Online payments are designed for instant crediting. For bank transfers, follow the instructions displayed in your dashboard and contact support if your payment is not reflected.',
      },
      {
        question: 'Can I transfer SMS units to another Multitexter user?',
        answer: 'Yes. Multitexter supports unit transfers between accounts.',
      },
    ],
  },
  {
    id: 'sending',
    label: 'Sending and delivery',
    title: 'Sending SMS and delivery reports',
    faqs: [
      {
        question: 'How do I send bulk SMS on Multitexter?',
        answer:
          'Log in, navigate to the SMS compose page, enter your sender name, message and recipients, review your message and submit it for delivery.',
      },
      {
        question: 'Can I send SMS to thousands of people simultaneously?',
        answer:
          'Yes. Multitexter supports bulk messaging to multiple recipients, subject to your available SMS credits.',
      },
      {
        question: 'Can I schedule SMS messages for a later date?',
        answer:
          'Yes. You can schedule messages to be sent at a specified future time.',
      },
      {
        question: 'Can I check whether my SMS messages were delivered?',
        answer:
          'Yes. Multitexter provides delivery reports that help you monitor the delivery status of sent messages.',
      },
      {
        question: 'Why are my SMS messages not delivering?',
        answer: 'Possible reasons include:',
        list: [
          'Invalid or incorrectly formatted phone numbers.',
          'Unapproved or restricted sender names.',
          'DND restrictions.',
          'Network-related delivery issues.',
          'Message content triggering network filtering.',
        ],
      },
      {
        question: 'Can I send SMS to MTN, Airtel, Glo and T2 subscribers?',
        answer:
          'Yes. Multitexter supports delivery across these major Nigerian mobile networks.',
      },
    ],
  },
  {
    id: 'sender-id',
    label: 'Sender ID and content',
    title: 'Sender ID and message content',
    faqs: [
      {
        question: 'What is an SMS Sender ID?',
        answer:
          "A Sender ID is the name displayed on a recipient's phone to identify the organisation or individual sending an SMS.",
      },
      {
        question: 'Can I use my business name as my SMS Sender ID?',
        answer: [
          'Yes. You can ',
          {
            text: 'apply to register your business name',
            to: '/register-name',
          },
          ' as a branded Sender ID, subject to approval.',
        ],
      },
      {
        question: 'What is the maximum Sender ID length?',
        answer:
          "Multitexter's published guidelines allow up to 11 characters for alphanumeric sender names.",
      },
      {
        question: 'Why is my Sender ID not displaying correctly?',
        answer: [
          'This may happen when the Sender ID is not approved, contains ',
          { text: 'restricted words', to: '/caution-words' },
          ' or encounters network-level filtering.',
        ],
      },
      {
        question: 'Can I send messages containing links?',
        answer:
          'Yes, but certain links and message patterns may trigger network filtering. Multitexter recommends using shortened links and testing messages before sending large campaigns.',
      },
    ],
  },
  {
    id: 'contacts',
    label: 'Contacts',
    title: 'Contacts and SMS management',
    faqs: [
      {
        question: 'Can I upload phone numbers from Excel?',
        answer: 'Yes. You can upload contacts using supported CSV files.',
      },
      {
        question: 'Can I save contacts for future campaigns?',
        answer:
          'Yes. Multitexter provides phonebook and contact-list management features.',
      },
      {
        question: 'Can I send personalised SMS messages?',
        answer:
          'Multitexter supports API-based messaging and contact management. The exact personalisation options available through the dashboard should be confirmed with support.',
      },
      {
        question: 'Can I send long SMS messages?',
        answer:
          'Yes. Multitexter supports multi-page SMS messages. Its published platform information describes support for up to six pages in one message.',
      },
    ],
  },
  {
    id: 'api',
    label: 'API and support',
    title: 'API integration and technical support',
    faqs: [
      {
        question: 'Does Multitexter provide an SMS API?',
        answer:
          "Yes. Developers can integrate Multitexter's SMS service into websites, applications and other software systems.",
      },
      {
        question: 'Can I use Multitexter for automated SMS notifications?',
        answer:
          'Yes. API integration allows businesses to automate SMS communications from their applications.',
      },
      {
        question: 'Does Multitexter provide API documentation?',
        answer: [
          'Yes. Technical documentation is available on the ',
          { text: 'developer page', to: '/developers' },
          '.',
        ],
      },
      {
        question: 'What programming languages are supported?',
        answer:
          'The documentation describes HTTP API integration that can be used with different programming languages, including PHP, Java and .NET.',
      },
      {
        question: 'How can I contact Multitexter support?',
        answer:
          'You can contact the support team through the website or email:',
        list: [
          ['Website: ', { text: 'www.multitexter.com', to: '/contact' }],
          [
            'Email: ',
            {
              text: 'support@multitexter.com',
              to: 'mailto:support@multitexter.com',
            },
          ],
        ],
      },
    ],
  },
]

const toPlainText = (text: FaqText) =>
  typeof text === 'string'
    ? text
    : text.map((part) => (typeof part === 'string' ? part : part.text)).join('')

const answerText = (faq: Faq) =>
  [faq.answer, ...(faq.list ?? [])].map(toPlainText).join(' ')

export default function useFaqs() {
  return { categories, answerText }
}
