const jsonServer = require('json-server')
const fs = require('fs')
const path = require('path')
const db = path.join(__dirname,'db.json')
if (!fs.existsSync(db)) fs.copyFileSync(path.join(__dirname,'db.seed.json'),db)
const router = jsonServer.router(db)

// Una sola vez por base de datos. Conserva las altas, ediciones y bajas del usuario.
const actual = router.db.getState()
if ((actual.meta?.versionCatalogo ?? 1) < 2) {
  const inicial = require('./db.seed.json')
  const nuevos = inicial.productos.filter(p => p.id >= 19 && p.id <= 32)
  const ids = new Set(actual.productos.map(p => String(p.id)))
  let siguiente = 33
  for (const producto of nuevos) {
    if (actual.productos.some(p => p.nombre === producto.nombre)) continue
    // Administración pudo asignar antes uno de los identificadores nuevos.
    while (ids.has(String(siguiente))) siguiente++
    const id = ids.has(String(producto.id)) ? siguiente++ : producto.id
    actual.productos.push({ ...producto, id })
    ids.add(String(id))
  }
  actual.meta = { ...actual.meta, versionCatalogo: 2 }
  router.db.setState(actual).write()
}

const server = jsonServer.create()
server.use(jsonServer.defaults({logger:true}))
server.get('/health',(_,res)=>res.json({status:'ok',demo:true}))
server.use('/api',router)
server.listen(process.env.PORT || 3001,'0.0.0.0',()=>console.log('API REST disponible en puerto '+(process.env.PORT||3001)))
