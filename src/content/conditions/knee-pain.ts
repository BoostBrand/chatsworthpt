import type { PageContent } from '../../lib/types';

const page: PageContent = {
  id: 'P-027',
  path: '/conditions/knee-pain/',
  title: 'Knee Pain Physical Therapy in Chatsworth | Dr. Edward, DPT',
  description:
    'Knee pain on stairs, running or after a twist: Dr. Edward finds whether it is the kneecap, the meniscus or the hip and treats it one-on-one in Chatsworth.',
  hero: {
    h1: 'Knee pain physical therapy in Chatsworth',
    lede: 'Your knee hurts on the stairs, when you run or after a twist. Dr. Edward finds out why.',
    image: {
      src: '/img/knee-pain-anatomy-illustration-1600.webp',
      alt: 'Illustration of a standing person holding one knee, with a highlighted knee-joint anatomy overlay.',
      width: 1600,
      height: 893,
      srcSet: [
        { src: '/img/knee-pain-anatomy-illustration-640.webp', width: 640 },
        { src: '/img/knee-pain-anatomy-illustration-960.webp', width: 960 },
        { src: '/img/knee-pain-anatomy-illustration-1600.webp', width: 1600 },
      ],
      whole: true,
      stock: {
        title: 'Knee pain and anatomy illustration',
        description: 'Illustration of a standing person holding one knee, with a highlighted knee-joint anatomy overlay.',
        creditText: 'startang141 - stock.adobe.com',
        creator: 'startang141',
        acquireLicensePage: 'https://stock.adobe.com/images/a-person-experiencing-knee-pain-with-a-glowing-joint-overlay-in-a-medical-setting-highlighting-anatomical-discomfort/2091117325',
        license: 'https://www.adobe.com/go/stockterms',
        aiLabel: true,
      },
    },
    book: 'Book my evaluation',
    stars: true,
  },
  sections: [
    {
      kind: 'who',
      h2: 'Is this you?',
      items: [
        {
          lead: 'It hurts going down stairs or when you squat.',
          text: 'Dr. Edward tests the kneecap, and the hip and ankle too.',
        },
        {
          lead: 'Your knee swells after activity.',
          text: 'Tell Dr. Edward when it swells and what you were doing. He tests the knee and the joints above and below it.',
        },
        {
          lead: 'Your imaging shows a meniscus tear.',
          text: 'Dr. Edward tests the meniscus himself and tells you what he finds. If surgery is a question, your surgeon is part of that decision.',
        },
        {
          lead: "You have runner's knee or IT band pain.",
          text: 'Dr. Edward looks at how you land and how you run.',
        },
        {
          lead: 'You were told to live with arthritis.',
          text: 'Dr. Edward tests how the knee moves and how strong your quads and hips are, then builds your plan from that.',
        },
      ],
    },
    {
      kind: 'prose',
      h2: 'What Dr. Edward does about it',
      blocks: [
        {
          type: 'p',
          text: 'Dr. Edward tests before he treats. He checks the kneecap and the meniscus. He checks the hip and ankle too, because they load the knee.',
        },
        {
          type: 'p',
          text: 'The treatment follows what he finds, and it can include:',
        },
        {
          type: 'ul',
          items: [
            'Hands-on work in the clinic.',
            'Strengthening for the quads and hips.',
            'Work on how you land and how you run.',
            'Taping, where it helps.',
            'Red light therapy or electrical stimulation, where they help.',
          ],
        },
      ],
    },
    {
      kind: 'prose',
      h2: 'What to expect',
      blocks: [
        {
          type: 'p',
          text: 'The first visit is an evaluation, one-on-one with Dr. Edward. He examines how you move, works out what is causing the pain and explains it in plain terms.',
        },
        {
          type: 'p',
          text: 'After that you get hands-on treatment in the clinic and a short home program, adjusted each visit as you progress.',
        },
        {
          type: 'p',
          text: 'How long it takes depends on what he finds and how your knee responds, so he does not quote a number of visits up front. He sets the plan after the evaluation.',
        },
        {
          type: 'p',
          text: 'Evening and Saturday appointments are available, so you can come after work.',
        },
      ],
    },
    {
      kind: 'prose',
      h2: 'Related pages',
      blocks: [
        {
          type: 'leads',
          items: [
            {
              lead: '[Orthopedic rehabilitation](/orthopedic-rehabilitation/)',
              text: 'The service for shoulder, elbow, hip, knee and ankle injuries.',
            },
            {
              lead: '[ACL recovery](/conditions/acl-recovery/)',
              text: 'For an ACL injury or recovery after ACL surgery.',
            },
            {
              lead: '[Knee replacement recovery](/conditions/knee-replacement-recovery/)',
              text: 'For recovery after a knee replacement.',
            },
            {
              lead: '[Red light therapy for back and knee pain](/blog/red-light-therapy-back-knee-pain/)',
              text: 'What red light therapy does and does not do.',
            },
          ],
        },
      ],
    },
    { kind: 'insurance' },
    {
      kind: 'faq',
      h2: 'Questions about knee pain',
      items: [
        {
          q: 'Can a meniscus tear heal without surgery?',
          a: 'Many do with therapy. Whether yours can is a decision for the evaluation and your surgeon. Dr. Edward tests the meniscus himself and tells you what he finds.',
        },
        {
          q: 'Should I stop running?',
          a: 'Usually not completely. The plan sets what is safe this week and is adjusted each visit as you progress. Dr. Edward also looks at how you land and how you run.',
        },
        {
          q: 'Is it my hip, not my knee?',
          a: 'Often partly. The hip and the ankle both load the knee, so the evaluation checks them along with the kneecap and the meniscus. Dr. Edward explains what he finds in plain terms.',
        },
      ],
    },
  ],
  booking: {
    h2: 'Book your knee evaluation',
    lead: 'Tell Dr. Edward where the knee hurts and what sets it off. He will confirm your time by phone or email, usually the same day.',
    service: 'Orthopedic injury',
  },
  related: [
    { text: 'Orthopedic rehabilitation', href: '/orthopedic-rehabilitation/' },
    { text: 'All conditions', href: '/conditions/' },
    { text: 'Insurance and cost', href: '/insurance-and-cost/' },
  ],
  schema: {
    condition: {
      name: 'Knee pain',
      associatedAnatomy: 'Knee',
      possibleTreatment: 'Physical therapy',
      parentServicePath: '/orthopedic-rehabilitation/',
    },
  },
  notes: [
    "No Google review assigned: none yet. Kate's knee line belongs to the personal training page. Ask the next knee patient.",
    'How long it usually takes: no source gives a usual length of care, so the page says it depends and that Dr. Edward sets the plan after the evaluation. A plain usual range would need Dr. Edward.',
    'The blog post Red light therapy for back and knee pain (P-047) and the two sibling condition pages are planned pages; the links work once they are built.',
    'Hero (25 Oct 2026): Adobe Stock 2091117325, the picture Dr. Edward chose for this page in his website email of 24 Oct 2026, 8:36pm. Shown whole, never cropped, at 640, 960 and 1600 px. Standard license on Vlad\'s Adobe Stock account; credit startang141 - stock.adobe.com; the Adobe page labels it Generated with AI. A stock illustration, not Dr. Edward or a patient.',
  ],
};

export default page;
