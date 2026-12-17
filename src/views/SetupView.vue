<script setup>
import {ref,computed} from 'vue'
import {Zap,Gamepad2,GraduationCap,Briefcase,Mic,Wallet,Plus,CheckCircle2} from 'lucide-vue-next'
import {useProductos} from '../stores/productos.js'
import {useCarrito} from '../stores/carrito.js'
import {recomendarSetup,candidatosSetup,moneda} from '../utils/catalogo.js'
import ProductImage from '../components/ProductImage.vue'
const store=useProductos(),cart=useCarrito()
const perfil=ref('gaming'),presupuesto=ref(1500),tipos=ref(['mouse','teclado','audifonos'])
const perfiles=[{id:'gaming',nombre:'Gaming',icono:Gamepad2},{id:'estudio',nombre:'Estudio',icono:GraduationCap},{id:'trabajo',nombre:'Trabajo',icono:Briefcase},{id:'streaming',nombre:'Streaming',icono:Mic},{id:'economico',nombre:'Económico',icono:Wallet}]
const tiposDisponibles=[{id:'mouse',nombre:'Mouse'},{id:'teclado',nombre:'Teclado'},{id:'audifonos',nombre:'Audífonos'},{id:'laptop',nombre:'Laptop'},{id:'bateria',nombre:'Accesorio de carga'},{id:'parlante',nombre:'Parlante'}]
const seleccion=computed(()=>recomendarSetup(store.lista,perfil.value,presupuesto.value,tipos.value))
const total=computed(()=>Math.round(seleccion.value.reduce((s,p)=>s+Number(p.precio),0)*100)/100)
const faltantes=computed(()=>tipos.value.filter(t=>!seleccion.value.some(p=>p.tipo===t)).map(tipo=>({
 nombre:tiposDisponibles.find(t=>t.id===tipo)?.nombre||tipo,
 motivo:candidatosSetup(store.lista,perfil.value,tipo).length
  ? 'No cabe en el presupuesto restante.'
  : 'No hay productos disponibles para este perfil.'
})))
const completa=computed(()=>tipos.value.length>0&&faltantes.value.length===0)
function agregarTodo(){
 let agregados=0
 seleccion.value.forEach(p=>{if(cart.agregar(p))agregados++})
 cart.mensaje=agregados+' de '+seleccion.value.length+' productos agregados al carrito.'
}
</script>
<template><div class="setup-page"><div class="breadcrumbs"><RouterLink to="/">Inicio</RouterLink> / Crea tu setup</div><div class="setup-intro"><span class="overline">NEXO LAB</span><h1>Construye tu <em>setup ideal.</em></h1><p>Elige tu perfil, define un presupuesto y encuentra una combinación de accesorios.</p></div><div class="setup-layout"><div class="setup-config"><section class="panel"><h2><span class="step">1</span> ¿Para qué lo necesitas?</h2><div class="profile-grid"><button v-for="p in perfiles" :key="p.id" :class="['profile',{selected:perfil===p.id}]" @click="perfil=p.id"><component :is="p.icono" :size="28"/>{{p.nombre}}</button></div></section><section class="panel"><h2><span class="step">2</span> Tu presupuesto</h2><div class="budget-number">{{moneda(presupuesto)}}</div><input type="range" aria-label="Presupuesto" min="300" max="15000" step="100" v-model.number="presupuesto"><div class="range-labels"><span>Bs 300</span><span>Bs 15.000</span></div></section><section class="panel"><h2><span class="step">3</span> Elige lo que necesitas</h2><div class="type-list"><label v-for="t in tiposDisponibles" :key="t.id"><input type="checkbox" :value="t.id" v-model="tipos">{{t.nombre}}</label></div></section></div><aside class="setup-summary panel"><span class="overline">TU CONFIGURACIÓN</span><h2>Selección sugerida</h2><p class="setup-coverage" role="status">{{seleccion.length}} de {{tipos.length}} tipos seleccionados · {{completa?'Configuración completa':'Configuración incompleta'}}</p><p v-if="perfil==='economico'" class="muted">Se elige el artículo disponible más barato de cada tipo, sin importar su perfil.</p><div v-for="p in seleccion" :key="p.id" class="setup-item"><ProductImage :producto="p"/><div><b>{{p.nombre}}</b><small>{{p.marca}}</small></div><strong>{{moneda(p.precio)}}</strong></div><p v-if="!seleccion.length" class="muted">No hay productos que coincidan con tu elección.</p><div v-if="faltantes.length" class="notice setup-missing"><b>Faltan productos:</b><ul><li v-for="f in faltantes" :key="f.nombre">{{f.nombre}}: {{f.motivo}}</li></ul><p>El subtotal solo incluye los artículos encontrados; no equivale al precio de un setup completo.</p></div><div class="budget-bar"><div :style="{width:Math.min(100,total/presupuesto*100)+'%'}"></div></div><div class="summary-row"><span>{{completa?'Total':'Subtotal de selección incompleta'}}</span><b>{{moneda(total)}}</b></div><div class="summary-row"><span>Presupuesto restante</span><b class="stock">{{moneda(presupuesto-total)}}</b></div><button class="btn" :disabled="!seleccion.length" @click="agregarTodo"><Plus :size="18"/> {{completa?'Agregar selección al carrito':'Agregar selección parcial al carrito'}}</button><p class="muted">Recomendación por reglas y precios. No verifica compatibilidad técnica ni emplea IA.</p></aside></div></div></template>
