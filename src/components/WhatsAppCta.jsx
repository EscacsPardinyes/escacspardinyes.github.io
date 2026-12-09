import { useLanguage } from '../context/LanguageContext';
import { whatsappUrl } from '../utils/whatsapp';

// Botó de WhatsApp dins d'una secció: obre el xat amb el missatge ja escrit
export default function WhatsAppCta({ messageKey = 'wa.msg_default', className = 'btn btn-success btn-lg px-5' }) {
    const { t } = useLanguage();
    return (
        <a href={whatsappUrl(t(messageKey))} target="_blank" rel="noopener noreferrer" className={className}>
            <i className="fab fa-whatsapp mr-2" aria-hidden="true"></i>{t('wa.btn')}
        </a>
    );
}
