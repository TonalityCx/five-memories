import v1Image from '../assets/v1.png'
import v2Image from '../assets/v2.png'

export type MemberId = 'reyna' | 'phoenix' | 'iso' | 'sage' | 'jett'
export type WeaponType = '狂徒' | '幻影'
export interface Member { id: MemberId; agent: string; english: string; nickname: string; pos: string; color: string; riot?: string; personalCardUrl?: string }
export interface Weapon { id: string; owner: MemberId; type: WeaponType; name: string; english: string; bg: string; pos: string }
export interface Artwork { id: string; title: string; subtitle: string; image: string; file: string; source: string; description: string; format: string }
export type ArchiveDetail = { kind: 'member'; item: Member } | { kind: 'weapon'; item: Weapon } | { kind: 'art'; item: Artwork }

// Confirmed personal information only. Later, replace this module with an API repository.
export const members: readonly Member[] = [
  { id: 'reyna', agent: '芮娜', english: 'REYNA', nickname: '所以到哪里都像快乐被燃起', pos: '0%', color: '#6e526e' },
  { id: 'phoenix', agent: '不死鸟', english: 'PHOENIX', nickname: '就好像你曾在我隔壁的班级', pos: '25%', color: '#b88562' },
  { id: 'iso', agent: '壹决', english: 'ISO', nickname: '人们把难言的爱都埋入土壤里', pos: '50%', color: '#8b809b' },
  { id: 'sage', agent: '贤者', english: 'SAGE', nickname: '袖手旁观着别人尽力撇清自己', pos: '75%', color: '#738d88', riot: '#55491', personalCardUrl: 'https://www.figma.com/design/P22q06a3mzgSLrJaHNaIl1?node-id=2-2' },
  { id: 'jett', agent: '捷风', english: 'JETT', nickname: '我听见了你的声音', pos: '100%', color: '#8195a7' },
]
export const weapons: readonly Weapon[] = [
  { id: 'rgx', owner: 'sage', type: '狂徒', name: '显卡', english: 'RGX 11z Pro / Vandal', bg: '#e2e7db', pos: '0%' },
  { id: 'recon', owner: 'sage', type: '幻影', name: '侦察', english: 'Recon / Phantom', bg: '#e6e1d5', pos: '100%' },
]
export const gallery: readonly Artwork[] = [
  { id: 'v2', title: '天台余晖', subtitle: '我好像在哪见过你 · V2', image: v2Image, file: '天台余晖-V2.png', source: 'https://www.figma.com/design/IaSirkpC0DBKqcQDH5h5zZ?node-id=8-2', description: '全幅手绘群像与错落式电影字幕，五位特工在夕阳下自然交谈。', format: '横版海报' },
  { id: 'v1', title: '五排合影', subtitle: '我好像在哪见过你 · V1', image: v1Image, file: '五排合影-V1.png', source: 'https://www.figma.com/design/IaSirkpC0DBKqcQDH5h5zZ?node-id=1-2', description: '第一版米白色艺术杂志排版，五位特工依次排列。', format: '横版海报' },
]
export const memberById = (id: MemberId) => members.find(member => member.id === id)
