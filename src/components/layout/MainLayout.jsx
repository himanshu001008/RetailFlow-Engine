import React from 'react';
import { Outlet } from 'react-router-dom';
import Sidebar from './Sidebar';
import Topbar from './Topbar';
import { ThemeProvider } from '../../context/ThemeContext';
import { ToastProvider } from '../../context/ToastContext';
const MainLayout = () => {
    return (<ThemeProvider>
      <ToastProvider>
        <div className="app-container">
          <Sidebar />
          <main className="main-content">
            <Topbar />
            <div className="page-content">
              <Outlet />
            </div>
          </main>
        </div>
      </ToastProvider>
    </ThemeProvider>);
};
export default MainLayout;
