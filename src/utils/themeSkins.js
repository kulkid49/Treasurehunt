const SKINS = [
  { match: /arabian|desert|silk road/, name: 'desert', accent: '#d59a3a', gradient: 'radial-gradient(circle at 20% 10%, rgba(213,154,58,.28), transparent 34%), linear-gradient(135deg, #1b1520 0%, #3a2417 52%, #171923 100%)', motif: '✦' },
  { match: /arctic|polar/, name: 'arctic', accent: '#9de7ff', gradient: 'radial-gradient(circle at 70% 5%, rgba(157,231,255,.30), transparent 35%), linear-gradient(135deg, #0f1b2b 0%, #22384b 55%, #111820 100%)', motif: '❄' },
  { match: /steam|clock|clockmaker/, name: 'steampunk', accent: '#d18b42', gradient: 'radial-gradient(circle at 20% 20%, rgba(209,139,66,.24), transparent 32%), linear-gradient(135deg, #17120e 0%, #3a2a1c 50%, #141820 100%)', motif: '⚙' },
  { match: /deep sea|submarine|coastal/, name: 'deep-sea', accent: '#43c6c8', gradient: 'radial-gradient(circle at 75% 10%, rgba(67,198,200,.22), transparent 36%), linear-gradient(135deg, #07141d 0%, #0d3444 55%, #12161d 100%)', motif: '○' },
  { match: /japan|samurai|monastery/, name: 'samurai', accent: '#e78aa3', gradient: 'radial-gradient(circle at 80% 10%, rgba(231,138,163,.24), transparent 34%), linear-gradient(135deg, #1b1418 0%, #34222a 55%, #111820 100%)', motif: '❀' },
  { match: /cyberpunk|space station|sci-fi/, name: 'cyberpunk', accent: '#28f0ff', gradient: 'radial-gradient(circle at 18% 0%, rgba(255,43,214,.22), transparent 32%), linear-gradient(135deg, #0a1020 0%, #182142 55%, #12091c 100%)', motif: '▱' },
  { match: /volcano/, name: 'volcano', accent: '#ff7043', gradient: 'radial-gradient(circle at 50% 100%, rgba(255,112,67,.34), transparent 42%), linear-gradient(135deg, #1b0e0b 0%, #3a1711 55%, #12161d 100%)', motif: '✹' },
  { match: /dream/, name: 'dream', accent: '#b996ff', gradient: 'radial-gradient(circle at 25% 10%, rgba(185,150,255,.25), transparent 36%), linear-gradient(135deg, #151328 0%, #2d2854 55%, #171923 100%)', motif: '✧' },
  { match: /finale|vault/, name: 'finale', accent: '#e6c352', gradient: 'radial-gradient(circle at 50% 0%, rgba(230,195,82,.28), transparent 36%), linear-gradient(135deg, #17120e 0%, #251d2d 50%, #12161d 100%)', motif: '◆' },
  { match: /pirate|harbor/, name: 'pirate', accent: '#56b7a8', gradient: 'radial-gradient(circle at 15% 0%, rgba(86,183,168,.22), transparent 34%), linear-gradient(135deg, #0f1a1d 0%, #17313a 55%, #171923 100%)', motif: '☠' },
  { match: /noir|detective|speakeasy|urban|counterfeiter/, name: 'noir', accent: '#b8bec8', gradient: 'radial-gradient(circle at 20% 0%, rgba(184,190,200,.16), transparent 32%), linear-gradient(135deg, #101216 0%, #242832 55%, #0d0f12 100%)', motif: '▏' },
  { match: /fantasy|jungle|alchemy|norse|carnival|renaissance|astronomy|library|archive|cartography|chess|adventurer|monsoon/, name: 'mystic', accent: '#74c69d', gradient: 'radial-gradient(circle at 18% 0%, rgba(116,198,157,.20), transparent 34%), linear-gradient(135deg, #111a17 0%, #1f3025 55%, #12161d 100%)', motif: '✺' },
];

export function getThemeSkin(theme = '') {
  const normalized = theme.toLowerCase();
  return SKINS.find((skin) => skin.match.test(normalized)) || SKINS[SKINS.length - 1];
}
