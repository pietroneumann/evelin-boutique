import type {APIRoute} from 'astro'
import {photoIndex} from '../services/photos'

export const GET: APIRoute = () => new Response(JSON.stringify(photoIndex), {
    headers: {'Content-Type': 'application/json; charset=utf-8'},
})
