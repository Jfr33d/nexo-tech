import test from 'node:test'
import assert from 'node:assert/strict'
import {filtrarProductos,recomendarSetup,descuento} from '../src/utils/catalogo.js'
const datos=[{nombre:'Mouse',marca:'A',categoriaId:1,tipo:'mouse',precio:100,precioAnterior:200,popular:true,stock:2,perfiles:['gaming']},{nombre:'Teclado',marca:'B',categoriaId:2,tipo:'teclado',precio:200,stock:1,perfiles:['gaming']}]
test('buscador y filtro por categoría',()=>assert.equal(filtrarProductos(datos,{buscar:'mouse',categoria:'1'}).length,1))
test('ofertas y descuento',()=>{assert.equal(descuento(datos[0]),50);assert.equal(filtrarProductos(datos,{modo:'ofertas'}).length,1)})
test('setup respeta el presupuesto',()=>assert.equal(recomendarSetup(datos,'gaming',250,['mouse','teclado']).reduce((s,p)=>s+p.precio,0),100))

import {readFileSync,existsSync} from 'node:fs'
import {candidatosSetup} from '../src/utils/catalogo.js'
const {productos:catalogoReal,categorias}=JSON.parse(readFileSync(new URL('../db.seed.json',import.meta.url),'utf8'))
const tipos=['mouse','teclado','audifonos','laptop']
const sumar=seleccion=>seleccion.reduce((s,p)=>s+Number(p.precio),0)
test('el catálogo incluye tres laptops adicionales y una opción más por cada otro tipo',()=>{
 const anteriores=catalogoReal.filter(p=>p.id<=18)
 const nuevos=catalogoReal.filter(p=>p.id>=19 && p.id<=32)
 assert.equal(nuevos.length,14)
 for(const tipo of new Set(anteriores.map(p=>p.tipo))){
  assert.equal(nuevos.filter(p=>p.tipo===tipo).length,tipo==='laptop'?3:1,tipo)
 }
 assert.equal(filtrarProductos(catalogoReal,{buscar:'laptop'}).length,4)
 assert.equal(new Set(catalogoReal.map(p=>String(p.id))).size,catalogoReal.length)
 for(const p of catalogoReal){
  assert.ok(categorias.some(c=>c.id===p.categoriaId),p.nombre)
  assert.ok(p.imagen && existsSync(new URL('../public/'+p.imagen,import.meta.url)),p.nombre)
 }
})
test('económico considera el teclado más barato aunque no tenga esa etiqueta',()=>{
 const seleccion=recomendarSetup(catalogoReal,'economico',7900,tipos)
 assert.equal(seleccion.length,4)
 assert.equal(seleccion.find(p=>p.tipo==='teclado').precio,350)
 assert.equal(sumar(seleccion),4353)
})
test('gaming incluye laptop con Bs 7900 y descarta los equipos que exceden el saldo',()=>{
 const seleccion=recomendarSetup(catalogoReal,'gaming',7900,tipos)
 assert.equal(seleccion.length,4)
 assert.equal(seleccion.find(p=>p.tipo==='laptop').nombre,'HP Victus 15-fa0031dx')
 assert.equal(sumar(seleccion),7854)
 assert.equal(recomendarSetup(catalogoReal,'gaming',7800,tipos).length,3)
})
test('sin laptops gaming con stock se devuelve una selección parcial',()=>{
 const agotados=catalogoReal.map(p=>p.tipo==='laptop'?{...p,stock:0}:p)
 const seleccion=recomendarSetup(agotados,'gaming',7900,tipos)
 assert.equal(seleccion.length,3)
 assert.equal(sumar(seleccion),1304)
 assert.equal(candidatosSetup(agotados,'gaming','laptop').length,0)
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
