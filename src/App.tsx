import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { Layout } from './components/Layout';
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { DoctorPage } from './pages/DoctorPage';
import { ProceduresPage } from './pages/ProceduresPage';
import { FuePage } from './pages/FuePage';
import { FutPage } from './pages/FutPage';
import { CostPage } from './pages/CostPage';
import { EmiPage } from './pages/EmiPage';
import { LaserPage } from './pages/LaserPage';
import { SkincarePage } from './pages/SkincarePage';
import { ResultPage } from './pages/ResultPage';
import { VideoGalleryPage } from './pages/VideoGalleryPage';
import { TestimonialsPage } from './pages/TestimonialsPage';
import { FaqPage } from './pages/FaqPage';
import { MedicalTourismPage } from './pages/MedicalTourismPage';
import { OffersPage } from './pages/OffersPage';
import { NewsPage } from './pages/NewsPage';
import { BlogsPage } from './pages/BlogsPage';
import { ContactPage } from './pages/ContactPage';

export function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/doctor" element={<DoctorPage />} />
          <Route path="/procedures" element={<ProceduresPage />} />
          <Route path="/fue" element={<FuePage />} />
          <Route path="/fut" element={<FutPage />} />
          <Route path="/cost" element={<CostPage />} />
          <Route path="/hair-transplant-emi" element={<EmiPage />} />
          <Route path="/laser" element={<LaserPage />} />
          <Route path="/skincare" element={<SkincarePage />} />
          <Route path="/result" element={<ResultPage />} />
          <Route path="/videogallery" element={<VideoGalleryPage />} />
          <Route path="/testimonials" element={<TestimonialsPage />} />
          <Route path="/faq" element={<FaqPage />} />
          <Route path="/medicaltourism" element={<MedicalTourismPage />} />
          <Route path="/offers" element={<OffersPage />} />
          <Route path="/news" element={<NewsPage />} />
          <Route path="/blogs" element={<BlogsPage />} />
          <Route path="/contact" element={<ContactPage />} />

          {/* Legacy .aspx URL redirects */}
          <Route path="/index.aspx" element={<Navigate to="/" replace />} />
          <Route path="/about.aspx" element={<Navigate to="/about" replace />} />
          <Route path="/doctor.aspx" element={<Navigate to="/doctor" replace />} />
          <Route path="/procedures.aspx" element={<Navigate to="/procedures" replace />} />
          <Route path="/fue.aspx" element={<Navigate to="/fue" replace />} />
          <Route path="/fut.aspx" element={<Navigate to="/fut" replace />} />
          <Route path="/cost.aspx" element={<Navigate to="/cost" replace />} />
          <Route path="/hair-transplant-emi.aspx" element={<Navigate to="/hair-transplant-emi" replace />} />
          <Route path="/laser.aspx" element={<Navigate to="/laser" replace />} />
          <Route path="/skincare.aspx" element={<Navigate to="/skincare" replace />} />
          <Route path="/result.aspx" element={<Navigate to="/result" replace />} />
          <Route path="/videogallery.aspx" element={<Navigate to="/videogallery" replace />} />
          <Route path="/testimonials.aspx" element={<Navigate to="/testimonials" replace />} />
          <Route path="/faq.aspx" element={<Navigate to="/faq" replace />} />
          <Route path="/medicaltourism.aspx" element={<Navigate to="/medicaltourism" replace />} />
          <Route path="/offers.aspx" element={<Navigate to="/offers" replace />} />
          <Route path="/news.aspx" element={<Navigate to="/news" replace />} />
          <Route path="/blogs.aspx" element={<Navigate to="/blogs" replace />} />
          <Route path="/contact.aspx" element={<Navigate to="/contact" replace />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
