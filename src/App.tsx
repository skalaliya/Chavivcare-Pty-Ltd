import { useEffect, useRef } from 'react';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { FeedbackPage } from './pages/FeedbackPage';
import { HomePage } from './pages/HomePage';
import { NotFoundPage } from './pages/NotFoundPage';
import { PrivacyPage } from './pages/PrivacyPage';
import { ServicesPage } from './pages/ServicesPage';
import { RouterProvider, useRouter } from './router/RouterContext';

function PageSwitch() {
  const { pathname, hash } = useRouter();
  const previousPath = useRef(pathname);

  // Move focus to the new page so keyboard and screen reader users know it changed.
  useEffect(() => {
    if (previousPath.current === pathname) return;
    previousPath.current = pathname;
    if (!hash) document.getElementById('main-content')?.focus({ preventScroll: true });
  }, [pathname, hash]);

  switch (pathname) {
    case '/':
      return <HomePage />;
    case '/about':
      return <AboutPage />;
    case '/services':
      return <ServicesPage />;
    case '/contact':
      return <ContactPage />;
    case '/privacy':
      return <PrivacyPage />;
    case '/feedback-and-complaints':
      return <FeedbackPage />;
    default:
      return <NotFoundPage />;
  }
}

export default function App() {
  return (
    <RouterProvider>
      <div className="min-h-screen flex flex-col bg-[#FFFBF5] text-[#2A1140]">
        <Header />
        <main id="main-content" tabIndex={-1} className="flex-1 focus:outline-none">
          <PageSwitch />
        </main>
        <Footer />
      </div>
    </RouterProvider>
  );
}
