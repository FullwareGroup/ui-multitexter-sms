const states = [
  'Abia',
  'Adamawa',
  'Akwa Ibom',
  'Anambra',
  'Bauchi',
  'Bayelsa',
  'Benue',
  'Borno',
  'Cross River',
  'Delta',
  'Ebonyi',
  'Edo',
  'Ekiti',
  'Enugu',
  'Gombe',
  'Imo',
  'Jigawa',
  'Kaduna',
  'Kano',
  'Katsina',
  'Kebbi',
  'Kogi',
  'Kwara',
  'Lagos',
  'Nasarawa',
  'Niger',
  'Ogun',
  'Ondo',
  'Osun',
  'Oyo',
  'Plateau',
  'Rivers',
  'Sokoto',
  'Taraba',
  'Yobe',
  'Zamfara',
]

const socialMediaPlatforms = [
  'Facebook',
  'Flickr',
  'YouTube',
  'Reddit',
  'Qzone',
  'Twitter',
  'VK',
  'Odnoklassniki',
  'Tumblr',
  'imo',
  'SoundCloud',
  'Nextdoor',
  'WhatsApp',
  'Pinterest',
  'Sina Weibo',
  'Bilibili',
  'Foursquare',
  'Instagram',
  'Ask.fm',
  'Kik',
  'Viber',
  'Snapchat',
  'WeChat',
  'Twitch',
  'LINE',
  'KakaoTalk',
  'Zhihu',
  'Picsart',
  'Tinder',
  'Kuaishou',
  'Zalo',
  'Naver BAND',
  'MeWe',
  'Telegram',
  'Quora',
  'Rumble',
  'Xiaohongshu',
  'RedNote',
  'Signal',
  'Amino',
  'Discord',
  'ShareChat',
  'Yubo',
  'TikTok',
  'Douyin',
  'Mastodon',
  'Likee',
  'Lemon8',
  'Locket',
  'Locals',
  'Geneva',
  'Clubhouse',
  'BeReal',
  'Josh',
  'Moj',
  'GETTR',
  'Fanbase',
  'Truth Social',
  'Kick',
  'Threads',
  'Spill',
  'Bluesky',
  'Noplace',
  'Cara',
]

const years = ['2026', '2027', '2028', '2029', '2030']

const toKey = (value: string) => value.toLowerCase().replace(/[^a-z0-9]/g, '')
const toLetters = (value: string) => value.toLowerCase().replace(/[^a-z]/g, '')

export default function getSenderNameWarning(value: string | null | undefined) {
  const name = (value ?? '').trim()
  const key = toKey(name)
  const letters = toLetters(name)

  const state = states.find((state) => toLetters(state) === letters)
  if (state) return `"${state}" may affect delivery. Please try another sender.`

  if (socialMediaPlatforms.some((platform) => toKey(platform) === key))
    return 'Names of Social media platforms are not advised, kindly use another sender ID for a SMS delivery.'

  const year = years.find((year) => name.includes(year))
  if (year)
    return `"${year}" may affect delivery. Please use letters as sender ID only.`

  return null
}
