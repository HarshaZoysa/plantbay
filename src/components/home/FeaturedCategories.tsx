
import { Link } from 'react-router-dom';

const categories = [
  {
    id: 1,
    name: 'Indoor Plants',
    image: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158',
    slug: 'indoor',
  },
  {
    id: 2,
    name: 'Succulents',
    image: 'https://images.unsplash.com/photo-1582562124811-c09040d0a901',
    slug: 'succulents',
  },
  {
    id: 3,
    name: 'Flowering Plants',
    image: 'https://images.unsplash.com/photo-1721322800607-8c38375eef04',
    slug: 'flowering',
  },
];

const FeaturedCategories = () => {
  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-3">Shop by Category</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Browse our wide selection of plants categorized to help you find exactly what you're looking for.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {categories.map((category) => (
            <Link 
              to={`/shop/${category.slug}`} 
              key={category.id}
              className="group overflow-hidden rounded-lg shadow-md hover:shadow-lg transition-all duration-300"
            >
              <div className="relative h-64">
                <img 
                  src={category.image} 
                  alt={category.name}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent flex items-end p-6">
                  <h3 className="text-2xl font-semibold text-white">{category.name}</h3>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturedCategories;
