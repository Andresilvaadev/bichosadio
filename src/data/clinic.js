export const clinic = {
  name: 'Bicho Sadio',
  tagline: 'Clínica Veterinária e Atendimento Emergencial',
  address: {
    street: 'Travessa Agrário Cavalcante, 658',
    district: 'Centro',
    city: 'Altamira-PA',
  },
  phone: '+5593992332000',
  email: 'bichosadio@hotmail.com',
  pixKey: '05868505000196',
  // ⚠️ Atualizar para a URL real do site após publicar (Vercel, domínio próprio, etc.)
  cardUrl: 'https://bichosadio.com.br',
}

export const marquee = [
  'PLANTÃO 24H',
  'ATENDIMENTO EMERGENCIAL',
  'VACINAS',
  'ANTIPARASITÁRIOS',
  'RAÇÕES',
  'CAMAS PET',
  'CUIDADO DE VERDADE',
]

const mapsUrl =
  'https://www.google.com/maps/search/Travessa+Agrário+Cavalcante,+658,Centro,Altamira-PA'

const waMsg = encodeURIComponent('Olá! Vim pelo site da Bicho Sadio.')

export const links = [
  {
    id: 'localizacao',
    label: 'Localização',
    icon: 'pin',
    href: mapsUrl,
    variant: 'dark',
  },
  {
    id: 'whatsapp',
    label: 'WhatsApp',
    icon: 'whatsapp',
    href: `https://wa.me/5593992332000?text=${waMsg}`,
    variant: 'whatsapp',
  },
  {
    id: 'tour',
    label: 'Tour Virtual 360 Bicho Sadio',
    icon: 'link',
    href: 'https://bichosadio.excelencia360.com/',
    variant: 'dark',
  },
  {
    id: 'recepcao',
    label: 'Bicho Sadio Recepção',
    icon: 'whatsapp',
    href: `https://wa.me/5593992332000?text=${waMsg}`, 
    variant: 'orange',
  },
  {
    id: 'vendas',
    label: 'Bicho Sadio Vendas',
    icon: 'whatsapp',
    href: `https://wa.me/5593992154000?text=${waMsg}`,
    variant: 'green',
  },
  {
    id: 'plantao',
    label: 'Bicho Sadio Plantão',
    icon: 'whatsapp',
    href: `https://wa.me/5593992251000?text=${waMsg}`,
    variant: 'black',
  },
  {
    id: 'avaliar',
    label: 'Avalie a clínica Bicho Sadio',
    icon: 'star',
    href: 'https://www.google.com/maps/place/Bicho+Sadio+Cl%C3%ADnica+Veterin%C3%A1ria+e+Pet+Shop+-+Plant%C3%A3o+Veterin%C3%A1rio+Sobreaviso/@-3.2068585,-52.2139355,17z/data=!3m1!4b1!4m6!3m5!1s0x9292386c8682911f:0x82d7bfafb7fc8006!8m2!3d-3.2068585!4d-52.2139355!16s%2Fg%2F1tn4z72b?entry=ttu&g_ep=EgoyMDI2MDYyNC4wIKXMDSoASAFQAw%3D%3D',
    variant: 'gradient',
  },
]

export const socials = [
  {
    id: 'instagram',
    label: 'Instagram',
    icon: 'instagram',
    href: 'https://www.instagram.com/bichosadio/', 
    variant: 'instagram',
  },
  {
    id: 'tiktok',
    label: 'TikTok',
    icon: 'tiktok',
    href: 'https://www.tiktok.com/@bicho.sadio', 
    variant: 'black',
  },
  {
    id: 'email',
    label: 'E-mail',
    icon: 'mail',
    href: 'mailto:bichosadio@hotmail.com',
    variant: 'red',
  },
  {
    id: 'facebook',
    label: 'Facebook',
    icon: 'facebook',
    href: 'https://www.facebook.com/bichosadio.altamira?mibextid=wwXIfr&rdid=iWpUn0G3q8IKZCGQ&share_url=https%3A%2F%2Fwww.facebook.com%2Fshare%2F163gtMRWt6%2F%3Fmibextid%3DwwXIfr#',
    variant: 'blue',
  },
]

export const products = [
  {
    id: 'vacinas',
    title: 'Vacinas',
    description: 'Protocolo Vacinal de Cães e Gatos. Proteja seu pet com calendário atualizado.',
    cta: 'Agendar vacinação',
    href: `https://wa.me/5593992154000?text=${encodeURIComponent(
      'Olá! Quero agendar vacinação para meu pet.'
    )}`,
    image: '/images/vacinabichosadio.jpg',
  },
  {
    id: 'antiparasitarios',
    title: 'Antiparasitários',
    description: 'Proteção contra parasitas, garantindo conforto e saúde para seu pet.',
    cta: 'Comprar agora',
    href: `https://wa.me/5593992154000?text=${encodeURIComponent(
      'Olá! Quero comprar antiparasitários.'
    )}`,
    image: '/images/antisimpbs.png',
  },
  {
    id: 'racoes',
    title: 'Rações',
    description: 'Rações balanceadas, de alta qualidade, com nutrição completa e equilibrada.',
    cta: 'Ver opções',
    href: `https://wa.me/5593992154000?text=${encodeURIComponent(
      'Olá! Quero saber sobre as rações.'
    )}`,
    image: '/images/racoes.png',
  },
  {
    id: 'camas',
    title: 'Camas Pet',
    description: 'Camas confortáveis e aconchegantes, feitas com materiais macios e duráveis.',
    cta: 'Ver produtos',
    href: `https://wa.me/5593992154000?text=${encodeURIComponent(
      'Olá! Quero saber sobre as camas pet.'
    )}`,
    image: '/images/camabs.png',
  },
]
