import { defineStore } from 'pinia'
import * as api from '../services/api.js'
export const useProductos = defineStore('productos',{
 state:()=>({lista:[],categorias:[],cargando:false,cargado:false,error:''}),
 actions:{
  async cargar(){
   this.cargando=true;this.error=''
   try{const [productos,categorias]=await Promise.all([api.obtenerProductos(),api.obtenerCategorias()]);this.lista=productos;this.categorias=categorias;this.cargado=true}
   catch(e){this.error='No se pudo conectar con la API. Comprueba el servidor y vuelve a intentar.'}
   finally{this.cargando=false}
  },
  async guardar(datos,id){
   if(id!=null){const actualizado=await api.editarProducto(id,datos);const i=this.lista.findIndex(p=>String(p.id)===String(id));if(i>=0)this.lista[i]=actualizado}
   else{const creado=await api.crearProducto(datos);this.lista.push(creado)}
  },
  async borrar(id){await api.eliminarProducto(id);this.lista=this.lista.filter(p=>String(p.id)!==String(id))}
 }
})
