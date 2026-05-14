import React from 'react';
import { BrowserRouter } from 'react-router-dom';
import { OrderProvider } from './context/OrderContext';
import { AppRoutes } from './routes/AppRoutes';

function App() {
  return (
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
  );
}

export default App;
