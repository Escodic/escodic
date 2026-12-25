export const PRODUCTS = [
  {
    slug: 'aliflaameem',
    name: 'Aliflaameem',
    status: 'live',
    website: 'https://www.aliflaameem.org/',
    summary:
      'An Islamic knowledge platform with Quran, Hadees, Seerat, Fiqh and Islamic history lectures, plus prayer times, a Hijri calendar and a digital tasbeeh.',
    tags: ['Prayer times', 'Hijri calendar', 'Tasbeeh', 'Lectures'],
    hero: { src: '/screenshots/aliflaameem.webp', alt: 'Aliflaameem home page' },
    metaTitle: 'Aliflaameem Case Study: Islamic Knowledge Platform | Escodic',
    metaDescription:
      'How Escodic designed and built Aliflaameem, an Islamic knowledge platform with lectures, prayer times, a Hijri calendar and a tasbeeh, plus a mobile app.',
    goal:
      'Islamic learning material and everyday tools like prayer times and a Hijri calendar are usually spread across many different websites and apps. The goal for Aliflaameem was to bring them together in one calm, beautiful place that is easy to use for people of every age and level.',
    built: [
      ['A knowledge library in ten categories', 'Quran Kareem, Quran learning, Hadees Shareef, Seerat and Darood Pak, Fiqh and Tassawuf, Islamic history and more, each with its own lectures.'],
      ['Verse and Hadith of the day', 'A new verse and hadith on the home page every day, with its source.'],
      ['Prayer times', 'Daily prayer times for the visitor’s location.'],
      ['Hijri calendar', 'The Islamic calendar alongside the Gregorian dates.'],
      ['Digital tasbeeh', 'A simple counter for dhikr that works on any device.'],
      ['A distinctive design', 'Deep greens and gold, Arabic calligraphy and ornamental details that suit the subject.'],
    ],
    result:
      'The Aliflaameem website is live at aliflaameem.org. The Aliflaameem mobile app is coming soon to Google Play.',
    app: {
      title: 'Aliflaameem mobile app',
      text: 'Prayer times with reminders, Qibla direction, a Hijri calendar and a digital tasbeeh, in English, Urdu and Arabic. Coming soon to Google Play.',
      dir: '/screenshots/',
      screens: [
        ['app-language.webp', 'Choose language'],
        ['app-home.webp', 'Home'],
        ['app-prayer.webp', 'Prayer times'],
        ['app-qibla.webp', 'Qibla direction'],
        ['app-calendar.webp', 'Hijri calendar'],
      ],
    },
  },
  {
    slug: 'svenskavagen',
    name: 'SvenskaVagen',
    status: 'soon',
    summary:
      'A Swedish learning app that makes Swedish fun, one small step at a time. Lessons of about 5–10 minutes, a clear learning path, pronunciation guides for every new word and phrases you will actually use in Sweden. No account needed, and it works offline. Coming soon to Google Play.',
    tags: ['Bite-sized lessons', 'Pronunciation', 'Real-life phrases', 'Works offline'],
    metaTitle: 'SvenskaVagen: Learn Swedish in Small Steps (Coming Soon) | Escodic',
    metaDescription:
      'SvenskaVagen is a Swedish learning app by Escodic: 5–10 minute lessons, pronunciation guides and real-life phrases for life in Sweden. Coming soon to Google Play.',
    features: [
      ['Lessons of about 5–10 minutes', 'Small steps that fit into a coffee break.'],
      ['A clear learning path', 'Stages that take you from absolute zero to everyday conversations.'],
      ['Pronunciation for every word', 'Phonetic guides and simple sound-alike hints for each new word.'],
      ['Real life in Sweden', 'Phrases for cafés, shops, neighbours and work, and when to use them.'],
      ['Review and progress', 'Words come back for review, with streaks, XP and a daily goal.'],
      ['Private and offline', 'No account needed. Your progress stays on your phone.'],
    ],
    dir: '/screenshots/svenskavagen/',
    screens: [
      ['welcome.webp', 'Welcome'],
      ['home.webp', 'Home'],
      ['learn.webp', 'Learning path'],
      ['lesson.webp', 'Lesson'],
      ['word.webp', 'New word'],
      ['cafe.webp', 'At the café'],
    ],
  },
  {
    slug: 'swedenlifeos',
    name: 'SwedenLifeOS',
    status: 'soon',
    summary:
      'Your guide to settling in Sweden. A personal checklist for your situation, plain-English help with Swedish letters, answers about everyday life from official sources, deadline reminders and nearby help, in English and Swedish. Coming soon to Google Play.',
    tags: ['Settling-in checklist', 'Ask Sweden', 'Document help', 'Deadlines'],
    metaTitle: 'SwedenLifeOS: Your Guide to Settling in Sweden (Coming Soon) | Escodic',
    metaDescription:
      'SwedenLifeOS by Escodic helps newcomers settle in Sweden: a personal checklist, help with Swedish letters, deadline reminders and nearby help. Coming soon.',
    features: [
      ['A checklist for your situation', 'Tasks picked for students, employees, job seekers and families.'],
      ['Ask Sweden', 'Short answers about everyday life, with links to official sources.'],
      ['Help with Swedish letters', 'Keep photos of letters and bills, and see what they usually mean.'],
      ['Deadline reminders', 'Never miss a tax return, ID card or residence permit date.'],
      ['Nearby help', 'Emergency numbers and the nearest hospitals, pharmacies and SFI schools.'],
      ['Swedish terms explained', 'Common words from letters and websites, in plain English.'],
    ],
    dir: '/screenshots/swedenlifeos/',
    screens: [
      ['home.webp', 'Home'],
      ['checklist.webp', 'Checklist'],
      ['ask.webp', 'Ask Sweden'],
      ['documents.webp', 'Documents'],
      ['explore.webp', 'Explore'],
      ['nearby.webp', 'Nearby help'],
    ],
  },
];

export const productPath = (p) => `/products/${p.slug}/`;
