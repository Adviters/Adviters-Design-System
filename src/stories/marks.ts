const mark = (fill: string) =>
  `data:image/svg+xml,${encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="12" fill="${fill}"/><text x="32" y="40" text-anchor="middle" fill="white" font-size="28" font-family="sans-serif">A</text></svg>`,
  )}`

export const lightMark = mark('#1d4ed8')
export const darkMark = mark('#e8eef4')
export const photo = mark('#0f766e')
