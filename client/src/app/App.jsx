import ConsentProvider from '../shared/context/ConsentProvider';
import { BrowserRouter } from 'react-router-dom';
import { AuthProvider } from '../shared/context/AuthContext';
import AppRoutes from './AppRoutes';

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <ConsentProvider>
          <AppRoutes />
        </ConsentProvider>
      </AuthProvider>
    </BrowserRouter>
  );
}
