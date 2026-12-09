// WhatsApp del club i missatge prefet segons la secció des d'on s'obre el xat
import { stripLangPrefix } from './i18nRouting';

export const WHATSAPP_NUMBER = '34641915266';

export function whatsappUrl(message) {
    return `https://wa.me/${WHATSAPP_NUMBER}${message ? `?text=${encodeURIComponent(message)}` : ''}`;
}

// Clau de traducció del missatge per a cada pàgina (prefix de ruta -> clau)
const MESSAGE_KEYS = [
    ['/classes-escacs-adults-lleida', 'wa.msg_adults'],
    ['/on-jugar-escacs-lleida', 'wa.msg_where'],
    ['/extraescolars-escacs-escoles', 'wa.msg_extra'],
    ['/school', 'wa.msg_school'],
    ['/federat', 'wa.msg_federat'],
    ['/patrocini', 'wa.msg_sponsor'],
    ['/masterclass', 'wa.msg_masterclass'],
    ['/simultanies', 'wa.msg_simul'],
    ['/tancats', 'wa.msg_tancats'],
    ['/circuit-2027', 'wa.msg_circuit'],
    ['/tornejos', 'wa.msg_tournaments'],
    ['/torneig', 'wa.msg_tournaments'],
    ['/TorneigAlcarras', 'wa.msg_tournaments'],
];

export function whatsappKeyForPath(pathname) {
    const path = stripLangPrefix(pathname);
    const match = MESSAGE_KEYS.find(([prefix]) => path === prefix || path.startsWith(`${prefix}/`) || path.startsWith(`${prefix}-`));
    return match ? match[1] : 'wa.msg_default';
}
