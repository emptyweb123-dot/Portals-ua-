const paths = {
  bell: 'M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9 M10 21h4',
  account: 'M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0Z M16 10a4 4 0 1 1-8 0 4 4 0 0 1 8 0Z M5 19a7 7 0 0 1 14 0',
  search: 'M16 10a6 6 0 1 1-12 0 6 6 0 0 1 12 0Z M15 15l5 5',
  game: 'M7 5h10a4 4 0 0 1 4 3l1 7c.5 3-2 4-4 2l-2-2H8l-2 2c-2 2-4.5 1-4-2l1-7a4 4 0 0 1 4-3Z M8 8v5 M5.5 10.5h5 M16 9h.01 M19 12h.01',
  brain: 'M12 5a3 3 0 0 0-6-1 4 4 0 0 0-3 6 4 4 0 0 0 0 6 4 4 0 0 0 3 4 3 3 0 0 0 6-1V5a3 3 0 0 1 6-1 4 4 0 0 1 3 6 4 4 0 0 1 0 6 4 4 0 0 1-3 4 3 3 0 0 1-6-1 M6 4v3 M18 4v3 M6 20v-3 M18 20v-3 M3 10l3 1 M21 10l-3 1',
  film: 'M3 10h18v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7a2 2 0 0 1 1.5-2l14-3A2 2 0 0 1 21 4v2L3 10 M7 4.5l2 4 M13 3.5l2 4',
  messages: 'M4 3h9a2 2 0 0 1 2 2v6a2 2 0 0 1-2 2H7l-5 4V5a2 2 0 0 1 2-2Z M18 10h2a2 2 0 0 1 2 2v9l-4-3h-6a2 2 0 0 1-2-2',
  heart: 'M20.8 4.6a5 5 0 0 0-7.1 0L12 6.3l-1.7-1.7a5 5 0 0 0-7.1 7.1L12 21l8.8-9.3a5 5 0 0 0 0-7.1Z',
  chat: 'M21 11.5a8.5 8.5 0 0 1-12.5 7.5L3 21l2-5.5a8.5 8.5 0 1 1 16-4Z',
  bookmark: 'M6 4h12v17l-6-4-6 4V4Z',
  home: 'M2 11l10-8 10 8 M5 10v11h5v-7h4v7h5V10',
  create: 'M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0Z M8 12h8 M12 8v8',
  profile: 'M16 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0Z M4 22v-2a8 8 0 0 1 16 0v2',
}

export type IconName = keyof typeof paths

export default function Icon({ name }: { name: IconName }) {
  return (
    <svg className="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor"
      strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={paths[name]} />
    </svg>
  )
}
