import React, { Suspense, lazy } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';

const DashboardPage = lazy(() => import('../pages/Dashboard/DashboardPage'));
const AllListingsPage = lazy(() => import('../pages/AllListings/AllListingsPage'));
const SavedPropertiesPage = lazy(() => import('../pages/SavedProperties/SavedPropertiesPage'));

const GoogleAdsPage = lazy(() => import('../pages/GoogleAds/GoogleAdsPage'));
const GoogleBusinessPage = lazy(() => import('../pages/GoogleBusiness/GoogleBusinessPage'));
const MetaAdsPage = lazy(() => import('../pages/MetaAds/MetaAdsPage'));
const FacebookListingsPage = lazy(() => import('../pages/FacebookListings/FacebookListingsPage'));
const WhatsAppGroupsPage = lazy(() => import('../pages/WhatsAppGroups/WhatsAppGroupsPage'));
const TelegramGroupsPage = lazy(() => import('../pages/TelegramGroups/TelegramGroupsPage'));
const NewspaperClassifiedsPage = lazy(() => import('../pages/NewspaperClassifieds/NewspaperClassifiedsPage'));
const PropertyPortalsPage = lazy(() => import('../pages/PropertyPortals/PropertyPortalsPage'));
const AuthoritySchemesPage = lazy(() => import('../pages/AuthoritySchemes/AuthoritySchemesPage'));
const OfflineListingsPage = lazy(() => import('../pages/OfflineListings/OfflineListingsPage'));

const PropertiesPage = lazy(() => import('../pages/Properties/PropertiesPage'));
const ContactsPage = lazy(() => import('../pages/Contacts/ContactsPage'));
const ReviewListingsPage = lazy(() => import('../pages/ReviewListings/ReviewListingsPage'));
const DuplicatePropertiesPage = lazy(() => import('../pages/DuplicateProperties/DuplicatePropertiesPage'));

const SourceHealthPage = lazy(() => import('../pages/SourceHealth/SourceHealthPage'));
const SourcesGroupsPage = lazy(() => import('../pages/SourcesGroups/SourcesGroupsPage'));
const UsersPage = lazy(() => import('../pages/Users/UsersPage'));
const ActivityLogsPage = lazy(() => import('../pages/ActivityLogs/ActivityLogsPage'));

function PageFallback() {
  return (
    <div className="bg-white border border-[#DCE3E8] p-8 text-center text-[13px] text-[#64748B]">
      Loading view...
    </div>
  );
}

export default function AppRoutes() {
  return (
    <Suspense fallback={<PageFallback />}>
      <Routes>
        <Route path="/" element={<Navigate to="/dashboard" replace />} />
        <Route path="/dashboard" element={<DashboardPage />} />
        <Route path="/listings" element={<AllListingsPage />} />
        <Route path="/saved-properties" element={<SavedPropertiesPage />} />

        <Route path="/google-ads" element={<GoogleAdsPage />} />
        <Route path="/google-business" element={<GoogleBusinessPage />} />
        <Route path="/meta-ads" element={<MetaAdsPage />} />
        <Route path="/facebook-listings" element={<FacebookListingsPage />} />
        <Route path="/whatsapp-groups" element={<WhatsAppGroupsPage />} />
        <Route path="/telegram-groups" element={<TelegramGroupsPage />} />
        <Route path="/newspaper-classifieds" element={<NewspaperClassifiedsPage />} />
        <Route path="/property-portals" element={<PropertyPortalsPage />} />
        <Route path="/authority-schemes" element={<AuthoritySchemesPage />} />
        <Route path="/offline-listings" element={<OfflineListingsPage />} />

        <Route path="/properties" element={<PropertiesPage />} />
        <Route path="/contacts" element={<ContactsPage />} />
        <Route path="/review-listings" element={<ReviewListingsPage />} />
        <Route path="/duplicate-properties" element={<DuplicatePropertiesPage />} />

        <Route path="/source-health" element={<SourceHealthPage />} />
        <Route path="/sources-groups" element={<SourcesGroupsPage />} />
        <Route path="/users" element={<UsersPage />} />
        <Route path="/activity-logs" element={<ActivityLogsPage />} />

        <Route path="*" element={<Navigate to="/dashboard" replace />} />
      </Routes>
    </Suspense>
  );
}
