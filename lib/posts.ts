export type Post = {
  slug: string
  title: string
  excerpt: string
  content: string
  date: string
  readTime: number
  category: string
  author: string
  cover: string
}

export const POSTS: Post[] = [
  {
    slug: 'jueves-de-vermu-y-brasa',
    title: 'Jueves de vermu, brasa y mesa larga',
    excerpt:
      'Abrimos una mesa para compartir: croquetas, tortilla jugosa, carnes a la brasa y vermu servido sin prisa.',
    date: '2026-05-07',
    readTime: 2,
    category: 'Agenda',
    author: 'Casa Brasa',
    cover: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1600&q=80',
    content: `
      <p>La noche empieza con pan caliente y aceite, sigue con croquetas al centro y termina donde suelen terminar las buenas cenas: con una copa, una mesa larga y sobremesa.</p>
      <p>No es una cata seria ni una cena de mantel blanco. Es una excusa para probar, repetir y pedir algo mas para compartir.</p>
      <h2>Que se sirve</h2>
      <p>Habra tortilla jugosa, pulpo a la brasa, chuleta, verduras de temporada y tres vermus seleccionados para acompanar la cena.</p>
    `,
  },
  {
    slug: 'la-croqueta-que-vuelve',
    title: 'La croqueta que se pide dos veces',
    excerpt:
      'Bechamel lenta, jamon iberico y pan crujiente. La croqueta de casa ya tiene clientes que la piden antes de sentarse.',
    date: '2026-05-12',
    readTime: 3,
    category: 'Cocina',
    author: 'Equipo de cocina',
    cover: 'https://images.unsplash.com/photo-1559847844-5315695dadae?w=1600&q=80',
    content: `
      <p>Una croqueta parece sencilla hasta que pruebas una buena. Tiene que aguantar en la mano, romper limpia y dejar una bechamel cremosa sin perder sabor.</p>
      <p>La hacemos con jamon iberico, leche infusionada y reposo largo. Hay quien pide media racion extra antes de mirar los principales.</p>
      <h2>Hecha para empezar</h2>
      <p>No buscamos complicarla. Va caliente, directa y al centro de la mesa. Ese es todo el punto.</p>
    `,
  },
  {
    slug: 'domingo-de-arroz-y-sobremesa',
    title: 'Domingo de arroz y sobremesa',
    excerpt:
      'Arroz meloso, verduras de mercado, tarta de queso y una comida que no pide prisa.',
    date: '2026-05-17',
    readTime: 2,
    category: 'Domingo',
    author: 'Casa Brasa',
    cover: 'https://images.unsplash.com/photo-1551218808-94e220e084d2?w=1600&q=80',
    content: `
      <p>El domingo no pide prisa. Por eso bajamos el ritmo: comida al centro, servicio relajado y una carta corta que sabe a sobremesa.</p>
      <p>Hay arroz meloso, verduras de mercado, brasa suave, buen pan y tarta de queso tostada.</p>
      <h2>Reserva con calma</h2>
      <p>Recomendamos venir temprano, pedir al centro y dejar espacio para postre. El domingo se entiende mejor sin agenda.</p>
    `,
  },
]

export function getPost(slug: string) {
  return POSTS.find((p) => p.slug === slug) ?? null
}

export function getAllPosts() {
  return POSTS
}

export function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString('es-ES', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })
}
