// src/components/layout/AppLayout.jsx
import { motion } from 'framer-motion';
import Navbar from './Navbar.jsx';
import Sidebar from './Sidebar.jsx';
import MobileNav from './MobileNav.jsx';

const AppLayout = ({ children, sidebar = true }) => {
  return (
    <div className="min-h-screen bg-[var(--color-bg-primary)] text-[var(--color-text-primary)] transition-colors duration-200">
      <Navbar />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 sm:pt-8 pb-24 lg:pb-10">
        <div className={`flex gap-6 lg:gap-8 ${sidebar ? '' : 'justify-center'}`}>
          {sidebar && <Sidebar />}
          <motion.main
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="flex-1 min-w-0"
          >
            {children}
          </motion.main>
        </div>
      </div>
      <MobileNav />
    </div>
  );
};

export default AppLayout;
