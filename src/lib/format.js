// pt-BR number formatting: vírgula decimal, ponto de milhar.
export function formatNumber(value, decimals = 0) {
  return new Intl.NumberFormat('pt-BR', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  }).format(value)
}

export function formatStat(value, { prefix = '', suffix = '', decimals = 0 } = {}) {
  return `${prefix}${formatNumber(value, decimals)}${suffix}`
}
