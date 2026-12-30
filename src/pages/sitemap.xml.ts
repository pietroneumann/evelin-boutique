import type {APIRoute} from 'astro'
import {absolute,catalog,collectionRoutes,productPath} from '../services/catalog'
export const GET: APIRoute = () => {
    const routes=['/','/privacidade/',...collectionRoutes.map(c=>'/'+c.route+'/'),...catalog.products.map(p=>productPath(p.slug))]
    return new Response('<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+routes.map(route=>'<url><loc>'+absolute(route)+'</loc></url>').join('\n')+'</urlset>\n',{headers:{'Content-Type':'application/xml; charset=utf-8'}})
}
