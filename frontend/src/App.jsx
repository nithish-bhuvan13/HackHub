import { Routes, Route } from 'react-router-dom';
import Layout from './components/Layout.jsx';
import Home from './pages/Home.jsx';
import Placeholder from './pages/Placeholder.jsx';
import EventPage from './pages/EventPage.jsx';
import Auth from './pages/Auth.jsx';

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="events/:slug" element={<EventPage />} />
        <Route path="organize" element={<Placeholder title="Organize Hackathon" />} />
        <Route path="about" element={<Placeholder title="About us" />} />
        <Route path="contact" element={<Placeholder title="Contact" />} />
        <Route path="faqs" element={<Placeholder title="FAQs" />} />
        <Route path="terms" element={<Placeholder title="Terms and Conditions" />} />
        <Route path="forgot-password" element={<Placeholder title="Reset password" />} />
      </Route>
      <Route path="login" element={<Auth mode="login" />} />
      <Route path="signup" element={<Auth mode="signup" />} />
    </Routes>
  );
}
