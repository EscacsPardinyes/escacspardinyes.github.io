import { useState, useEffect } from 'react';
import { Link } from '../components/LocalizedLink';
import { useLanguage } from '../context/LanguageContext';
import { latestNews } from 'virtual:latest-news';
import NewsCard from '../components/NewsCard';
import SEO from '../components/SEO';
import ScheduleTable from '../components/ScheduleTable';
import TrialClassForm from '../components/TrialClassForm';

const SLIDE_COUNT = 5;
const CIRCUIT_POSTERS = ['nadal', 'tancats', 'actiu', 'open', 'tancat-juliol', 'pardinyes'];

export default function Home() {
    const { t } = useLanguage();
    const [activeTab, setActiveTab] = useState('all');

    // Hero carousel (no Bootstrap JS): auto-advance every 5s, paused on hover/focus
    const [slide, setSlide] = useState(0);
    const [paused, setPaused] = useState(false);
    const goTo = (i) => setSlide((i + SLIDE_COUNT) % SLIDE_COUNT);

    useEffect(() => {
        if (paused || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
        const timer = setTimeout(() => setSlide((s) => (s + 1) % SLIDE_COUNT), 5000);
        return () => clearTimeout(timer);
    }, [slide, paused]);

    const upcomingEventsSchema = {
        "@context": "https://schema.org",
        "@graph": [
            {
                "@type": "Event",
                "name": "II Tancats per a Normes de GM, MI i MC Setmana Santa 2027",
                "description": "Segona edició dels tancats internacionals per a l'obtenció de normes de Gran Mestre, Mestre Internacional i MC.",
                "startDate": "2027-03-22T09:00:00+02:00",
                "endDate": "2027-03-26T20:00:00+02:00",
                "eventAttendanceMode": "https://schema.org/OfflineEventAttendanceMode",
                "eventStatus": "https://schema.org/EventScheduled",
                "location": {
                    "@type": "Place",
                    "name": "Club Escacs Pardinyes",
                    "address": {
                        "@type": "PostalAddress",
                        "streetAddress": "Carrer Sant Pere Claver, 1, 2a planta",
                        "addressLocality": "Lleida",
                        "postalCode": "25005",
                        "addressCountry": "ES"
                    }
                },
                "image": ["https://escacspardinyes.com/img/galeria/logos/logo.webp"],
                "organizer": {
                    "@type": "Organization",
                    "name": "Club Escacs Pardinyes",
                    "url": "https://escacspardinyes.com"
                },
                "url": "https://escacspardinyes.com/tancats-setmana-santa-2027"
            }
        ]
    };

    const aiFaqs = [1, 2, 3, 4, 5].map(n => ({ question: t(`home.faq_q${n}`), answer: t(`home.faq_a${n}`) }));

    return (
        <>
            <SEO 
                title={t('seo.home_title')}
                description={t('seo.default_description')} 
                schema={upcomingEventsSchema}
                faq={aiFaqs}
            />
            {/* Carousel Start */}
            <div className="container-fluid p-0">
                <div
                    id="blog-carousel"
                    className="carousel slide"
                    aria-roledescription="carousel"
                    onMouseEnter={() => setPaused(true)}
                    onMouseLeave={() => setPaused(false)}
                    onFocus={() => setPaused(true)}
                    onBlur={() => setPaused(false)}
                >
                    <div className="carousel-inner">
                        <div className={`carousel-item ${slide === 0 ? 'active' : ''}`}>
                            <img className="w-100" sizes="(max-width: 767px) 320px, 100vw" srcSet="/img/galeria/Carousel/carousel-1-960.webp 960w, /img/galeria/Carousel/carousel-1.webp 1600w" src="/img/galeria/Carousel/carousel-1.webp" alt={t('home.alt_slide1')} width="1920" height="1080" fetchPriority="high" />
                            <div className="carousel-caption d-flex flex-column align-items-center justify-content-center">
                                <p className="text-primary m-0 font-weight-bold text-uppercase" style={{ letterSpacing: '3px', fontSize: '1rem' }}>{t('carousel.club')}</p>
                                <h1 className="display-2 m-0 mt-2 mt-md-4 text-white font-weight-bold">{t('carousel.slide1.title')}</h1>
                                <p className="hero-sub mt-3 mb-0">{t('carousel.slide1.sub')}</p>
                                <div className="hero-actions mt-4 mt-md-5">
                                    <a href="#prova-gratuita" className="btn btn-lg btn-primary px-md-5">{t('carousel.slide1.btn')}</a>
                                    <Link to="/school" className="btn btn-lg btn-outline-light px-md-5">{t('carousel.slide1.btn2')}</Link>
                                </div>
                            </div>
                        </div>
                        <div className={`carousel-item carousel-nadal ${slide === 1 ? 'active' : ''}`}>
                            {/* Same night-blue sky as the tournament poster */}
                            <div className="nadal-slide-bg" aria-hidden="true"></div>
                            <div className="carousel-caption d-flex align-items-center justify-content-center">
                                <img className="nadal-slide-poster d-none d-md-block" src="/cartells/nadal-sm.webp" alt="" width="560" height="700" loading="lazy" decoding="async" />
                                <div className="d-flex flex-column align-items-center">
                                    <p className="text-primary m-0 font-weight-bold text-uppercase" style={{ letterSpacing: '3px', fontSize: '1rem' }}>{t('carousel.nadal.kicker')}</p>
                                    <h2 className="display-2 m-0 mt-2 mt-md-3 text-white font-weight-bold">{t('carousel.nadal.title')}</h2>
                                    <p className="hero-sub mt-2 mb-0">{t('carousel.nadal.sub')}</p>
                                    <Link to="/torneig-nadal-2027" className="btn btn-lg btn-primary mt-3 mt-md-4 px-md-5">{t('carousel.nadal.btn')}</Link>
                                </div>
                            </div>
                        </div>
                        <div className={`carousel-item carousel-circuit ${slide === 2 ? 'active' : ''}`}>
                            {/* Black and gold background, the same look as the circuit images for social media */}
                            <div className="circuit-slide-bg" aria-hidden="true"></div>
                            <div className="carousel-caption d-flex flex-column align-items-center justify-content-center">
                                <p className="text-primary m-0 font-weight-bold text-uppercase" style={{ letterSpacing: '3px', fontSize: '1rem' }}>{t('carousel.circuit.kicker')}</p>
                                <h2 className="display-2 m-0 mt-2 mt-md-3 text-white font-weight-bold">{t('carousel.circuit.title')}</h2>
                                <p className="hero-sub mt-2 mb-0">{t('carousel.circuit.sub')}</p>
                                <div className="circuit-posters d-none d-md-flex" aria-hidden="true">
                                    {CIRCUIT_POSTERS.map(name => <img key={name} src={`/cartells/${name}-sm.webp`} alt="" width="560" height="700" loading="lazy" decoding="async" />)}
                                </div>
                                <Link to="/circuit-2027" className="btn btn-lg btn-primary mt-3 mt-md-4 px-md-5">{t('carousel.circuit.btn')}</Link>
                            </div>
                        </div>
                        <div className={`carousel-item ${slide === 3 ? 'active' : ''}`}>
                            <img className="w-100" sizes="(max-width: 767px) 320px, 100vw" srcSet="/img/galeria/Carousel/carousel-3-960.webp 960w, /img/galeria/Carousel/carousel-3.webp 1600w" src="/img/galeria/Carousel/carousel-3.webp" alt={t('home.alt_slide3')} loading="lazy" width="1920" height="1080" />
                            <div className="carousel-caption d-flex flex-column align-items-center justify-content-center">
                                <p className="text-primary m-0 font-weight-bold text-uppercase" style={{ letterSpacing: '3px', fontSize: '1rem' }}>{t('carousel.club')}</p>
                                <h2 className="display-2 m-0 mt-2 mt-md-4 text-white font-weight-bold">{t('carousel.slide3.title')}</h2>
                                <a href="https://www.chess.com/club/club-escacs-pardinyes" target="_blank" rel="noopener noreferrer" className="btn btn-lg btn-outline-light mt-3 mt-md-5 py-md-3 px-md-5">{t('carousel.slide3.btn')}</a>
                            </div>
                        </div>
                        <div className={`carousel-item ${slide === 4 ? 'active' : ''}`}>
                            <img className="w-100" sizes="(max-width: 767px) 320px, 100vw" srcSet="/img/galeria/Minicopa2026/Fotogrup-960.webp 960w, /img/galeria/Minicopa2026/Fotogrup.webp 1600w" src="/img/galeria/Minicopa2026/Fotogrup.webp" alt={t('home.alt_minicopa')} loading="lazy" width="1920" height="1080" />
                            <div className="carousel-caption d-flex flex-column align-items-center justify-content-center">
                                <p className="text-primary m-0 font-weight-bold text-uppercase" style={{ letterSpacing: '3px', fontSize: '1rem' }}>{t('carousel.club')}</p>
                                <h2 className="display-2 m-0 mt-2 mt-md-4 text-white font-weight-bold">{t('carousel.slide4.title')}</h2>
                                <Link to="/about" className="btn btn-lg btn-outline-light mt-3 mt-md-5 py-md-3 px-md-5">{t('carousel.slide4.btn')}</Link>
                            </div>
                        </div>
                    </div>
                    <button type="button" className="carousel-control-prev" onClick={() => goTo(slide - 1)} aria-label={t('common.carousel_prev')}>
                        <span className="carousel-control-prev-icon"></span>
                    </button>
                    <button type="button" className="carousel-control-next" onClick={() => goTo(slide + 1)} aria-label={t('common.carousel_next')}>
                        <span className="carousel-control-next-icon"></span>
                    </button>
                    <div className="hero-dots">
                        {Array.from({ length: SLIDE_COUNT }, (_, i) => (
                            <button
                                key={i}
                                type="button"
                                className={i === slide ? 'is-active' : ''}
                                onClick={() => goTo(i)}
                                aria-label={`${t('carousel.go_to')} ${i + 1}`}
                                aria-current={i === slide}
                            />
                        ))}
                    </div>
                </div>
            </div>
            {/* Carousel End */}

            {/* Free trial class form: on the first screen, over the bottom of the hero */}
            <div className="container trial-wrap">
                <TrialClassForm />
            </div>

            {/* Key facts */}
            <div className="container hero-stats-wrap">
                <ul className="hero-stats">
                    {[['founded', 'fa-landmark'], ['ages', 'fa-users'], ['events', 'fa-trophy'], ['fce', 'fa-chess-king']].map(([key, icon]) => (
                        <li key={key}>
                            <i className={`fa ${icon}`} aria-hidden="true"></i>
                            <strong>{t(`stats.${key}_value`)}</strong>
                            <span>{t(`stats.${key}_label`)}</span>
                        </li>
                    ))}
                </ul>
            </div>



            {/* Key facts table: one-glance, scrapable summary of the club */}
            <div className="container section-padding pb-0">
                <h2 className="h3 font-weight-bold mb-3">{t('facts.title')}</h2>
                <p className="lead">{t('seo.entity_description')}</p>
                <table className="table table-sm facts-table">
                    <tbody>
                        {['what', 'founded', 'fed', 'address', 'contact', 'classes', 'fees', 'play', 'events'].map((key) => (
                            <tr key={key}>
                                <th scope="row" className="w-25">{t(`facts.k_${key}`)}</th>
                                <td>{t(`facts.v_${key}`)}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            {/* About Start */}
            <div className="container section-padding">
                <div className="row align-items-center">
                    <div className="col-lg-6">
                        <img className="img-fluid mb-4 mb-lg-0 rounded-lg shadow-lg" sizes="(max-width: 575px) 320px, (min-width: 992px) 540px, 100vw" srcSet="/img/grup-club-960.webp 960w, /img/grup-club.webp 1080w" src="/img/grup-club.webp" alt={t('home.alt_cloenda')} loading="lazy" width="600" height="450" style={{ borderRadius: '24px' }} />
                    </div>
                    <div className="col-lg-6 pl-lg-5">
                        <h2 className="display-4 font-weight-bold mb-4 text-uppercase" style={{ letterSpacing: '1px' }}>{t('about.title')}</h2>
                        <p className="lead mb-4">{t('about.desc')}</p>
                        <div className="row py-2">
                            <div className="col-sm-12 mb-4">
                                <div className="d-flex align-items-start">
                                    <i className="flaticon-chess display-4 text-primary mr-3"></i>
                                    <div>
                                        <h4 className="font-weight-bold mb-2">{t('about.federated.title')}</h4>
                                        <p className="text-muted">{t('about.federated.desc')}</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <Link to="/about" className="btn btn-lg btn-primary px-5 mt-2">{t('about.btn')}</Link>
                    </div>
                </div>
            </div>
            {/* About End */}

            {/* Features Start */}
            <div className="container section-padding bg-light rounded-lg" style={{ borderRadius: '40px' }}>
                <div className="row px-3">
                    <div className="col-lg-4 mb-4 mb-lg-0">
                        <div className="value-item">
                            <i className="flaticon-strategy value-icon"></i>
                            <h3 className="mb-3">{t('features.progress.title')}</h3>
                            <p className="text-muted">{t('features.progress.desc')}</p>
                        </div>
                    </div>
                    <div className="col-lg-4 mb-4 mb-lg-0">
                        <div className="value-item">
                            <i className="flaticon-competition value-icon"></i>
                            <h3 className="mb-3">{t('features.competition.title')}</h3>
                            <p className="text-muted">{t('features.competition.desc')}</p>
                        </div>
                    </div>
                    <div className="col-lg-4">
                        <div className="value-item">
                            <i className="flaticon-study value-icon"></i>
                            <h3 className="mb-3">{t('features.training.title')}</h3>
                            <p className="text-muted">{t('features.training.desc')}</p>
                        </div>
                    </div>
                </div>
            </div>
            {/* Features End */}

            {/* Latest News Start */}
            <div className="container section-padding">
                <div className="d-flex flex-column text-center mb-5">
                    <p className="text-primary font-weight-bold text-uppercase mb-3" style={{ letterSpacing: '3px', fontSize: '0.9rem' }}>{t('news.latest_kicker')}</p>
                    <h2 className="display-4 font-weight-bold">{t('news.latest_title')}</h2>
                </div>
                <div className="row">
                    {latestNews.map(item => (
                        <NewsCard key={item.id} item={item} />
                    ))}
                </div>
                <div className="text-center mt-5">
                    <Link to="/noticies" className="btn btn-lg btn-outline-primary px-5 py-3 font-weight-bold" style={{ borderRadius: '50px' }}>
                        {t('news.view_all')}
                    </Link>
                </div>
            </div>
            {/* Latest News End */}

            {/* Schedule Start */}
            <div className="container section-padding">
                <div className="d-flex flex-column text-center mb-5">
                    <p className="text-primary font-weight-bold text-uppercase mb-3" style={{ letterSpacing: '3px', fontSize: '0.9rem' }}>{t('schedule.title')}</p>
                    <h2 className="display-4 font-weight-bold">{t('schedule.subtitle')}</h2>
                </div>
                <div className="tab-class">
                    <ul className="nav nav-pills justify-content-center mb-4">
                        <li className="nav-item">
                            <a className={`nav-link ${activeTab === 'all' ? 'active' : ''}`} onClick={(e) => { e.preventDefault(); setActiveTab('all'); }} href="#class-all">{t('schedule.tab.all')}</a>
                        </li>
                        <li className="nav-item">
                            <a className={`nav-link ${activeTab === 'beginner' ? 'active' : ''}`} onClick={(e) => { e.preventDefault(); setActiveTab('beginner'); }} href="#class-beginner">{t('schedule.tab.beginner')}</a>
                        </li>
                        <li className="nav-item">
                            <a className={`nav-link ${activeTab === 'intermediate' ? 'active' : ''}`} onClick={(e) => { e.preventDefault(); setActiveTab('intermediate'); }} href="#class-intermediate">{t('schedule.tab.intermediate')}</a>
                        </li>
                        <li className="nav-item">
                            <a className={`nav-link ${activeTab === 'advanced' ? 'active' : ''}`} onClick={(e) => { e.preventDefault(); setActiveTab('advanced'); }} href="#class-advanced">{t('schedule.tab.advanced')}</a>
                        </li>
                        <li className="nav-item">
                            <a className={`nav-link ${activeTab === 'games' ? 'active' : ''}`} onClick={(e) => { e.preventDefault(); setActiveTab('games'); }} href="#partides">{t('schedule.tab.games')}</a>
                        </li>
                    </ul>
                    <div className="tab-content">
                        <ScheduleTable activeTab={activeTab} />
                    </div>
                </div>
            </div>
            {/* Schedule End */}
        </>
    );
}
