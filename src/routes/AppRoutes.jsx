import { Routes, Route } from 'react-router';
import MainLayout from '../Mainlayouts/MainLayout.jsx';
import Home from '../pages/Home/Home.jsx';
import About from '../pages/About/About.jsx';
import Services from '../pages/Services/Services.jsx';
import Doctors from '../pages/Doctors/Doctors.jsx';
import DoctorDetails from '../pages/Doctors/DoctorDetails.jsx';
import Appointment from '../pages/Appointment/Appointment.jsx';
import Blog from '../pages/Blog/Blog.jsx';
import BlogDetails from '../pages/Blog/BlogDetails.jsx';
import Contact from '../pages/Contact/Contact.jsx';
import Testimonials from '../pages/Testimonials/Testimonials.jsx';
import NotFound from '../pages/NotFound/NotFound.jsx';

export default function AppRoutes() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route index element={<Home />} />
        <Route path="about" element={<About />} />
        <Route path="services" element={<Services />} />
        <Route path="doctors" element={<Doctors />} />
        <Route path="doctors/:id" element={<DoctorDetails />} />
        <Route path="appointment" element={<Appointment />} />
        <Route path="blog" element={<Blog />} />
        <Route path="blog/:id" element={<BlogDetails />} />
        <Route path="contact" element={<Contact />} />
        <Route path="testimonials" element={<Testimonials />} />
        <Route path="*" element={<NotFound />} />
      </Route>
     
    </Routes>
  );
}
