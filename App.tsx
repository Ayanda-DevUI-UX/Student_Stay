import React, { useState, useMemo } from 'react';
import { Listing, ViewState, TabState } from './types';
import { Header } from './components/Header';
import { BottomNav } from './components/BottomNav';
import { ListingCard } from './components/ListingCard';
import { ListingDetail } from './components/ListingDetail';
import { FilterModal } from './components/FilterModal';
import { Map, Ghost, Coffee, BookOpen } from 'lucide-react';

// Mock Data
const MOCK_LISTINGS: Listing[] = [
  {
    id: 1,
    title: 'Sunny Private Room near Campus',
    location: 'Riverside District',
    price: 850,
    image: 'https://picsum.photos/800/600?random=1',
    description: 'A beautiful, sun-filled room in a quiet shared house. Perfect for serious students. Includes a large study desk, ergonomic chair, and high-speed fiber internet. The kitchen is shared with two other friendly students.',
    amenities: ['Fast Wifi', 'Electricity Included', 'Furnished', 'Study Desk', 'Garden Access'],
    type: 'Private Room',
    distanceToCampus: '10 min walk',
    rating: 4.8,
    reviews: 24,
    host: { name: 'Sarah Jenkins', avatar: 'https://picsum.photos/100/100?random=1', verified: true }
  },
  {
    id: 2,
    title: 'Modern Studio Loft',
    location: 'Northgate Innovation Hub',
    price: 1200,
    image: 'https://picsum.photos/800/600?random=2',
    description: 'Stylish independent studio apartment in a secure complex. Features a kitchenette, en-suite bathroom, and private balcony. Building has a gym and laundry room.',
    amenities: ['Private Kitchen', 'Ensuite', 'Gym Access', 'Security', 'AC'],
    type: 'Studio',
    distanceToCampus: '5 min bus',
    rating: 4.9,
    reviews: 12,
    host: { name: 'Urban Living', avatar: 'https://picsum.photos/100/100?random=2', verified: true }
  },
  {
    id: 3,
    title: 'Cozy Shared Flat',
    location: 'Central Plaza',
    price: 650,
    image: 'https://picsum.photos/800/600?random=3',
    description: 'Looking for a roommate to join our cheerful 3-bedroom flat. You get the master bedroom with a view. We love board games and cooking together on weekends.',
    amenities: ['Shared Living Room', 'Wifi', 'Washing Machine', 'Balcony'],
    type: 'Shared',
    distanceToCampus: '15 min walk',
    rating: 4.5,
    reviews: 8,
    host: { name: 'Mike & Dave', avatar: 'https://picsum.photos/100/100?random=3', verified: false }
  },
  {
    id: 4,
    title: 'Budget Student Dorm Style',
    location: 'East End',
    price: 500,
    image: 'https://picsum.photos/800/600?random=4',
    description: 'Affordable accommodation for students on a budget. Private room with shared bathroom facilities. Close to public transport and cheap eats.',
    amenities: ['Wifi', 'Water Included', 'Cleaning Service'],
    type: 'Private Room',
    distanceToCampus: '20 min bus',
    rating: 4.2,
    reviews: 45,
    host: { name: 'Student Housing Corp', avatar: 'https://picsum.photos/100/100?random=4', verified: true }
  },
  {
    id: 5,
    title: 'Luxury 2-Bed Apartment',
    location: 'University Heights',
    price: 1600,
    image: 'https://picsum.photos/800/600?random=5',
    description: 'Top floor apartment with amazing views. Newly renovated kitchen and bathroom. Ideal for two friends wanting to share a high-quality space.',
    amenities: ['Modern Kitchen', 'View', 'Elevator', 'Parking', 'Netflix'],
    type: 'Apartment',
    distanceToCampus: '5 min walk',
    rating: 5.0,
    reviews: 6,
    host: { name: 'Elena R.', avatar: 'https://picsum.photos/100/100?random=5', verified: true }
  }
];

const App: React.FC = () => {
  const [view, setView] = useState<ViewState>('explore');
  const [tab, setTab] = useState<TabState>('list');
  const [selectedListingId, setSelectedListingId] = useState<number | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [savedIds, setSavedIds] = useState<number[]>([]);
  const [isFilterOpen, setIsFilterOpen] = useState(false);

  const selectedListing = useMemo(() => 
    MOCK_LISTINGS.find(l => l.id === selectedListingId), 
  [selectedListingId]);

  const filteredListings = useMemo(() => {
    const lowerTerm = searchTerm.toLowerCase();
    return MOCK_LISTINGS.filter(l => 
      l.title.toLowerCase().includes(lowerTerm) || 
      l.location.toLowerCase().includes(lowerTerm) ||
      l.amenities.some(a => a.toLowerCase().includes(lowerTerm))
    );
  }, [searchTerm]);

  const savedListings = useMemo(() => 
    MOCK_LISTINGS.filter(l => savedIds.includes(l.id)),
  [savedIds]);

  const handleToggleSave = (e: React.MouseEvent | undefined, id: number) => {
    if (e) e.stopPropagation();
    setSavedIds(prev => 
      prev.includes(id) ? prev.filter(pid => pid !== id) : [...prev, id]
    );
  };

  const renderContent = () => {
    switch (view) {
      case 'saved':
        return (
          <div className="px-4 pt-4 pb-24">
            <h2 className="text-2xl font-bold text-slate-900 mb-6">Saved Homes</h2>
            {savedListings.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-20 text-center">
                <div className="w-20 h-20 bg-slate-100 rounded-full flex items-center justify-center mb-4">
                  <Ghost className="w-10 h-10 text-slate-300" />
                </div>
                <h3 className="text-lg font-semibold text-slate-700 mb-2">No saved listings yet</h3>
                <p className="text-slate-500 max-w-xs">Start exploring and heart the places you love to keep track of them here.</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {savedListings.map(item => (
                  <ListingCard 
                    key={item.id} 
                    listing={item} 
                    onPress={setSelectedListingId}
                    isSaved={true}
                    onToggleSave={(e) => handleToggleSave(e, item.id)}
                  />
                ))}
              </div>
            )}
          </div>
        );
      
      case 'messages':
        return (
          <div className="flex flex-col items-center justify-center h-[calc(100vh-140px)] px-4 text-center">
             <div className="w-24 h-24 bg-blue-50 rounded-full flex items-center justify-center mb-6 animate-pulse">
               <Coffee className="w-12 h-12 text-blue-400" />
             </div>
             <h2 className="text-2xl font-bold text-slate-900 mb-2">Messages Coming Soon</h2>
             <p className="text-slate-500 max-w-sm">We're building a secure way for you to chat directly with hosts. Stay tuned!</p>
          </div>
        );

      case 'profile':
         return (
          <div className="flex flex-col items-center justify-center h-[calc(100vh-140px)] px-4 text-center">
             <div className="w-24 h-24 bg-indigo-50 rounded-full flex items-center justify-center mb-6">
               <BookOpen className="w-12 h-12 text-indigo-400" />
             </div>
             <h2 className="text-2xl font-bold text-slate-900 mb-2">Student Profile</h2>
             <p className="text-slate-500 max-w-sm">Manage your documents, student verification status, and account settings here.</p>
          </div>
        );

      case 'explore':
      default:
        return (
          <>
            {/* Tab Switcher */}
            <div className="px-4 py-2 sticky top-[125px] z-30 bg-slate-50/95 backdrop-blur-sm mb-2">
              <div className="flex p-1 bg-slate-200/60 rounded-xl">
                <button 
                  onClick={() => setTab('list')}
                  className={`flex-1 flex items-center justify-center gap-2 py-2.5 rounded-lg text-sm font-semibold transition-all ${tab === 'list' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
                >
                  List View
                </button>
                <button 
                  onClick={() => setTab('map')}
                  className={`flex-1 flex items-center justify-center gap-2 py-2.5 rounded-lg text-sm font-semibold transition-all ${tab === 'map' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
                >
                  <Map className="w-4 h-4" /> Map View
                </button>
              </div>
            </div>

            <div className="px-4 pb-24">
              {tab === 'list' ? (
                 <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {filteredListings.map(item => (
                    <ListingCard 
                      key={item.id} 
                      listing={item} 
                      onPress={setSelectedListingId}
                      isSaved={savedIds.includes(item.id)}
                      onToggleSave={(e) => handleToggleSave(e, item.id)}
                    />
                  ))}
                  {filteredListings.length === 0 && (
                    <div className="col-span-full text-center py-12 text-slate-500">
                      No listings found matching "{searchTerm}"
                    </div>
                  )}
                </div>
              ) : (
                // Map View Placeholder
                <div className="relative w-full h-[calc(100vh-300px)] bg-slate-200 rounded-3xl overflow-hidden border border-slate-300 flex items-center justify-center group cursor-pointer">
                   {/* Fake Map Pattern */}
                   <div className="absolute inset-0 opacity-30 bg-[url('https://upload.wikimedia.org/wikipedia/commons/e/ec/World_map_blank_without_borders.svg')] bg-cover bg-center" />
                   <div className="z-10 bg-white/90 backdrop-blur-md px-6 py-4 rounded-2xl shadow-lg text-center transform transition-transform group-hover:scale-105">
                     <Map className="w-8 h-8 text-blue-600 mx-auto mb-2" />
                     <p className="font-bold text-slate-800">Interactive Map</p>
                     <p className="text-xs text-slate-500">Requires Map API Key</p>
                   </div>
                   {/* Fake Pins */}
                   <div className="absolute top-1/4 left-1/3 w-3 h-3 bg-blue-600 rounded-full shadow-lg ring-4 ring-blue-600/20 animate-bounce"></div>
                   <div className="absolute top-1/2 right-1/4 w-3 h-3 bg-blue-600 rounded-full shadow-lg ring-4 ring-blue-600/20 animate-bounce delay-100"></div>
                   <div className="absolute bottom-1/3 left-1/4 w-3 h-3 bg-blue-600 rounded-full shadow-lg ring-4 ring-blue-600/20 animate-bounce delay-200"></div>
                </div>
              )}
            </div>
          </>
        );
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans selection:bg-blue-100">
      <div className="max-w-md mx-auto min-h-screen bg-white sm:shadow-2xl sm:overflow-hidden sm:min-h-[100vh] relative">
        
        {view === 'explore' && (
          <Header 
            searchTerm={searchTerm} 
            onSearchChange={setSearchTerm}
            onFilterClick={() => setIsFilterOpen(true)}
          />
        )}

        <main className="animate-fade-in">
          {renderContent()}
        </main>

        <BottomNav currentView={view} onChangeView={setView} />

        {selectedListing && (
          <ListingDetail 
            listing={selectedListing} 
            onClose={() => setSelectedListingId(null)}
            isSaved={savedIds.includes(selectedListing.id)}
            onToggleSave={() => handleToggleSave(undefined, selectedListing.id)}
          />
        )}

        <FilterModal isOpen={isFilterOpen} onClose={() => setIsFilterOpen(false)} />

      </div>
    </div>
  );
};

export default App;