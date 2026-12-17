import test from 'node:test'
import assert from 'node:assert/strict'
import {filtrarProductos,recomendarSetup,descuento} from '../src/utils/catalogo.js'
const datos=[{nombre:'Mouse',marca:'A',categoriaId:1,tipo:'mouse',precio:100,precioAnterior:200,popular:true,stock:2,perfiles:['gaming']},{nombre:'Teclado',marca:'B',categoriaId:2,tipo:'teclado',precio:200,stock:1,perfiles:['gaming']}]
test('buscador y filtro por categoría',()=>assert.equal(filtrarProductos(datos,{buscar:'mouse',categoria:'1'}).length,1))
test('ofertas y descuento',()=>{assert.equal(descuento(datos[0]),50);assert.equal(filtrarProductos(datos,{modo:'ofertas'}).length,1)})
test('setup respeta el presupuesto',()=>assert.equal(recomendarSetup(datos,'gaming',250,['mouse','teclado']).reduce((s,p)=>s+p.precio,0),100))
