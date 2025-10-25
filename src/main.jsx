import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css';
import "swiper/css";
import "aos/dist/aos.css";
import "@smastrom/react-rating/style.css";
import "react-tooltip/dist/react-tooltip.css";
import AuthProvider from './providers/AuthProvider'
import { ToastContainer } from 'react-toastify';
import { RouterProvider } from 'react-router';
import router from './routes/router';

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <ToastContainer />
    <AuthProvider>
      <RouterProvider router={router} />
    </AuthProvider>
  </StrictMode>
);
