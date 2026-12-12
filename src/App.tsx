import { useEffect } from 'react';
import { Footer, Nav, WaFloat } from './components';
import { Router, usePath } from './lib/router';
import { allRoutes } from './routes';
import {
  AboutPage, BlogPage, BuildersPage, ContactPage, Home, NotFound, PostPage, ProjectPage, ProjectsPage, ServicePage, ServicesPage, StyleTestPage, WorkshopPage
} from './pages';

function Page() {
  const { path } = usePath();
  useEffect(() => {
    const r = allRoutes().find(x => x.path === path);
    if (r) document.title = r.title;
  }, [path]);
  const seg = path.split('/').filter(Boolean);
  switch (seg[0]) {
    case undefined: return <Home />;
    case 'servicios': return seg[1] ? <ServicePage slug={seg[1]} /> : <ServicesPage />;
    case 'proyectos': return seg[1] ? <ProjectPage slug={seg[1]} /> : <ProjectsPage />;
    case 'constructoras': return <BuildersPage />;
    case 'taller': return <WorkshopPage />;
    case 'nosotros': return <AboutPage />;
    case 'test-de-estilo': return <StyleTestPage />;
    case 'blog': return seg[1] ? <PostPage slug={seg[1]} /> : <BlogPage />;
    case 'contacto': return <ContactPage />;
    default: return <NotFound />;
  }
}

export default function App({ path }: { path: string }) {
  return (
    <Router initial={path}>
      <Nav />
      <main id="contenido" key={path}>
        <Page />
      </main>
      <Footer />
      <WaFloat />
    </Router>
  );
}
