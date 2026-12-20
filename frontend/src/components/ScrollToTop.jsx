import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

// Every time the address changes, jump to the top of the new page.
function ScrollToTop() {
    const { pathname } = useLocation();

    useEffect(() => {
        window.scrollTo(0, 0);
    }, [pathname]);

    return null;
}

export default ScrollToTop;