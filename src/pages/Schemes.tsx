import { useState, useEffect } from 'react';
import axios from 'axios';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Search, Bookmark, BookmarkCheck } from 'lucide-react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import SchemeDetailModal from '../components/SchemeDetailModal';
import { Helmet } from "react-helmet";

const Schemes = () => {
  const [schemes, setSchemes] = useState<any[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedScheme, setSelectedScheme] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [bookmarkedIds, setBookmarkedIds] = useState<number[]>(() => {
  try {
    const stored = localStorage.getItem('bookmarkedSchemes');
    return stored ? JSON.parse(stored) : [];
  } catch {
    return [];
  }
});
const [toast, setToast] = useState<{ message: string; visible: boolean }>({ message: '', visible: false });
useEffect(() => {
  const fetchSchemes = async () => {
    try {
      const response = await axios.get(
        "http://localhost:5000/api/schemes"
      );

      setSchemes(response.data);
    } catch (error) {
      console.error("Error fetching schemes:", error);
    }
  };

  fetchSchemes();
}, []);
  const categories = [
    { name: "All", icon: "📋" },
    { name: "Agriculture", icon: "🌾" },
    { name: "Housing", icon: "🏠" },
    { name: "Education", icon: "📚" },
    { name: "Healthcare", icon: "🏥" },
    { name: "Finance", icon: "💰" },
    { name: "Employment", icon: "👷" }
  ];

  const filteredSchemes = schemes.filter(scheme => {
  const matchesSearch = scheme.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                       scheme.description.toLowerCase().includes(searchTerm.toLowerCase());
  const matchesCategory =
    selectedCategory === '__bookmarked__'
      ? bookmarkedIds.includes(scheme.id)
      : selectedCategory === 'All' || scheme.category === selectedCategory;
  return matchesSearch && matchesCategory;
});

  const openSchemeDetail = (scheme: any) => {
    setSelectedScheme(scheme);
    setIsModalOpen(true);
  };

  const closeSchemeDetail = () => {
    setSelectedScheme(null);
    setIsModalOpen(false);
  };

  const toggleBookmark = (e: React.MouseEvent, schemeId: number) => {
    e.stopPropagation();
    setBookmarkedIds(prev => {
      const isAlreadySaved = prev.includes(schemeId);
      const updated = isAlreadySaved
        ? prev.filter(id => id !== schemeId)
        : [...prev, schemeId];
      localStorage.setItem('bookmarkedSchemes', JSON.stringify(updated));

      setToast({ message: isAlreadySaved ? 'Scheme removed' : 'Scheme saved!', visible: true });
      setTimeout(() => setToast({ message: '', visible: false }), 2000);

      return updated;
    });
  };
  return (
    <div className="min-h-screen bg-gray-50">
      <Helmet>
  <title>Government Schemes | Panchayat Samiti Navapur</title>
  <meta
    name="description"
    content="Explore the list of key government schemes implemented by Panchayat Samiti Navapur to promote rural development, welfare, and empowerment."
  />
  <meta
    name="keywords"
    content="Government Schemes, Navapur, Panchayat Samiti, Rural Development, Maharashtra, MGNREGA, PMAY, NRLM"
  />
  <meta name="author" content="Panchayat Samiti Navapur" />

  {/* Open Graph / Facebook */}
  <meta property="og:title" content="Government Schemes | Panchayat Samiti Navapur" />
  <meta
    property="og:description"
    content="Discover various government initiatives and welfare programs facilitated by Panchayat Samiti Navapur."
  />
  <meta property="og:image" content="https://panchayatnavapur.netlify.app/logo.png" />
  <meta property="og:url" content="https://navapurpanchayat.gov.in/schemes" />
  <meta property="og:type" content="website" />

  {/* Twitter */}
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="Government Schemes | Panchayat Samiti Navapur" />
  <meta
    name="twitter:description"
    content="Find government welfare schemes actively implemented for the rural community of Navapur."
  />
  <meta name="twitter:image" content="https://panchayatnavapur.netlify.app/logo.png" />
</Helmet>
      <Header />
      
      {/* Page Header */}
      <section
  className="relative bg-cover bg-center bg-no-repeat py-16"
  style={{
    backgroundImage:
      'url(/black.jpeg)' // Example: rural community, government, development
  }}
>
  <div className="absolute inset-0"></div>
  <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-white">
    <div className="text-center">
      <h1 className="text-4xl md:text-5xl font-bold mb-4">Government Schemes</h1>
      <p className="text-xl opacity-90 max-w-3xl mx-auto">
        Explore various government schemes designed to support rural development and community welfare
      </p>
    </div>
  </div>
</section>

      {/* Search and Filter Section */}
      <section className="py-8 bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row gap-6 items-center">
            {/* Search Bar */}
            <div className="relative flex-1 max-w-lg">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
              <Input
                type="text"
                placeholder="Search schemes..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            
            {/* Category Filter */}
            <div className="flex flex-wrap gap-2">
              {categories.map((category) => (
                <Button
                  key={category.name}
                  variant={selectedCategory === category.name ? "default" : "outline"}
                  size="sm"
                  onClick={() => setSelectedCategory(category.name)}
                  className="text-sm"
                >
                  <span className="mr-2">{category.icon}</span>
                  {category.name}
                </Button>
              ))}
            {bookmarkedIds.length > 0 && (
                <Button
                  variant={selectedCategory === '__bookmarked__' ? "default" : "outline"}
                  size="sm"
                  onClick={() => setSelectedCategory(selectedCategory === '__bookmarked__' ? 'All' : '__bookmarked__')}
                  className="text-sm"
                >
                  <BookmarkCheck className="h-4 w-4 mr-1" />
                  Saved ({bookmarkedIds.length})
                </Button>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Schemes Grid */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-6">
            <p className="text-gray-600">
              Showing {filteredSchemes.length} of {schemes.length} schemes
              {selectedCategory !== 'All' && selectedCategory !== '__bookmarked__' && ` in ${selectedCategory}`}
              {selectedCategory === '__bookmarked__' && ` in Saved`}
              {searchTerm && ` for "${searchTerm}"`}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredSchemes.map((scheme) => (
              <Card key={scheme.id} className="hover:shadow-lg transition-shadow cursor-pointer">
                <div className="relative h-48 overflow-hidden rounded-t-lg">
                  <img
                    src={scheme.image}
                    alt={scheme.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute top-2 right-2 flex gap-1 items-center">
                    <Badge className={scheme.color}>
                      {scheme.category}
                    </Badge>
                    <button
                      onClick={(e) => toggleBookmark(e, scheme.id)}
                      className="bg-white rounded-full p-1 shadow hover:scale-110 transition-transform"
                      title={bookmarkedIds.includes(scheme.id) ? "Remove bookmark" : "Save scheme"}
                    >
                      {bookmarkedIds.includes(scheme.id)
                        ? <BookmarkCheck className="h-4 w-4 text-blue-600" />
                        : <Bookmark className="h-4 w-4 text-gray-500" />
                      }
                    </button>
                  </div>
                </div>
                <CardHeader>
                  <CardTitle className="text-lg leading-tight">{scheme.title}</CardTitle>
                  <CardDescription className="text-sm">{scheme.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div>
                      <h4 className="font-semibold text-sm text-gray-700 mb-1">Eligibility:</h4>
                      <p className="text-sm text-gray-600">{scheme.eligibility}</p>
                    </div>
                    <div>
                      <h4 className="font-semibold text-sm text-gray-700 mb-1">Benefits:</h4>
                      <p className="text-sm text-gray-600">{scheme.benefits}</p>
                    </div>
                    <Button
                      variant="outline"
                      className="w-full mt-4"
                      size="sm"
                      onClick={() => openSchemeDetail(scheme)}
                    >
                      View Details
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {filteredSchemes.length === 0 && (
            <div className="text-center py-12">
              <p className="text-gray-500 text-lg">No schemes found matching your search criteria.</p>
              <Button variant="outline" onClick={() => { setSearchTerm(''); setSelectedCategory('All'); }} className="mt-4">
                Clear Filters
              </Button>
            </div>
          )}
        </div>
      </section>

      <SchemeDetailModal
        scheme={selectedScheme}
        isOpen={isModalOpen}
        onClose={closeSchemeDetail}
      />
      {toast.visible && (
        <div className="fixed bottom-6 right-6 z-50 bg-gray-900 text-white px-4 py-3 rounded-lg shadow-lg flex items-center gap-2">
          <BookmarkCheck className="h-4 w-4 text-green-400" />
          <span className="text-sm font-medium">{toast.message}</span>
        </div>
      )}

      <Footer />
    </div>
  );
};

export default Schemes;

