import React, { useState, useMemo } from 'react';
import { Page } from '../App';
import { motion, AnimatePresence } from 'framer-motion';

interface TourListingPageProps {
  onNavigate: (page: Page) => void;
  formatPrice: (usd: number) => string;
}

interface Tour {
  id: number;
  title: string;
  price: number;
  rating: number;
  reviews: number;
  img: string;
  tag: string;
  oldPrice?: number;
  duration: 'hours' | 'day' | 'multiday';
  category: 'Historical' | 'Adventure' | 'Cultural' | 'Cruises';
}

const MOCK_TOURS: Tour[] = [
  { id: 101, title: "Pyramids of Giza & Sphinx Private Tour", price: 45, rating: 4.9, reviews: 1203, img: "https://lh3.googleusercontent.com/aida-public/AB6AXuAXI15tKx2Knf6ZqtbBdchr8CYcaUlZpaHen0mAFVl_iQQadJRJjn8BQqAiEIj7cE7VwkppcEHwqcV00B3-1RydLQkpsyC8GQd2xCYWBgsrmxpazgEHQuIQMJdSQLP1wtFLdGlS34j0RR12PTmkj598f-OvEeVI4rC8hy4Nk6bjOp2X8JeXNbty1v4unAeqGNp_GFvcTcdVi6Aezdvw1tUwoDllEz7PFiZGuCJJOwuO8LO-BWhasS9gXVrPQ_6qHK1Uf-MSJZiQQKGy", tag: "Best Seller", duration: 'day', category: 'Historical' },
  { id: 102, title: "Classic Nile Felucca Sunset Sail", price: 25, rating: 4.7, reviews: 845, img: "https://lh3.googleusercontent.com/aida-public/AB6AXuDMjHK5k6CerEhFHm_oa6z4xWIRUorENwZL1gkQ_zZviunhRS5nm0K9QiigQjJLiKfVeLk4ff-taW-aEuFvSvCT8uCTYW-lNVXN99lLPb7jJITFw3MjIkol7SWpMUxvZ1WIEEm6Yh5L2qz7GZqRTFZhTKwAxstVdGbuKxEzawlwodDB2AFmZT-hsUHzJpkhLMWU96Q9Qh9wtgqUk3U79evNnFgnY-1ehMsUBZMUuCyo0hceYr3_R0RlorMI_3jWmza2-IhMd9ZnkIpx", tag: "", duration: 'hours', category: 'Adventure' },
  { id: 103, title: "Egyptian Museum & Citadel Tour", price: 60, rating: 4.8, reviews: 562, img: "https://lh3.googleusercontent.com/aida-public/AB6AXuC9caYuVDq1P0oKeNe8IKJsNTrJC-nZZQg9RSCBs5dDo6DDVEeFZvjBLzSBFytycAQ5Ts72YP7EFpuVLO2qNxM4LFuvinJOXEy-a9ebirLpkerdna6spsj21mLt4jUtHZv8T9T8UarKVPnhQKOLfmaeJx7xdJjP4hNlFU56U0FJ0brvNp185bpO2NHko4dn70QzdcteEWjX58APbnt0N9s-lOxGTbOCzj76S653O6Okc_HsjxxhO1x1HHicHCTY9FfDauLHH6FtaSFz", tag: "-20% Off", oldPrice: 75, duration: 'day', category: 'Historical' },
  { id: 104, title: "Khan el-Khalili Market Walking Tour", price: 30, rating: 4.6, reviews: 320, img: "https://lh3.googleusercontent.com/aida-public/AB6AXuBpwi5E3NXOGKS_hnDorE1d5Q9RgAZSRMX0LpJByNd8rdslhsYMx9TBtU09pQugrgMFnLxTFjJv8PldW1M8lILuAY0U7OYLPFkttJPAbd42gkVLYIYD4IqC6JI-iykbWO8jQOsl97upV6rQTJ8e9x2T9ju4e0fkYJrnT9JfAw9H4OfMdmo0hqOuR5L-_Z9sxJsaP5TR9AlbRJC3qCDcJWlB29rCytVZs9-PGv8SkRQqSBxox1n5Ywz06L4deAj7tUg4kmEMhoAqtQnx", tag: "", duration: 'hours', category: 'Cultural' },
  { id: 105, title: "Sunset Camel Ride at Giza Pyramids", price: 35, rating: 5.0, reviews: 98, img: "https://lh3.googleusercontent.com/aida-public/AB6AXuB1xlLFqWwh5NICQWRC32tANKLI07oExs3XEh2R4IYCeYMpXd3CgFr2JlmIxgNmY1yEDpvpSD9ulh3WESB5WR2X_PI8nA8lg-56_6WIrgTweesewZ8gZHNXdSWdD7bW9-VNDzY-dEmulR6qxTi5DHfP6q5NhtOQmtOoQ0v_xFwgcH1aqqhrTTQZpiemaFVZwyVydBX6KpxeGUUkQB6CzNdAa1HIJ-bcYOTKXOLoB-vy7edQcq5ftlsECHkRzEAjmlVBBO3eSbTF8UXY", tag: "Popular", duration: 'hours', category: 'Adventure' },
  { id: 106, title: "Old Cairo & Coptic Churches Tour", price: 40, rating: 4.8, reviews: 210, img: "https://lh3.googleusercontent.com/aida-public/AB6AXuDokg2b8Vrg3PfJN47disZoiIeZeVDXUJu0BHH2Ui8MDKXMVlMrlXr3Y83kY9nppe2Z2WziiXVkl34QyIB8vfUnedOgvh55idhR1a0czkuHgAaUZJ-Hjr_l16K5S2vhEzZGChd9HDEk38DdqCnbbdYUIUYRF0F0nYf1MB6fbasAs97sfLBXW7n-oD_OnjJNRfY--R1gaV-bd96fPLYgQ0CBE1_H5Fba1kQiIyQlVORaaawqUw3VT1yeKql5u4uxDztKsRcXMiNvWrOl", tag: "", duration: 'day', category: 'Cultural' },
  { id: 107, title: "Royal Nile River Cruise Experience", price: 550, rating: 5.0, reviews: 45, img: "https://lh3.googleusercontent.com/aida-public/AB6AXuAZgREyP_ILEdUVYvf-wsP1n0U9VHg0y7LpvB0pRAZdUP3oVPAWh0uNhFV8Z2jOX5vO_UlGaz9nQ1WeoD0Lzm9ZjhaQE9NbhYKZTj9O3rBhW5bBxTYk9mbRgD07Npb3J8IU-JHMDZJWY9AB_nystFqyXEGe8q034N2xB2_VOXDoPNdz9lG7Zb05XGKc7pZwDnyjLZjeXh9UnpINyAVzcrPxOazOVFqNaAO2337Epv_RJ_SnJ1TD_Ch8T9nqtnbQpG6r61wci3Sj2Rl9", tag: "Luxury", duration: 'multiday', category: 'Cruises' },
];

export const TourListingPage: React.FC<TourListingPageProps> = ({ onNavigate, formatPrice }) => {
  const [maxPrice, setMaxPrice] = useState(1000);
  const [selectedDurations, setSelectedDurations] = useState<string[]>([]);
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);

  const processedTours = useMemo(() => {
    return MOCK_TOURS.filter(tour => {
      const matchesPrice = tour.price <= maxPrice;
      const matchesDuration = selectedDurations.length === 0 || selectedDurations.includes(tour.duration);
      const matchesCategory = selectedCategories.length === 0 || selectedCategories.includes(tour.category);
      return matchesPrice && matchesDuration && matchesCategory;
    });
  }, [maxPrice, selectedDurations, selectedCategories]);

  return (
    <div className="w-full max-w-7xl mx-auto px-4 lg:px-8 py-6">
      <div className="flex flex-col lg:flex-row gap-8">
        <aside className="w-full lg:w-72 flex-shrink-0 space-y-6">
           <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
             <h3 className="font-bold text-xl mb-6">Price Range</h3>
             <input type="range" min="20" max="1000" value={maxPrice} onChange={(e) => setMaxPrice(parseInt(e.target.value))} className="w-full accent-primary" />
             <p className="text-sm mt-2 font-bold">Max: {formatPrice(maxPrice)}</p>
           </div>
        </aside>

        <div className="flex-1">
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
            {processedTours.map((tour) => (
              <motion.article 
                layout
                key={tour.id} 
                className="group flex flex-col bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-floating transition-all duration-500 border border-gray-100 cursor-pointer" 
                onClick={() => onNavigate('tour-details')}
              >
                <div className="relative h-60 overflow-hidden">
                  <img src={tour.img} alt={tour.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-[1.5s]" />
                </div>
                <div className="p-6 flex flex-col flex-1">
                  <h3 className="text-lg font-black mb-4 group-hover:text-primary transition-colors">{tour.title}</h3>
                  <div className="mt-auto pt-5 border-t border-gray-50 flex items-center justify-between">
                    <div>
                      {tour.oldPrice && <span className="text-xs line-through text-gray-400">{formatPrice(tour.oldPrice)}</span>}
                      <div className="text-2xl font-black">{formatPrice(tour.price)}</div>
                    </div>
                    <button className="px-5 py-2.5 bg-primary font-extrabold rounded-xl text-xs">BOOK NOW</button>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};