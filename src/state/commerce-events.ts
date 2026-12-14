type ItemEvent = {item_id:string; quantity?:number}
type CommerceEvents = {
    view_item: ItemEvent
    view_item_list: {item_count:number; category?:string}
    select_item: ItemEvent
    add_to_cart: ItemEvent
    remove_from_cart: ItemEvent
    view_cart: {item_count:number}
    whatsapp_click: {channel:'product'|'cart'|'contact'; item_id?:string}
    share_product: ItemEvent
    search: {result_count:number}
    select_category: {category:string}
}

export function emitCommerceEvent<Name extends keyof CommerceEvents>(name:Name, fields:CommerceEvents[Name]){
    // O evento existe apenas nesta página. Conectar um consumidor depende de aprovação.
    window.dispatchEvent(new CustomEvent('evelin:commerce',{detail:{name,...fields}}))
}
