import {defineStore} from 'pinia'
function recuperar(){
 try{
  const datos=JSON.parse(localStorage.getItem('nexo-carrito')||'[]')
  if(!Array.isArray(datos))return []
  return datos.filter(a=>a&&a.id!=null&&Number.isInteger(a.cantidad)&&a.cantidad>0&&Number.isFinite(Number(a.precio)))
 }catch{return []}
}
export const useCarrito=defineStore('carrito',{
 state:()=>({articulos:recuperar(),mensaje:''}),
 getters:{
  cantidad:s=>s.articulos.reduce((t,a)=>t+a.cantidad,0),
  total:s=>Math.round(s.articulos.reduce((t,a)=>t+Number(a.precio)*a.cantidad,0)*100)/100
 },
 actions:{
  persistir(){try{localStorage.setItem('nexo-carrito',JSON.stringify(this.articulos))}catch{/* el carrito sigue funcionando durante la sesión */}},
  agregar(producto){
   const item=this.articulos.find(a=>String(a.id)===String(producto.id))
   if(!Number.isInteger(Number(producto.stock))||(item?.cantidad||0)>=Number(producto.stock)){
    this.mensaje='No hay más unidades disponibles';return false
   }
   if(item){const cantidad=item.cantidad+1;Object.assign(item,producto,{cantidad})}
   else this.articulos.push({...producto,cantidad:1})
   this.persistir();this.mensaje=producto.nombre+' agregado al carrito';return true
  },
  cambiar(id,n){
   const item=this.articulos.find(a=>String(a.id)===String(id))
   if(!item||!Number.isInteger(n))return
   if(n<=0)this.quitar(id)
   else{item.cantidad=Math.min(Number(item.stock),n);this.persistir()}
  },
  quitar(id){this.articulos=this.articulos.filter(a=>String(a.id)!==String(id));this.persistir()},
  vaciar(){this.articulos=[];this.persistir()},
  sincronizar(lista){
   // Actualiza precio, stock y datos del carrito después de una consulta o CRUD exitoso.
   const anteriores=this.articulos
   this.articulos=anteriores.flatMap(item=>{
    const actual=lista.find(p=>String(p.id)===String(item.id))
    if(!actual||!Number.isInteger(Number(actual.stock))||Number(actual.stock)<=0)return []
    return [{...actual,cantidad:Math.min(item.cantidad,Number(actual.stock))}]
   })
   if(anteriores.length!==this.articulos.length||anteriores.some((a,i)=>{
    const b=this.articulos[i];return !b||a.cantidad!==b.cantidad||Number(a.precio)!==Number(b.precio)
   }))this.mensaje='Se actualizó el carrito según el inventario disponible.'
   this.persistir()
  }
 }
})
