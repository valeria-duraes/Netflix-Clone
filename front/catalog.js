const cards = document.querySelector('.cards')
const arrowL = document.querySelector('.arrow-l')
const arrowR = document.querySelector('.arrow-r')
// const card = document.querySelector('.card')
// const card = document.createElement('.card')

arrowL.addEventListener('click', () => {
  cards.scrollLeft -= 300
  console.log('Clicou no L')
})

arrowR.addEventListener('click', () => {
  cards.scrollLeft += 300
  console.log('Clicou no R')
})

const movies = [
  {
    id: 2,
    title: 'The Dark Knight',
    description: 'This is the description of the movie The Dark Knight',
    category: 'IDK',
    release_year: 2010,
    thumbnail_url:
      'https://image.tmdb.org/t/p/w500/qJ2tW6WMUDux911r6m7haRef0WH.jpg',
    banner_url:
      'https://image.tmdb.org/t/p/original/hZkgoQYus5vegHoetLkCJzb17zJ.jpg',
    trailer_url: 'https://www.youtube.com/embed/EXeTwQWrcwY',
    featured: false,
    created_at: '2026-05-19T19:28:19.90917',
  },
  {
    id: 1,
    title: 'Interestelar',
    description: 'This is a movie that talk about the space and time travel.',
    category: 'Sci-fi',
    release_year: 2007,
    thumbnail_url:
      'https://image.tmdb.org/t/p/w500/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg',
    banner_url:
      'https://image.tmdb.org/t/p/original/rAiYTfKGqDCRIIqo664sY9XZIvQ.jpg',
    trailer_url: 'https://www.youtube.com/embed/zSWdZVtXT7E',
    featured: true,
    created_at: '2026-05-19T19:28:02.797443',
  },
  {
    id: 3,
    title: 'Inception',
    description: 'This is the description of the movie Inception',
    category: 'IDK',
    release_year: 1997,
    thumbnail_url:
      'https://image.tmdb.org/t/p/w500/oYuLEt3zVCKq57qu2F8dT7NIa6f.jpg',
    banner_url:
      'https://image.tmdb.org/t/p/original/s3TBrRGB1iav7gFOCNx3H31MoES.jpg',
    trailer_url: 'https://www.youtube.com/embed/YoHD9XEInc0',
    featured: false,
    created_at: '2026-05-19T19:32:28.647223',
  },
  {
    id: 4,
    title: 'Matrix',
    description: 'This is the description of the movie Matrix',
    category: 'Sci-fi',
    release_year: 2014,
    thumbnail_url:
      'https://image.tmdb.org/t/p/w500/f89U3ADr1oiB1s9GkdPOEpXUk5H.jpg',
    banner_url:
      'https://image.tmdb.org/t/p/original/nrX86kYPXvxyWbKsRrKCVz0JKul.jpg',
    trailer_url: 'https://www.youtube.com/embed/vKQi3bBA1y8',
    featured: false,
    created_at: '2026-05-19T19:34:17.487528',
  },
  {
    id: 5,
    title: 'Joker',
    description: 'This is the description of the movie Joker',
    category: 'Adventure',
    release_year: 2024,
    thumbnail_url:
      'https://image.tmdb.org/t/p/w500/udDclJoHjfjb8Ekgsd4FDteOkCU.jpg',
    banner_url:
      'https://image.tmdb.org/t/p/original/n6bUvigpRFqSwmPp1m2YADdbRBc.jpg',
    trailer_url: 'https://www.youtube.com/embed/zAGVQLHvwOY',
    featured: false,
    created_at: '2026-05-19T19:36:33.594864',
  },
  {
    id: 6,
    title: 'Joker',
    description: 'This is the description of the movie Joker',
    category: 'Adventure',
    release_year: 2024,
    thumbnail_url:
      'https://image.tmdb.org/t/p/w500/udDclJoHjfjb8Ekgsd4FDteOkCU.jpg',
    banner_url:
      'https://image.tmdb.org/t/p/original/n6bUvigpRFqSwmPp1m2YADdbRBc.jpg',
    trailer_url: 'https://www.youtube.com/embed/zAGVQLHvwOY',
    featured: false,
    created_at: '2026-05-19T19:36:33.594864',
  },
  {
    id: 8,
    title: 'Dune',
    description: 'This is the description of the movie Dune',
    category: 'IDK',
    release_year: 2021,
    thumbnail_url:
      'https://image.tmdb.org/t/p/w500/d5NXSklXo0qyIYkgV94XAgMIckC.jpg',
    banner_url:
      'https://image.tmdb.org/t/p/original/iopYFB1b6Bh7FWZh3onQhph1sih.jpg',
    trailer_url: 'https://www.youtube.com/embed/n9xhJrPXop4',
    featured: true,
    created_at: '2026-05-19T19:40:54.742742',
  },
  {
    id: 7,
    title: 'Avengers: Endgame',
    description: 'This is the description of the movie Avengers: Endgame',
    category: 'Adventure',
    release_year: 2018,
    thumbnail_url:
      'https://image.tmdb.org/t/p/w500/or06FN3Dka5tukK1e9sl16pB3iy.jpg',
    banner_url:
      'https://image.tmdb.org/t/p/original/7RyHsO4yDXtBv1zUU3mTpHeQ0d5.jpg',
    trailer_url: 'https://www.youtube.com/embed/TcMBFSGVi1c',
    featured: false,
    created_at: '2026-05-19T19:38:03.540253',
  },
  {
    id: 9,
    title: 'John Wick',
    description: 'This is the description of the movie John Wick',
    category: 'IDK',
    release_year: 2025,
    thumbnail_url:
      'https://image.tmdb.org/t/p/w500/fZPSd91yGE9fCcCe6OoQr6E3Bev.jpg',
    banner_url:
      'https://image.tmdb.org/t/p/original/umC04Cozevu8nn3JTDJ1pc7PVTn.jpg',
    trailer_url: 'https://www.youtube.com/embed/2AUmvWm5ZDQ',
    featured: false,
    created_at: '2026-05-19T19:45:16.127129',
  },
  {
    id: 10,
    title: 'Blade Runner 2049',
    description: 'This is the description of the movie Blade Runner 2049',
    category: 'IDK',
    release_year: 2005,
    thumbnail_url:
      'https://image.tmdb.org/t/p/w500/gajva2L0rPYkEWjzgFlBXCAVBE5.jpg',
    banner_url:
      'https://image.tmdb.org/t/p/original/u9UyXOV1M2bN5M9xwW8d4hQ7eFn.jpg',
    trailer_url: 'https://www.youtube.com/embed/gCcx85zbxz4',
    featured: false,
    created_at: '2026-05-19T20:13:41.227943',
  },
  {
    id: 11,
    title: 'Mad Max: Fury Road',
    description: 'This is the description of the movie Mad Max: Fury Road',
    category: 'IDK',
    release_year: 2010,
    thumbnail_url:
      'https://image.tmdb.org/t/p/w500/hA2ple9q4qnwxp3hKVNhroipsir.jpg',
    banner_url:
      'https://image.tmdb.org/t/p/original/phszHPFVhPHhMZgo0fWTKBDQsJA.jpg',
    trailer_url: 'https://www.youtube.com/embed/hEJnMQG9ev8',
    featured: false,
    created_at: '2026-05-19T20:15:26.80913',
  },
  {
    id: 12,
    title: 'Interestelar',
    description: 'This is a movie that talk about the space and time travel.',
    category: 'Sci-fi',
    release_year: 2007,
    thumbnail_url:
      'https://image.tmdb.org/t/p/w500/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg',
    banner_url:
      'https://image.tmdb.org/t/p/original/rAiYTfKGqDCRIIqo664sY9XZIvQ.jpg',
    trailer_url: 'https://www.youtube.com/embed/zSWdZVtXT7E',
    featured: false,
    created_at: '2026-05-19T21:02:37.719587',
  },
  {
    id: 13,
    title: 'Mad Max: Fury Road',
    description: 'This is the description of the movie Mad Max: Fury Road',
    category: 'IDK',
    release_year: 2010,
    thumbnail_url:
      'https://image.tmdb.org/t/p/w500/hA2ple9q4qnwxp3hKVNhroipsir.jpg',
    banner_url:
      'https://image.tmdb.org/t/p/original/phszHPFVhPHhMZgo0fWTKBDQsJA.jpg',
    trailer_url: 'https://www.youtube.com/embed/hEJnMQG9ev8',
    featured: false,
    created_at: '2026-05-19T21:02:37.719587',
  },
  {
    id: 14,
    title: 'Interestelar',
    description: 'This is a movie that talk about the space and time travel.',
    category: 'Sci-fi',
    release_year: 2007,
    thumbnail_url:
      'https://image.tmdb.org/t/p/w500/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg',
    banner_url:
      'https://image.tmdb.org/t/p/original/rAiYTfKGqDCRIIqo664sY9XZIvQ.jpg',
    trailer_url: 'https://www.youtube.com/embed/zSWdZVtXT7E',
    featured: false,
    created_at: '2026-05-19T21:02:47.699812',
  },
]

movies.forEach((x) => {
  const card = document.createElement('div')
  card.className = 'card'

  card.innerHTML = `
    <h3>${x.title}</h3>
    <p>${x.description} ${x.category} - ${x.release_year}</p>
    <img src="${x.thumbnail_url}" alt="">
    <iframe src="${x.trailer_url}"></iframe>
  `

  cards.appendChild(card)
})
