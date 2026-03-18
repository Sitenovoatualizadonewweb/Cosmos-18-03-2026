import { BlogPost } from '../types/blog';

export const blogPosts: BlogPost[] = [
  {
    id: '1',
    title: '1ª Copa Jovem Gol Missões - Integração Futsal de Menores',
    slug: 'copa-jovem-gol-missoes-2026',
    excerpt: 'Grande torneio de futsal para categorias de base na Região das Missões. Inscrições abertas com vagas limitadas!',
    image: 'https://i.ibb.co/mV8xPdzb/Whats-App-Image-2026-03-14-at-07-20-53.jpg',
    date: '2026-03-28',
    category: 'Campeonatos',
    content: {
      description: 'A Associação Cosmos Desportivos Missões tem o prazer de convidar equipes de futsal da Região das Missões para participar da 1ª Copa Jovem Gol Missões - Integração Futsal de Menores. Um evento especial que promove o desenvolvimento esportivo e a integração entre jovens atletas da região.',
      details: {
        date: '28 de Março de 2026',
        location: 'Ginásio J.B. Loureiro - São Luiz Gonzaga, RS',
        categories: [
          { name: 'Sub-09', birthYears: 'Atletas nascidos em 2017, 2018' },
          { name: 'Sub-11', birthYears: 'Atletas nascidos em 2015, 2016' },
          { name: 'Sub-13', birthYears: 'Atletas nascidos em 2013, 2014' },
          { name: 'Sub-15', birthYears: 'Atletas nascidos em 2011, 2012' },
          { name: 'Sub-17', birthYears: 'Atletas nascidos em 2009, 2010' },
        ],
        duration: '10 minutos por tempo (10x10 min)',
        awards: [
          'Campeão: Taça e Medalhas',
          'Vice-Campeão: Medalhas',
        ],
        registrationFee: 'R$ 180,00 por equipe',
        registrationDeadline: '26 de Março de 2026',
        vacancies: 'Vagas Limitadas - 2 triangulares de cada categoria até formar',
        contacts: [
          'WhatsApp: +55 (55) 99687-8669',
          'WhatsApp: +55 (55) 99192-4379',
          'Contato: Batajar',
        ],
        support: 'SEMJEL - Secretaria Municipal de Juventude, Esporte e Lazer',
      },
    },
  },
  {
    id: '2',
    title: 'A Equipe Invencível: A Era de Ouro do Cosmos nos Anos 90',
    slug: 'equipe-invencivel-cosmos-anos-90',
    excerpt: 'Conheça a história da equipe mais vitoriosa do Cosmos Futsal Infantil na Região das Missões, que dominou de 1992 a 1998.',
    image: 'https://i.ibb.co/jSJR46J/Whats-App-Image-2026-03-17-at-11-17-39.jpg',
    date: '1996-12-15',
    category: 'História',
    content: {
      description: 'A década de 1990 marcou a era mais gloriosa do Cosmos Desportivos Missões. Comandada pelo lendário técnico Paulinho, esta equipe se tornou imbatível no futsal infantil da Região das Missões, conquistando títulos de 1992 até 1998 e deixando um legado que permanece vivo até hoje.',
      details: {
        date: '1992 - 1998',
        location: 'Ginásio J.B. Loureiro - São Luiz Gonzaga, RS',
        categories: [],
        duration: '',
        awards: [
          'Campeão Invicto de 1996',
          'Múltiplos títulos regionais: Copa Chico Pneus, Garoto Bola, Copa Pinguim',
          'Vitória histórica 7x2 contra a Seleção Regional',
          'Vitória emblemática 5x1 contra S.E.R. Itaqui',
        ],
        registrationFee: '',
        registrationDeadline: '',
        vacancies: '',
        contacts: [],
        support: '',
      },
    },
  },
];
