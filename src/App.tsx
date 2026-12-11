import {Layout} from './components/Layout';
import {LanguageProvider} from './context/LanguageContext';
import {RouterProvider, useRouter} from './context/RouterContext';
import {AboutPage} from './pages/AboutPage';
import {AcademicSupportPage} from './pages/AcademicSupportPage';
import {ContactPage} from './pages/ContactPage';
import {CourseCatalogPage} from './pages/CourseCatalogPage';
import {HomePage} from './pages/HomePage';
import {ItCoursesPage} from './pages/ItCoursesPage';
import {LanguagesPage} from './pages/LanguagesPage';
import {RegistrationPage} from './pages/RegistrationPage';
import {TrainingCoursesPage} from './pages/TrainingCoursesPage';

function PageView() {
  const {route} = useRouter();

  switch (route) {
    case 'about':
      return <AboutPage />;
    case 'languages':
      return <LanguagesPage />;
    case 'it-courses':
      return <ItCoursesPage />;
    case 'academic-support':
      return <AcademicSupportPage />;
    case 'training':
      return <TrainingCoursesPage />;
    case 'catalog':
      return <CourseCatalogPage />;
    case 'registration':
      return <RegistrationPage />;
    case 'contact':
      return <ContactPage />;
    case 'home':
    default:
      return <HomePage />;
  }
}

export default function App() {
  return (
    <LanguageProvider>
      <RouterProvider>
        <Layout>
          <PageView />
        </Layout>
      </RouterProvider>
    </LanguageProvider>
  );
}
