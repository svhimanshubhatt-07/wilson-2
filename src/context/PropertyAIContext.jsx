import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import {
  ALL_INITIAL_LISTINGS,
  INITIAL_PROPERTIES,
  INITIAL_CONTACTS,
  INITIAL_KEYWORDS,
  INITIAL_EXTRACTION_REVIEWS,
  INITIAL_DUPLICATE_REVIEWS,
  INITIAL_MERGE_LOGS,
  INITIAL_SOURCE_HEALTH,
  INITIAL_SOURCE_CONFIG,
  INITIAL_USERS,
  INITIAL_NOTES,
  INITIAL_ACTIVITY_LOGS,
} from '../data';
import { TODAY_IST, getNowISTTimestamp } from '../utils/formatters';

const PropertyAIContext = createContext(null);

const LS_KEYS = {
  SAVED_LISTINGS: 'property_ai_saved_listings_v1',
  SAVED_PROPERTIES: 'property_ai_saved_properties_v1',
  VIEWED_LISTINGS: 'property_ai_viewed_listings_v1',
  KEYWORDS: 'property_ai_keywords_v1',
};

function loadFromLS(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

export function PropertyAIProvider({ children }) {
  const [listings, setListings] = useState(() => {
    const savedIds = loadFromLS(LS_KEYS.SAVED_LISTINGS, null);
    const viewedIds = loadFromLS(LS_KEYS.VIEWED_LISTINGS, null);
    return ALL_INITIAL_LISTINGS.map((item) => ({
      ...item,
      isSaved: savedIds ? savedIds.includes(item.id) : item.isSaved,
      isViewed: viewedIds ? viewedIds.includes(item.id) : item.isViewed,
      savedDate: (savedIds ? savedIds.includes(item.id) : item.isSaved) ? TODAY_IST : null,
    }));
  });

  const [properties, setProperties] = useState(() => {
    const savedPropIds = loadFromLS(LS_KEYS.SAVED_PROPERTIES, null);
    return INITIAL_PROPERTIES.map((p) => ({
      ...p,
      isSaved: savedPropIds ? savedPropIds.includes(p.id) : p.isSaved,
      savedDate: (savedPropIds ? savedPropIds.includes(p.id) : p.isSaved) ? TODAY_IST : null,
    }));
  });

  const [contacts] = useState(INITIAL_CONTACTS);
  const [keywords, setKeywords] = useState(() => loadFromLS(LS_KEYS.KEYWORDS, INITIAL_KEYWORDS));
  const [extractionReviews, setExtractionReviews] = useState(INITIAL_EXTRACTION_REVIEWS);
  const [duplicateReviews, setDuplicateReviews] = useState(INITIAL_DUPLICATE_REVIEWS);
  const [mergeLogs, setMergeLogs] = useState(INITIAL_MERGE_LOGS);
  const [sourceHealth, setSourceHealth] = useState(INITIAL_SOURCE_HEALTH);
  const [sourceConfig, setSourceConfig] = useState(INITIAL_SOURCE_CONFIG);
  const [users, setUsers] = useState(INITIAL_USERS);
  const [notes, setNotes] = useState(INITIAL_NOTES);
  const [activityLogs, setActivityLogs] = useState(INITIAL_ACTIVITY_LOGS);

  const [globalSearch, setGlobalSearch] = useState('');
  const [refreshCount, setRefreshCount] = useState(0);
  const [toastMessage, setToastMessage] = useState('');

  // Persist saved & viewed IDs and keywords to localStorage
  useEffect(() => {
    try {
      localStorage.setItem(LS_KEYS.SAVED_LISTINGS, JSON.stringify(listings.filter((l) => l.isSaved).map((l) => l.id)));
      localStorage.setItem(LS_KEYS.VIEWED_LISTINGS, JSON.stringify(listings.filter((l) => l.isViewed).map((l) => l.id)));
    } catch {
      // ignore storage errors
    }
  }, [listings]);

  useEffect(() => {
    try {
      localStorage.setItem(LS_KEYS.SAVED_PROPERTIES, JSON.stringify(properties.filter((p) => p.isSaved).map((p) => p.id)));
    } catch {
      // ignore
    }
  }, [properties]);

  useEffect(() => {
    try {
      localStorage.setItem(LS_KEYS.KEYWORDS, JSON.stringify(keywords));
    } catch {
      // ignore
    }
  }, [keywords]);

  const showToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage((prev) => (prev === msg ? '' : prev));
    }, 3200);
  };

  const logActivity = (activity, targetRecord, status = 'Completed', performedBy = 'Vikramaditya Rao') => {
    setActivityLogs((prev) => [
      {
        id: `ACT-${Date.now().toString().slice(-5)}`,
        activity,
        performedBy,
        targetRecord,
        timestamp: getNowISTTimestamp(),
        status,
      },
      ...prev,
    ]);
  };

  const toggleSaveListing = (listingId) => {
    setListings((prev) =>
      prev.map((l) =>
        l.id === listingId
          ? { ...l, isSaved: !l.isSaved, savedDate: !l.isSaved ? TODAY_IST : null }
          : l
      )
    );
  };

  const toggleSaveProperty = (propertyId) => {
    setProperties((prev) =>
      prev.map((p) =>
        p.id === propertyId
          ? { ...p, isSaved: !p.isSaved, savedDate: !p.isSaved ? TODAY_IST : null }
          : p
      )
    );
  };

  const markListingViewed = (listingId) => {
    setListings((prev) =>
      prev.map((l) => (l.id === listingId && !l.isViewed ? { ...l, isViewed: true } : l))
    );
  };

  const addListing = (newListing) => {
    setListings((prev) => [newListing, ...prev]);
    logActivity('Listing capture', `${newListing.id} (${newListing.title})`, 'Success', 'Field Operator (Demo)');
    showToast(`Added demonstration listing: ${newListing.title}`);
  };

  const addNote = (targetType, targetId, text) => {
    if (!text.trim()) return;
    const entry = {
      id: `NOTE-${Date.now().toString().slice(-4)}`,
      targetType,
      targetId,
      author: 'Vikramaditya Rao',
      text: text.trim(),
      date: getNowISTTimestamp(),
    };
    setNotes((prev) => [entry, ...prev]);
    logActivity('Property correction', `Note added on ${targetId}`, 'Saved');
  };

  const triggerLocalRefresh = () => {
    setRefreshCount((c) => c + 1);
    showToast('Display refreshed from local demonstration datasets.');
  };

  const stats = useMemo(() => {
    const totalListings = listings.length;
    const fetchedToday = listings.filter((l) => l.capturedDate === TODAY_IST).length;
    const newUnviewed = listings.filter((l) => !l.isViewed).length;
    const savedListingsCount = listings.filter((l) => l.isSaved).length;
    const savedPropertiesCount = properties.filter((p) => p.isSaved).length;
    const pendingReviews = extractionReviews.filter((r) => r.status === 'Pending').length;
    const possibleDuplicates = duplicateReviews.filter((d) => d.status === 'Pending').length;

    return {
      totalListings,
      fetchedToday,
      newUnviewed,
      savedTotal: savedListingsCount + savedPropertiesCount,
      savedListingsCount,
      savedPropertiesCount,
      uniqueProperties: properties.length,
      totalContacts: contacts.length,
      pendingReviews,
      possibleDuplicates,
    };
  }, [listings, properties, contacts, extractionReviews, duplicateReviews]);

  const value = {
    listings,
    setListings,
    properties,
    setProperties,
    contacts,
    keywords,
    setKeywords,
    extractionReviews,
    setExtractionReviews,
    duplicateReviews,
    setDuplicateReviews,
    mergeLogs,
    setMergeLogs,
    sourceHealth,
    setSourceHealth,
    sourceConfig,
    setSourceConfig,
    users,
    setUsers,
    notes,
    addNote,
    activityLogs,
    logActivity,
    globalSearch,
    setGlobalSearch,
    refreshCount,
    triggerLocalRefresh,
    toggleSaveListing,
    toggleSaveProperty,
    markListingViewed,
    addListing,
    stats,
    toastMessage,
    showToast,
  };

  return <PropertyAIContext.Provider value={value}>{children}</PropertyAIContext.Provider>;
}

export function usePropertyAI() {
  const ctx = useContext(PropertyAIContext);
  if (!ctx) throw new Error('usePropertyAI must be used within PropertyAIProvider');
  return ctx;
}
