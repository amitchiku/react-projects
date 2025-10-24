import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import Layout from './layout.jsx';
import Home from './component/home/home.jsx';
import About from './component/about/About.jsx';
import Contact from './component/contact/Contact.jsx';
import Terms from './component/terms/terms.jsx';
import Privacypolicy from './component/privacy/privacy.jsx';
import Services from './component/service/service.jsx';
import Projects from './component/project/project.jsx';

const router = createBrowserRouter([
  {
    path: '/',
    element: <Layout />,
    children: [
      {
        path: '',
        element: <Home />,
      },
      {
        path: 'about',
        element: <About />,
      },
      {
        path: 'contact',
        element: <Contact />,
      },
      {
        path:'terms',
        element: <Terms />,

      },
      {
        path:'privacy policy',
        element: <Privacypolicy />,
      },
      {
        path:'services',
        element: <Services />
      },
      { 
        path:'project',
        element: <Projects />
      },
    ],
  },
]);

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>
);
