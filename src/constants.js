export const LANGUAGE_METADATA = {
  JavaScript: { color: '#f1e05a', icon: 'JS' },
  TypeScript: { color: '#3178c6', icon: 'TS' },
  HTML: { color: '#e34c26', icon: 'HTML' },
  CSS: { color: '#563d7c', icon: 'CSS' },
  Python: { color: '#3572A5', icon: 'PY' },
  Java: { color: '#b07219', icon: 'JAVA' },
  PHP: { color: '#4F5D95', icon: 'PHP' },
  'C#': { color: '#178600', icon: 'C#' },
  'C++': { color: '#f34b7d', icon: 'C++' },
  'C': { color: '#555555', icon: 'C' },
  Ruby: { color: '#701516', icon: 'RB' },
  Go: { color: '#00ADD8', icon: 'GO' },
  Rust: { color: '#dea584', icon: 'RS' },
  Swift: { color: '#F05138', icon: 'SW' },
  Kotlin: { color: '#A97BFF', icon: 'KT' },
  Dart: { color: '#00B4AB', icon: 'DART' },
  Shell: { color: '#89e051', icon: 'SH' },
  Vue: { color: '#41b883', icon: 'VUE' },
  React: { color: '#61dafb', icon: 'RE' },
};

export function getLanguageMetadata(language) {
  return LANGUAGE_METADATA[language] || { color: '#8b949e', icon: language?.slice(0, 2).toUpperCase() || '??' };
}
