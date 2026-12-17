import axios from 'axios'
// La dirección pública se configura con una variable de entorno al publicar.
const api = axios.create({baseURL:import.meta.env.VITE_API_URL || '/api',timeout:15000})
export const obtenerProductos = async () => (await api.get('/productos')).data
export const obtenerCategorias = async () => (await api.get('/categorias')).data
export const crearProducto = async producto => (await api.post('/productos',producto)).data
export const editarProducto = async (id,producto) => (await api.patch('/productos/'+id,producto)).data
export const eliminarProducto = async id => (await api.delete('/productos/'+id)).data
