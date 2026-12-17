import test from 'node:test'
import assert from 'node:assert/strict'
import {createPinia,setActivePinia} from 'pinia'
import {useCarrito} from '../src/stores/carrito.js'
const crear=()=>{
 const datos=new Map()
 globalThis.localStorage={getItem:k=>datos.get(k)??null,setItem:(k,v)=>datos.set(k,v)}
 setActivePinia(createPinia())
 return useCarrito()
}
const mouse={id:1,nombre:'Mouse',stock:2,precio:100}
test('carrito respeta stock y calcula cantidad y subtotal',()=>{
 const c=crear()
 assert.equal(c.agregar(mouse),true)
 assert.equal(c.agregar(mouse),true)
 assert.equal(c.agregar(mouse),false)
 assert.equal(c.cantidad,2);assert.equal(c.total,200)
 c.cambiar(1,1);assert.equal(c.total,100)
 c.cambiar(1,0);assert.equal(c.cantidad,0)
})
test('sincroniza precio, cantidad máxima y productos eliminados',()=>{
 const c=crear()
 c.agregar(mouse);c.agregar(mouse)
 c.sincronizar([{...mouse,stock:1,precio:120}])
 assert.equal(c.cantidad,1);assert.equal(c.total,120)
 c.sincronizar([]);assert.equal(c.cantidad,0)
})
test('carrito tolera almacenamiento inválido',()=>{
 globalThis.localStorage={getItem:()=>'{',setItem:()=>{throw new Error('bloqueado')}}
 setActivePinia(createPinia())
 const c=useCarrito()
 assert.equal(c.cantidad,0);assert.equal(c.agregar(mouse),true)
 assert.equal(c.total,100)
})
