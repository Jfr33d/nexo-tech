// Funciones puras: permiten probar la lógica sin abrir la interfaz.
export const moneda = n => 'Bs '+Number(n).toLocaleString('es-BO',{minimumFractionDigits:2,maximumFractionDigits:2})
export const descuento = p => p.precioAnterior>p.precio ? Math.round((1-p.precio/p.precioAnterior)*100):0
export const esOferta = p => descuento(p)>0
const normalizar = texto => String(texto??'').normalize('NFD').replace(/\p{Diacritic}/gu,'').toLowerCase()
export function filtrarProductos(productos,{buscar='',categoria='',marca='',modo='',orden='',max=0}={}){
  const q=normalizar(buscar.trim())
  const resultado=productos.filter(p=>(!q||normalizar(p.nombre+' '+p.marca+' '+p.tipo).includes(q))
    &&(!categoria||String(p.categoriaId)===String(categoria))&&(!marca||p.marca===marca)
    &&(!max||p.precio<=Number(max))&&(!modo||(modo==='ofertas'&&esOferta(p))||(modo==='populares'&&p.popular)||(modo==='novedades'&&p.nuevo)))
  if(orden==='menor')resultado.sort((a,b)=>a.precio-b.precio)
  if(orden==='mayor')resultado.sort((a,b)=>b.precio-a.precio)
  if(orden==='nombre')resultado.sort((a,b)=>a.nombre.localeCompare(b.nombre))
  if(modo==='novedades'&&!orden)resultado.sort((a,b)=>String(b.fechaRegistro??'').localeCompare(String(a.fechaRegistro??'')))
  return resultado
}
// Económico optimiza el precio sin exigir una etiqueta de perfil.
export function candidatosSetup(productos,perfil,tipo){
  return productos.filter(p=>p.tipo===tipo && p.stock>0 && Number.isFinite(Number(p.precio)) && Number(p.precio)>0
    && (perfil==='economico'||p.perfiles?.includes(perfil))).sort((a,b)=>a.precio-b.precio)
}
// Toma el más barato de cada tipo y prioriza los artículos de menor precio.
// Así cubre el máximo de tipos posibles sin superar el presupuesto.
export function recomendarSetup(productos,perfil,presupuesto,tipos){
  const limite=Number(presupuesto)
  if(!Number.isFinite(limite)||limite<=0)return []
  let saldo=Math.round(limite*100)
  const seleccion=[]
  const candidatos=[...new Set(tipos)].map(tipo=>candidatosSetup(productos,perfil,tipo)[0])
    .filter(Boolean).sort((a,b)=>a.precio-b.precio)
  for(const producto of candidatos){
    const precio=Math.round(Number(producto.precio)*100)
    if(precio<=saldo){
      seleccion.push(producto)
      saldo-=precio
    }
  }
  return seleccion
}
