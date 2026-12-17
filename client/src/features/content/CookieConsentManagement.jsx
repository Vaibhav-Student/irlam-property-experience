import { useEffect } from 'react';
import CookiePreferences from '../../shared/components/CookiePreferences';
import CustomerSidebar from '../../shared/components/CustomerSidebar';

export default function CookieConsentManagement() {
  useEffect(() => {
    document.title = 'Cookie Preferences - Irlam Local Property Experience';
  }, []);

  return <div className="customer-root min-h-screen flex">
    <CustomerSidebar />
    <main className="customer-main flex-1 min-w-0 bg-light-surface-subtle px-4 py-16">
      <CookiePreferences />
    </main>
  </div>;
}
