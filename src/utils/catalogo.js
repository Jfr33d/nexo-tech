// Funciones puras: permiten probar la lógica sin abrir la interfaz.
export const moneda = n => 'Bs '+Number(n).toLocaleString('es-BO',{minimumFractionDigits:2,maximumFractionDigits:2})
export const descuento = p => p.precioAnterior>p.precio ? Math.round((1-p.precio/p.precioAnterior)*100):0
export const esOferta = p => descuento(p)>0
export function filtrarProductos(productos,{buscar='',categoria='',marca='',modo='',orden='',max=0}={}){
  const q=buscar.trim().toLowerCase()
  const resultado=productos.filter(p=>(!q||(p.nombre+' '+p.marca+' '+p.tipo).toLowerCase().includes(q))
    &&(!categoria||String(p.categoriaId)===String(categoria))&&(!marca||p.marca===marca)
    &&(!max||p.precio<=Number(max))&&(!modo||(modo==='ofertas'&&esOferta(p))||(modo==='populares'&&p.popular)||(modo==='novedades'&&p.nuevo)))
  if(orden==='menor')resultado.sort((a,b)=>a.precio-b.precio)
  if(orden==='mayor')resultado.sort((a,b)=>b.precio-a.precio)
  if(orden==='nombre')resultado.sort((a,b)=>a.nombre.localeCompare(b.nombre))
  if(modo==='novedades'&&!orden)resultado.sort((a,b)=>b.fechaRegistro.localeCompare(a.fechaRegistro))
  return resultado
}
// Selecciona un artículo económico por tipo; no pretende comprobar compatibilidad de hardware.
export function recomendarSetup(productos,perfil,presupuesto,tipos){
  let saldo=Number(presupuesto),seleccion=[]
  for(const tipo of tipos){
    const candidatos=productos.filter(p=>p.tipo===tipo&&p.stock>0&&p.perfiles?.includes(perfil)&&p.precio<=saldo).sort((a,b)=>a.precio-b.precio)
    if(candidatos.length){seleccion.push(candidatos[0]);saldo-=candidatos[0].precio}
  }
  return seleccion
}
