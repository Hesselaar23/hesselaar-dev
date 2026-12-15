// Edit this file to add projects or bury new ones. A `check` adds a live status badge.

export type Link = { label: string; href: string }
import type { Check } from './lib/checks'

export type Work = { name: string; description: string; links?: Link[]; check?: Check }
export type Grave = { name: string; epitaph: string }

export const works: Work[] = [
  {
    name: 'safety-inspector',
    description:
      'Discord bot for Riftbound Group Haarlem: levels, moderation and logs. Runs 24/7 on a box in my house.',
    links: [{ label: 'Dashboard', href: 'https://dashboard.hesselaar.dev' }],
    check: { type: 'discord-bot' },
  },
  {
    name: 'riftbound-regionals',
    description:
      'Explorer for Riftbound Regional tournaments: enrolled rosters, legend meta and full decklists, built from official Riot Organized Play data.',
    links: [{ label: 'Site', href: 'https://riftbound.hesselaar.dev' }],
    check: { type: 'http', url: 'https://riftbound.hesselaar.dev' },
  },
  {
    name: 'forbo-runners',
    description:
      'The website for the annual Forbo Runners race in Assendelft (formerly Forbo Trimclub): editions, results and photos, with a built-in editor to keep it current.',
    links: [{ label: 'Site', href: 'https://forborunners.nl' }],
    check: { type: 'http', url: 'https://forborunners.nl' },
  },
  {
    name: 'solowms',
    description:
      'Warehouse management for one-person shops: stock per shelf, orders and picking from your phone, even offline. A free proof of concept.',
    links: [{ label: 'Site', href: 'https://solowms.com' }],
    check: { type: 'http', url: 'https://solowms.com' },
  },
]

export const graveyard: Grave[] = [
  { name: 'flipper-pokemon', epitaph: 'Pokémon Red on a Flipper Zero. Professor Oak is still waiting.' },
  { name: 'riftbound', epitaph: 'A Riftbound game in Godot. Shuffled the deck, never dealt a hand.' },
  { name: 'riftbound-counter', epitaph: 'Written in C. Counted to zero, then stopped.' },
  { name: 'space-rocks', epitaph: 'Shot for the stars. Hit a rock.' },
  { name: 'naruto-blazing-rebirth', epitaph: 'Believe it! It did not get reborn.' },
]
