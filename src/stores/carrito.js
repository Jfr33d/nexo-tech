import {defineStore} from 'pinia'
function recuperar(){try{return JSON.parse(localStorage.getItem('nexo-carrito')||'[]')}catch{return []}}
export const useCarrito=defineStore('carrito',{
 state:()=>({articulos:recuperar(),mensaje:''}),
 getters:{cantidad:s=>s.articulos.reduce((t,a)=>t+a.cantidad,0),total:s=>s.articulos.reduce((t,a)=>t+a.precio*a.cantidad,0)},
 actions:{
  persistir(){localStorage.setItem('nexo-carrito',JSON.stringify(this.articulos))},
  agregar(producto){
   const item=this.articulos.find(a=>String(a.id)===String(producto.id))
   if((item?.cantidad||0)>=producto.stock){this.mensaje='No hay más unidades disponibles';return false}
   if(item)item.cantidad++;else this.articulos.push({...producto,cantidad:1})
   this.persistir();this.mensaje=producto.nombre+' agregado al carrito';return true
  },
  cambiar(id,n){const item=this.articulos.find(a=>String(a.id)===String(id));if(item){if(n<=0)this.quitar(id);else item.cantidad=Math.min(item.stock,n);this.persistir()}},
  quitar(id){this.articulos=this.articulos.filter(a=>String(a.id)!==String(id));this.persistir()},
  vaciar(){this.articulos=[];this.persistir()}
 }
})
