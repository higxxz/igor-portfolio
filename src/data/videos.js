// =====================================================================
// LISTA DE VÍDEOS DO PORTFÓLIO
// Para adicionar um vídeo, copie uma linha e troque os campos:
//   youtubeId → o código do link (youtube.com/shorts/ESTE_CODIGO)
//   client    → nome do cliente (vira filtro automaticamente)
//   format    → "vertical" (9:16) ou "horizontal" (16:9)
//   desc      → o que você fez no vídeo (opcional) { pt, en }
//   featured  → true para aparecer no fundo do topo do site
// A ordem aqui é a ordem no site: coloque os melhores primeiro.
// =====================================================================

export const videos = [
  { youtubeId: 'fDPjpksx614', client: 'Kraken', format: 'vertical', featured: true },
  { youtubeId: 'kJc0046xYyo', client: 'Ousy', format: 'vertical', featured: true },
  { youtubeId: 'GD_XRAZEd5E', client: 'Humanitarian', format: 'vertical', featured: true },
  { youtubeId: 'G_FKGGW6ujw', client: 'Avant Garde', format: 'vertical', featured: true },
  { youtubeId: 'vtfNTH9MawM', client: 'Obranding', format: 'vertical', featured: true },
  { youtubeId: 'elCPx5T6AVE', client: 'Edu Toledo', format: 'vertical', featured: true },
  { youtubeId: 'g2rg-fIaGsk', client: 'Phibo', format: 'vertical', featured: true },
  { youtubeId: 'WYmY7ecSPC4', client: 'Zenit', format: 'vertical', featured: true },
  { youtubeId: 'FQqXCOBAwAM', client: 'Gráfica Mamute', format: 'vertical', featured: true },
  { youtubeId: 'qCIUzOX0oJE', client: 'Kraken', format: 'vertical' },
  { youtubeId: '4LbKnOoGruY', client: 'Ousy', format: 'vertical' },
  { youtubeId: 'pA9yrnfwH50', client: 'Obranding', format: 'vertical' },
  { youtubeId: 'vfTjNidmq7g', client: 'Edu Toledo', format: 'vertical' },
  { youtubeId: 'zsKMR9hswjY', client: 'Edu Toledo', format: 'vertical' },
  { youtubeId: '78OIoWQg9Q8', client: 'Edu Toledo', format: 'vertical' },
  { youtubeId: 'LyQCGRoMfYw', client: 'Edu Toledo', format: 'vertical' },
  { youtubeId: 'I3Sw5aAatc4', client: 'Edu Toledo', format: 'vertical' },
  { youtubeId: '_Yx7T9qdGH4', client: 'Obranding', format: 'vertical' },
  { youtubeId: 'RMAyYqN-cPM', client: 'Obranding', format: 'vertical' },
  { youtubeId: 'F5TUPtFBkUo', client: 'Obranding', format: 'vertical' },
];

// Showreel: quando tiver, coloque o ID do YouTube aqui (ex.: 'abc123XYZ')
// e o formato. Enquanto for null, o botão "Assistir showreel" abre o 1º vídeo.
export const showreel = null; // { youtubeId: '...', format: 'horizontal' }
