// Temporary data until the APIs are connected
export const countries = [
  { code: 'BR', name: 'Brazil', flag: 'https://flagcdn.com/w320/br.png', region: 'Americas', capital: 'Brasília', currency: 'Brazilian real' },
  { code: 'PE', name: 'Peru', flag: 'https://flagcdn.com/w320/pe.png', region: 'Americas', capital: 'Lima', currency: 'Peruvian sol' },
  { code: 'FR', name: 'France', flag: 'https://flagcdn.com/w320/fr.png', region: 'Europe', capital: 'Paris', currency: 'Euro' },
  { code: 'JP', name: 'Japan', flag: 'https://flagcdn.com/w320/jp.png', region: 'Asia', capital: 'Tokyo', currency: 'Japanese yen' },
];

export const trips = [
  { 
    id: '1',
    name: 'Brazil and Peru', 
    stops: [ 
      { code:'BR', name: "Brazil"},
      { code:'PE', name: "Peru"},
    ],
  },
  { 
    id: '2', 
    name: 'Summer in Europe', 
    stops: [
      { code:'FR', name: "France" }
    ] 
  },
];