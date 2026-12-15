import React from 'react';
import { BrowserRouter } from 'react-router-dom';
import { PropertyAIProvider } from './context/PropertyAIContext';
import DashboardLayout from './components/layout/DashboardLayout';
import AppRoutes from './routes/AppRoutes';

export default function App() {
  return (
    <BrowserRouter>
      <PropertyAIProvider>
        <DashboardLayout>
          <AppRoutes />
        </DashboardLayout>
      </PropertyAIProvider>
    </BrowserRouter>
  );
}
