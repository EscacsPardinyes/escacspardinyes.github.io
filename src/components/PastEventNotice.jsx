import { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';

// Notice shown once an event has finished (end = ISO date/time of its end)
export default function PastEventNotice({ end }) {
    const { t } = useLanguage();
    const [finished] = useState(() => Date.now() >= new Date(end).getTime());
    if (!finished) return null;
    return (
        <div className="container pb-4">
            <div className="alert alert-secondary text-center mb-0" role="note">{t('event.past_notice')}</div>
        </div>
    );
}
