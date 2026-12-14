import type {APIRoute} from 'astro'
import {catalog} from '../services/catalog'
export const GET: APIRoute = () => new Response(JSON.stringify(catalog),{headers:{'Content-Type':'application/json; charset=utf-8'}})
