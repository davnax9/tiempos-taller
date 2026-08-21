export function getTimeElapsed(fecha: Date) {
  const ahora = new Date()
  const diferenciaMs = ahora.getTime() - fecha.getTime()
  const minutosTotales = Math.floor(diferenciaMs / (1000 * 60))
  const horas = Math.floor(minutosTotales / 60)
  const minutos = minutosTotales % 60
  const dias = Math.floor(horas / 24)
  if (dias > 0) {
    const horasRestantes = horas % 24
    return `${dias} día${dias !== 1 ? 's' : ''} ${horasRestantes}h ${minutos}m`
  }
  return `${horas}h ${minutos}m`
}

export function formatDateTime(date: Date) {
  return new Intl.DateTimeFormat('es-MX', {
    dateStyle: 'short',
    timeStyle: 'medium',
  }).format(date)
}

export function getDaysDifference(fechaInicio: Date, fechaFin: Date = new Date()) {
  const diferencia = fechaFin.getTime() - fechaInicio.getTime();
  return diferencia / (1000 * 60 * 60 * 24);
}