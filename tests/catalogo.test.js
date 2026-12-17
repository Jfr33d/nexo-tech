import test from 'node:test'
import assert from 'node:assert/strict'
import {filtrarProductos,recomendarSetup,descuento} from '../src/utils/catalogo.js'
const datos=[{nombre:'Mouse',marca:'A',categoriaId:1,tipo:'mouse',precio:100,precioAnterior:200,popular:true,stock:2,perfiles:['gaming']},{nombre:'Teclado',marca:'B',categoriaId:2,tipo:'teclado',precio:200,stock:1,perfiles:['gaming']}]
test('buscador y filtro por categoría',()=>assert.equal(filtrarProductos(datos,{buscar:'mouse',categoria:'1'}).length,1))
test('ofertas y descuento',()=>{assert.equal(descuento(datos[0]),50);assert.equal(filtrarProductos(datos,{modo:'ofertas'}).length,1)})
test('setup respeta el presupuesto',()=>assert.equal(recomendarSetup(datos,'gaming',250,['mouse','teclado']).reduce((s,p)=>s+p.precio,0),100))

import {readFileSync} from 'node:fs'
import {candidatosSetup} from '../src/utils/catalogo.js'
const catalogoReal=JSON.parse(readFileSync(new URL('../db.seed.json',import.meta.url),'utf8')).productos
const tipos=['mouse','teclado','audifonos','laptop']
const sumar=seleccion=>seleccion.reduce((s,p)=>s+Number(p.precio),0)
test('económico considera el teclado más barato aunque no tenga esa etiqueta',()=>{
 const seleccion=recomendarSetup(catalogoReal,'economico',7900,tipos)
 assert.equal(seleccion.length,4)
 assert.equal(seleccion.find(p=>p.tipo==='teclado').precio,422)
 assert.equal(sumar(seleccion),4425)
})
test('gaming incompleto no se compara como configuración completa',()=>{
 const seleccion=recomendarSetup(catalogoReal,'gaming',7900,tipos)
 assert.equal(seleccion.length,3)
 assert.equal(sumar(seleccion),1376)
 assert.equal(candidatosSetup(catalogoReal,'gaming','laptop').length,0)
})
test('económico es el menos costoso cuando se comparan los mismos tipos',()=>{
 const categorias=['mouse','teclado','audifonos']
 assert.ok(sumar(recomendarSetup(catalogoReal,'economico',7900,categorias)) <= sumar(recomendarSetup(catalogoReal,'gaming',7900,categorias)))
})
test('prioriza cubrir más tipos y no depende del orden de casillas',()=>{
 const a=recomendarSetup(catalogoReal,'economico',900,tipos)
 const b=recomendarSetup(catalogoReal,'economico',900,[...tipos].reverse())
 assert.deepEqual(a.map(p=>p.id),b.map(p=>p.id))
 assert.equal(a.length,2)
 assert.ok(sumar(a)<=900)
})
test('excluye agotados, precios inválidos y tipos duplicados',()=>{
 const productos=[{tipo:'mouse',stock:0,precio:1},{tipo:'mouse',stock:2,precio:-2},{tipo:'mouse',stock:2,precio:10}]
 assert.deepEqual(recomendarSetup(productos,'economico',100,['mouse','mouse']),[productos[2]])
 assert.deepEqual(recomendarSetup(productos,'economico',0,['mouse']),[])
})
test('respeta el presupuesto con todos los perfiles y tipos',()=>{
 for(const perfil of ['gaming','estudio','trabajo','streaming','economico']){
  for(const presupuesto of [300,500,1500,7900,15000]){
   const r=recomendarSetup(catalogoReal,perfil,presupuesto,[...tipos,'bateria','parlante'])
   assert.ok(sumar(r)<=presupuesto)
   assert.equal(new Set(r.map(p=>p.tipo)).size,r.length)
   assert.ok(r.every(p=>p.stock>0&&(perfil==='economico'||p.perfiles.includes(perfil))))
  }
 }
})
test('búsqueda no distingue acentos ni mayúsculas',()=>assert.ok(filtrarProductos(catalogoReal,{buscar:'AUDÍFONOS'}).length>0))
test('orden menor y mayor precio',()=>{
 const menor=filtrarProductos(catalogoReal,{orden:'menor'})
 const mayor=filtrarProductos(catalogoReal,{orden:'mayor'})
 assert.equal(menor[0].precio,mayor.at(-1).precio)
})
