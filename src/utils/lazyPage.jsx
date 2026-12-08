import { lazy, useState } from 'react';

// Like React.lazy, but the page can be downloaded before the first render (Page.preload()).
// A preloaded page renders at once, without the Suspense loader replacing the prerendered HTML.
export function lazyPage(load) {
    let Loaded;
    const remember = () => load().then((module) => {
        Loaded = module.default;
        return module;
    });
    const Lazy = lazy(remember);

    function Page(props) {
        // Fixed per mount: switching component type later would remount the page
        const [Component] = useState(() => Loaded || Lazy);
        return <Component {...props} />;
    }
    Page.preload = remember;
    return Page;
}
