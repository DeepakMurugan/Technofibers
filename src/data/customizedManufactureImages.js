const customizedManufactureImages = Object.entries(import.meta.glob(
  [
    '../assets/media/cu*.jpg',
    '!../assets/media/cu (6).jpg',
  ],
  { eager: true, import: 'default', query: '?url' },
))
  .sort(([first], [second]) => first.localeCompare(second, undefined, { numeric: true }))
  .map(([, src], index) => ({
    src,
    alt: `Customized FRP manufacturing project ${index + 1}`,
    categories: ['Customized Manufacture'],
  }))

export default customizedManufactureImages
