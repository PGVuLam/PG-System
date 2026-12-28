import { RouterProvider } from 'react-router-dom';
import { AuthProvider } from './app/providers/AuthProvider';
import { DataProvider } from './app/providers/DataProvider';
import { ToastProvider } from './app/providers/ToastProvider';
import { router } from './app/router';

export default function App() {
  return (
    <ToastProvider>
      <AuthProvider>
        <DataProvider>
          <RouterProvider router={router} />
        </DataProvider>
      </AuthProvider>
    </ToastProvider>
  );
}
