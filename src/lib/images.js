// Helper de imagens. Fotos REAIS de academia/fitness (Unsplash, CDN direto, verificadas).
// unsplash(id, w) monta a URL otimizada. Todas as fotos são temporárias/placeholder:
// os slots específicos (pessoas/produtos) trazem o rótulo "trocar imagem" para o usuário
// substituir depois. NÃO usamos gymshark.com nem Instagram.
export const unsplash = (id, w = 800) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=80`

// fundos gerais de "vibe" de academia
export const BG = {
  gymInterior: '1534438327276-14e5300c3a48',
  gymFloor: '1540497077202-7c8a3999166f',
  gymRacks: '1571902943202-507ec2618e8f',
  plates: '1517836357463-d25dfeac3438',
  liftMan: '1581009146145-b5ef050c2e1e',
  barbell: '1541534741688-6078c6bfb5c5',
  dumbbells: '1594381898411-846e7d193883',
}
