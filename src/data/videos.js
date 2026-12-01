// =====================================================================
// LISTA DE VÍDEOS DO PORTFÓLIO
// Para adicionar um vídeo, copie uma linha e troque os campos:
//   youtubeId → o código do link (youtube.com/shorts/ESTE_CODIGO)
//   client    → nome do cliente (vira filtro automaticamente)
//   type      → "motion" ou "edicao" (separa as abas do site)
//   format    → "vertical" (9:16) ou "horizontal" (16:9)
//   desc      → o que você fez no vídeo (opcional) { pt, en }
//   featured  → true para aparecer no fundo do topo do site
//   hideName  → true para NÃO mostrar o cliente na lista de marcas nem nos filtros
// A ordem aqui é a ordem no site: coloque os melhores primeiro.
// =====================================================================

export const videos = [
  // --- MOTION ---
  { youtubeId: 'fDPjpksx614', client: 'Kraken', type: 'motion', format: 'vertical', featured: true },
  { youtubeId: 'kJc0046xYyo', client: 'Ousy', type: 'motion', format: 'vertical', featured: true },
  { youtubeId: 'GD_XRAZEd5E', client: 'Humanitarian', type: 'motion', format: 'vertical', featured: true },
  { youtubeId: 'G_FKGGW6ujw', client: 'Avant Garde', type: 'motion', format: 'vertical', featured: true },
  { youtubeId: 'qCIUzOX0oJE', client: 'Kraken', type: 'motion', format: 'vertical' },
  { youtubeId: '4LbKnOoGruY', client: 'Ousy', type: 'motion', format: 'vertical' },

  // --- EDIÇÃO ---
  { youtubeId: 'EGRAlRdJLdk', client: 'DuBrasil', type: 'edicao', format: 'vertical', featured: true },
  { youtubeId: 'sOFBeCTlhfI', client: 'DuBrasil', type: 'edicao', format: 'vertical', featured: true },
  { youtubeId: 'QyzGIbOuJqk', client: 'DuBrasil', type: 'edicao', format: 'vertical' },
  { youtubeId: 'elCPx5T6AVE', client: 'Edu Toledo', type: 'edicao', format: 'vertical', featured: true },
  { youtubeId: 'vtfNTH9MawM', client: 'Obranding', type: 'edicao', format: 'vertical', featured: true },
  { youtubeId: 'g2rg-fIaGsk', client: 'Phibo', type: 'edicao', format: 'vertical', featured: true },
  { youtubeId: 'WYmY7ecSPC4', client: 'Zenit', type: 'edicao', format: 'vertical', featured: true },
  { youtubeId: 'FQqXCOBAwAM', client: 'Gráfica Mamute', type: 'edicao', format: 'vertical', featured: true, hideName: true },
  { youtubeId: 'vfTjNidmq7g', client: 'Edu Toledo', type: 'edicao', format: 'vertical' },
  { youtubeId: 'zsKMR9hswjY', client: 'Edu Toledo', type: 'edicao', format: 'vertical' },
  { youtubeId: 'I3Sw5aAatc4', client: 'Edu Toledo', type: 'edicao', format: 'vertical' },
  { youtubeId: '78OIoWQg9Q8', client: 'Edu Toledo', type: 'edicao', format: 'vertical' },
  { youtubeId: 'LyQCGRoMfYw', client: 'Edu Toledo', type: 'edicao', format: 'vertical' },
  { youtubeId: 'pA9yrnfwH50', client: 'Obranding', type: 'edicao', format: 'vertical' },
  { youtubeId: '_Yx7T9qdGH4', client: 'Obranding', type: 'edicao', format: 'vertical' },
  { youtubeId: 'RMAyYqN-cPM', client: 'Obranding', type: 'edicao', format: 'vertical' },
  { youtubeId: 'F5TUPtFBkUo', client: 'Obranding', type: 'edicao', format: 'vertical' },
];

// Showreel: quando tiver, coloque o ID do YouTube aqui (ex.: 'abc123XYZ')
// e o formato. Enquanto for null, o botão "Assistir showreel" abre o 1º vídeo.
export const showreel = { youtubeId: 'LY3FchJJMdM', format: 'vertical', client: 'Showreel' };
