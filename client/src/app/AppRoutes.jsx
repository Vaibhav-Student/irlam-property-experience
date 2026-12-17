import { lazy, Suspense } from 'react';
import { Navigate, Route, Routes, useLocation } from 'react-router-dom';
import ProtectedRoute from '../shared/components/ProtectedRoute';
import AdminRoute from '../shared/components/AdminRoute';

const LiveListings = lazy(() => import('../features/properties/LiveListings'));
const RequestHistory = lazy(() => import('../features/customer/RequestHistory'));
const LocalAreaInformation = lazy(() => import('../features/content/LocalAreaInformation'));
const CadisheadAreaGuide = lazy(() => import('../features/content/CadisheadAreaGuide'));
const IrlamAreaGuide = lazy(() => import('../features/content/IrlamAreaGuide'));
const PublishedContent = lazy(() => import('../features/content/PublishedContent'));
const Records = lazy(() => import('../features/admin/Records'));
const AboutUs = lazy(() => import('../features/content/AboutUs'));
const HomePage = lazy(() => import('../features/content/HomePage'));
const CustomerLogin = lazy(() => import('../features/auth/CustomerLogin'));
const CustomerRegistration = lazy(() => import('../features/auth/CustomerRegistration'));
const OtpVerification = lazy(() => import('../features/auth/OtpVerification'));
const ForgotPassword = lazy(() => import('../features/auth/ForgotPassword'));
const ResetPassword = lazy(() => import('../features/auth/ResetPassword'));
const AccountSettings = lazy(() => import('../features/customer/AccountSettings'));
const AddBlogArticle = lazy(() => import('../features/admin/AddBlogArticle'));
const AddNewProperty = lazy(() => import('../features/admin/AddNewProperty'));
const AdminCustomerProfile = lazy(() => import('../features/admin/AdminCustomerProfile'));
const AdminEnquiryDetails = lazy(() => import('../features/admin/AdminEnquiryDetails'));
const AdminLandlordProfile = lazy(() => import('../features/admin/AdminLandlordProfile'));
const AdminPropertyDetails = lazy(() => import('../features/admin/AdminPropertyDetails'));
const AdminSettings = lazy(() => import('../features/admin/AdminSettings'));
const AdminTenantProfile = lazy(() => import('../features/admin/AdminTenantProfile'));
const AdminViewingDetails = lazy(() => import('../features/admin/AdminViewingDetails'));
const AdminViewingRequests = lazy(() => import('../features/admin/AdminViewingRequests'));
const AgencyAdminDashboard = lazy(() => import('../features/admin/AgencyAdminDashboard'));
const AllEnquiries = lazy(() => import('../features/admin/AllEnquiries'));
const AllProperties = lazy(() => import('../features/admin/AllProperties'));
const AreaGuidesManagement = lazy(() => import('../features/admin/AreaGuidesManagement'));
const BlogManagement = lazy(() => import('../features/admin/BlogManagement'));
const BookAViewing = lazy(() => import('../features/bookings/BookAViewing'));
const BuyerServices = lazy(() => import('../features/bookings/BuyerServices'));
const CompareProperties = lazy(() => import('../features/properties/CompareProperties'));
const ContactUs = lazy(() => import('../features/bookings/ContactUs'));
const CookieConsentManagement = lazy(() => import('../features/content/CookieConsentManagement'));
const CustomerDashboard = lazy(() => import('../features/customer/CustomerDashboard'));
const CustomerManagement = lazy(() => import('../features/admin/CustomerManagement'));
const CustomerProfile = lazy(() => import('../features/customer/CustomerProfile'));
const EditBlogArticle = lazy(() => import('../features/admin/EditBlogArticle'));
const EditProperty = lazy(() => import('../features/admin/EditProperty'));
const FaqsManagement = lazy(() => import('../features/admin/FaqsManagement'));
const HomepageContentManagement = lazy(() => import('../features/admin/HomepageContentManagement'));
const LandlordManagement = lazy(() => import('../features/admin/LandlordManagement'));
const LandlordServices = lazy(() => import('../features/bookings/LandlordServices'));
const LegalPagesManagement = lazy(() => import('../features/admin/LegalPagesManagement'));
const LetYourProperty = lazy(() => import('../features/bookings/LetYourProperty'));
const MortgageFinancialServicesEnquiry = lazy(() => import('../features/bookings/MortgageFinancialServicesEnquiry'));
const MySavedProperties = lazy(() => import('../features/customer/MySavedProperties'));
const NearbyLocations = lazy(() => import('../features/properties/NearbyLocations'));
const PrivacyPolicy = lazy(() => import('../features/content/PrivacyPolicy'));
const PropertyCategories = lazy(() => import('../features/admin/PropertyCategories'));
const PropertyDetails = lazy(() => import('../features/properties/PropertyDetails'));
const PropertyImageGallery = lazy(() => import('../features/properties/PropertyImageGallery'));
const PropertyMapView = lazy(() => import('../features/properties/PropertyMapView'));
const PropertyValuationRequest = lazy(() => import('../features/bookings/PropertyValuationRequest'));
const ReportsAndAnalytics = lazy(() => import('../features/admin/ReportsAndAnalytics'));
const SellYourProperty = lazy(() => import('../features/bookings/SellYourProperty'));
const SellerServices = lazy(() => import('../features/bookings/SellerServices'));
const TenantManagement = lazy(() => import('../features/admin/TenantManagement'));
const TenantServices = lazy(() => import('../features/bookings/TenantServices'));
const TermsConditions = lazy(() => import('../features/content/TermsConditions'));
const TestimonialsManagement = lazy(() => import('../features/admin/TestimonialsManagement'));
const ValuationProcessingScreen = lazy(() => import('../features/admin/ValuationProcessingScreen'));
const ValuationRequestDetails = lazy(() => import('../features/admin/ValuationRequestDetails'));
const ValuationRequestsList = lazy(() => import('../features/admin/ValuationRequestsList'));
const ViewingCalendar = lazy(() => import('../features/admin/ViewingCalendar'));
const ViewingRequestConfirmed = lazy(() => import('../features/bookings/ViewingRequestConfirmed'));

export default function AppRoutes() {
  const location = useLocation();
  return (
    <Suspense fallback={<p role="status">Loading…</p>}>
      <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/login" element={<CustomerLogin />} />
      <Route path="/register" element={<CustomerRegistration />} />
      <Route path="/verify-otp" element={<OtpVerification />} />
      <Route path="/forgot-password" element={<ForgotPassword />} />
      <Route path="/reset-password" element={<ResetPassword />} />
      <Route path="/account-settings" element={<ProtectedRoute><AccountSettings /></ProtectedRoute>} />
      <Route path="/add-blog-article" element={<AdminRoute><AddBlogArticle /></AdminRoute>} />
      <Route path="/add-new-property" element={<AdminRoute><AddNewProperty /></AdminRoute>} />
      <Route path="/admin-customer-profile" element={<AdminRoute><AdminCustomerProfile /></AdminRoute>} />
      <Route path="/admin-enquiry-details" element={<AdminRoute><AdminEnquiryDetails /></AdminRoute>} />
      <Route path="/admin-landlord-profile" element={<AdminRoute><AdminLandlordProfile /></AdminRoute>} />
      <Route path="/admin-property-details" element={<AdminRoute><AdminPropertyDetails /></AdminRoute>} />
      <Route path="/admin-settings" element={<AdminRoute><AdminSettings /></AdminRoute>} />
      <Route path="/admin-tenant-profile" element={<AdminRoute><AdminTenantProfile /></AdminRoute>} />
      <Route path="/admin-viewing-details" element={<AdminRoute><AdminViewingDetails /></AdminRoute>} />
      <Route path="/admin-viewing-requests" element={<AdminRoute><AdminViewingRequests /></AdminRoute>} />
      <Route path="/advanced-property-search" element={<LiveListings />} />
      <Route path="/agency-admin-dashboard" element={<AdminRoute><AgencyAdminDashboard /></AdminRoute>} />
      <Route path="/all-enquiries" element={<AdminRoute><AllEnquiries /></AdminRoute>} />
      <Route path="/all-properties" element={<AdminRoute><AllProperties /></AdminRoute>} />
      <Route path="/area-guides-management" element={<AdminRoute><AreaGuidesManagement /></AdminRoute>} />
      <Route path="/blog-article-details" element={<PublishedContent type="blog" title="Article" />} />
      <Route path="/blog-articles" element={<PublishedContent type="blog" title="Articles" />} />
      <Route path="/blog-management" element={<AdminRoute><BlogManagement /></AdminRoute>} />
      <Route path="/book-a-viewing" element={<BookAViewing />} />
      <Route path="/buyer-services" element={<BuyerServices />} />
      <Route path="/cadishead-area-guide" element={<CadisheadAreaGuide />} />
      <Route path="/commercial-properties-for-sale" element={<LiveListings listingType="commercial-sale" />} />
      <Route path="/commercial-properties-to-rent" element={<LiveListings listingType="commercial-rent" />} />
      <Route path="/compare-properties" element={<CompareProperties />} />
      <Route path="/contact-us" element={<ContactUs />} />
      <Route path="/cookie-consent-management" element={<CookieConsentManagement />} />
      <Route path="/customer-dashboard" element={<ProtectedRoute><CustomerDashboard /></ProtectedRoute>} />
      <Route path="/customer-management" element={<AdminRoute><CustomerManagement /></AdminRoute>} />
      <Route path="/customer-profile" element={<ProtectedRoute><CustomerProfile /></ProtectedRoute>} />
      <Route path="/customer-testimonials" element={<PublishedContent type="testimonial" title="Customer testimonials" />} />
      <Route path="/edit-blog-article" element={<AdminRoute><EditBlogArticle /></AdminRoute>} />
      <Route path="/admin-accounts" element={<AdminRoute><Records kind="admins" /></AdminRoute>} />
      <Route path="/team-management" element={<AdminRoute><Records kind="team" /></AdminRoute>} />
      <Route path="/edit-property" element={<AdminRoute><Navigate to="/all-properties" replace /></AdminRoute>} />
      <Route path="/edit-property/:id" element={<AdminRoute><EditProperty /></AdminRoute>} />
      <Route path="/enquiry-details" element={<ProtectedRoute><RequestHistory key={location.pathname + location.search} type="enquiries" /></ProtectedRoute>} />
      <Route path="/enquiry-history" element={<ProtectedRoute><RequestHistory key={location.pathname + location.search} type="enquiries" /></ProtectedRoute>} />
      <Route path="/faqs-management" element={<AdminRoute><FaqsManagement /></AdminRoute>} />
      <Route path="/frequently-asked-questions" element={<PublishedContent type="faq" title="Frequently asked questions" />} />
      <Route path="/homepage-content-management" element={<AdminRoute><HomepageContentManagement /></AdminRoute>} />
      <Route path="/local-area-information" element={<LocalAreaInformation />} />
      <Route path="/irlam-area-guide" element={<IrlamAreaGuide />} />
      <Route path="/landlord-management" element={<AdminRoute><LandlordManagement /></AdminRoute>} />
      <Route path="/landlord-services" element={<LandlordServices />} />
      <Route path="/legal-pages-management" element={<AdminRoute><LegalPagesManagement /></AdminRoute>} />
      <Route path="/let-your-property" element={<LetYourProperty />} />
      <Route path="/mortgage-financial-services-enquiry" element={<MortgageFinancialServicesEnquiry />} />
      <Route path="/my-saved-properties" element={<ProtectedRoute><MySavedProperties /></ProtectedRoute>} />
      <Route path="/nearby-locations" element={<NearbyLocations />} />
      <Route path="/privacy-policy" element={<PublishedContent legal="privacyPolicy" title="Privacy policy" fallback={<PrivacyPolicy />} />} />
      <Route path="/property-categories" element={<AdminRoute><PropertyCategories /></AdminRoute>} />
      <Route path="/property-details" element={<PropertyDetails />} />
      <Route path="/property-image-gallery" element={<PropertyImageGallery />} />
      <Route path="/property-map-view" element={<PropertyMapView />} />
      <Route path="/property-valuation-request" element={<PropertyValuationRequest />} />
      <Route path="/reports-and-analytics" element={<AdminRoute><ReportsAndAnalytics /></AdminRoute>} />
      <Route path="/residential-properties-for-sale" element={<LiveListings listingType="residential-sale" />} />
      <Route path="/residential-properties-to-rent" element={<LiveListings listingType="residential-rent" />} />
      <Route path="/sell-your-property" element={<SellYourProperty />} />
      <Route path="/seller-services" element={<SellerServices />} />
      <Route path="/tenant-management" element={<AdminRoute><TenantManagement /></AdminRoute>} />
      <Route path="/tenant-services" element={<TenantServices />} />
      <Route path="/terms-conditions" element={<PublishedContent legal="termsConditions" title="Terms and conditions" fallback={<TermsConditions />} />} />
      <Route path="/testimonials-management" element={<AdminRoute><TestimonialsManagement /></AdminRoute>} />
      <Route path="/valuation-processing-screen" element={<AdminRoute><ValuationProcessingScreen /></AdminRoute>} />
      <Route path="/valuation-request-details" element={<AdminRoute><ValuationRequestDetails /></AdminRoute>} />
      <Route path="/valuation-requests-list" element={<AdminRoute><ValuationRequestsList /></AdminRoute>} />
      <Route path="/viewing-calendar" element={<AdminRoute><ViewingCalendar /></AdminRoute>} />
      <Route path="/viewing-request-confirmed" element={<ViewingRequestConfirmed />} />
      <Route path="/viewing-request-details" element={<ProtectedRoute><RequestHistory key={location.pathname + location.search} type="viewings" /></ProtectedRoute>} />
      <Route path="/viewing-request-tracking" element={<ProtectedRoute><RequestHistory key={location.pathname + location.search} type="viewings" /></ProtectedRoute>} />
      <Route path="/property/:id" element={<PropertyDetails />} />
      <Route path="/my-valuations" element={<ProtectedRoute><RequestHistory key={location.pathname + location.search} type="valuations" /></ProtectedRoute>} />
      <Route path="/about-us" element={<AboutUs />} />
      <Route path="/our-team" element={<PublishedContent type="team" title="Our team" />} />
      <Route path="/area-guides" element={<PublishedContent type="area-guide" title="Area guides" />} />
      <Route path="/listings" element={<LiveListings />} />
      <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Suspense>
  );
}
