import React from 'react';
import { BrowserRouter } from 'react-router-dom';
import { OrderProvider } from './context/OrderContext';
import { AuthProvider } from './context/AuthContext';
import { AppRoutes } from './routes/AppRoutes';

function App() {
  return (
    <AuthProvider>
      <OrderProvider>
        <BrowserRouter>
          <div className="min-h-screen bg-gray-50 text-gray-900 font-sans antialiased">
            {/* Main Content Area */}
            <main>
              <AppRoutes />
            </main>
          </div>
        </BrowserRouter>
      </OrderProvider>
    </AuthProvider>
  );
}

export default App;
