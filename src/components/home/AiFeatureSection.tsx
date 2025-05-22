
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Leaf } from 'lucide-react';

const AiFeatureSection = () => {
  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="order-2 lg:order-1">
            <div className="flex items-center gap-2 mb-2">
              <Leaf className="h-5 w-5 text-primary" />
              <span className="text-sm font-medium text-primary">Plant Expertise Only</span>
            </div>
            <h2 className="text-3xl font-bold mb-4">Plant Care AI Assistant</h2>
            <p className="text-gray-600 mb-6">
              Our AI-powered plant care assistant specializes exclusively in plant-related topics to help you keep your plants thriving with personalized advice and disease detection.
            </p>
            <div className="space-y-4 mb-8">
              <div className="flex items-start">
                <div className="bg-primary/10 p-2 rounded-full mr-4">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
                  </svg>
                </div>
                <div>
                  <h3 className="font-semibold mb-1">Ask Plant Care Questions</h3>
                  <p className="text-gray-600 text-sm">
                    Get expert advice on watering, lighting, fertilizing, and more for your specific plants.
                  </p>
                </div>
              </div>
              
              <div className="flex items-start">
                <div className="bg-primary/10 p-2 rounded-full mr-4">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </div>
                <div>
                  <h3 className="font-semibold mb-1">Detect Plant Diseases</h3>
                  <p className="text-gray-600 text-sm">
                    Upload a photo of your plant and our AI will identify potential diseases and suggest treatments.
                  </p>
                </div>
              </div>
              
              <div className="flex items-start">
                <div className="bg-primary/10 p-2 rounded-full mr-4">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </div>
                <div>
                  <h3 className="font-semibold mb-1">Location-Based Advice</h3>
                  <p className="text-gray-600 text-sm">
                    Get customized recommendations based on your climate and growing conditions.
                  </p>
                </div>
              </div>
            </div>
            
            <Link to="/chat">
              <Button className="px-8">Chat with Plant AI Assistant</Button>
            </Link>
          </div>
          
          <div className="order-1 lg:order-2">
            <div className="bg-gray-100 rounded-lg p-4 shadow-md">
              <div className="bg-white rounded-lg shadow-sm p-4 border border-gray-200">
                <div className="flex justify-between items-center mb-4">
                  <h4 className="font-medium">PlantHaven AI Assistant</h4>
                  <span className="bg-green-500 h-2 w-2 rounded-full"></span>
                </div>
                
                <div className="space-y-3 mb-4">
                  <div className="flex">
                    <div className="bg-gray-100 rounded-lg p-3 max-w-[80%]">
                      <p className="text-sm">How often should I water my Monstera plant?</p>
                    </div>
                  </div>
                  
                  <div className="flex justify-end">
                    <div className="bg-primary/10 rounded-lg p-3 max-w-[80%]">
                      <p className="text-sm">For a Monstera deliciosa, water when the top 1-2 inches of soil feels dry to the touch, typically every 1-2 weeks. Reduce watering in winter and increase during hot summer months. Make sure your pot has good drainage to prevent root rot.</p>
                    </div>
                  </div>
                  
                  <div className="flex">
                    <div className="bg-gray-100 rounded-lg p-3 max-w-[80%]">
                      <p className="text-sm">What's the latest news about the elections?</p>
                    </div>
                  </div>
                  
                  <div className="flex justify-end">
                    <div className="bg-primary/10 rounded-lg p-3 max-w-[80%]">
                      <p className="text-sm">I'm a plant care specialist and can only answer questions related to plants, gardening, plant care, and related topics. Please feel free to ask me anything about your plants!</p>
                    </div>
                  </div>
                </div>
                
                <div className="border-t pt-3">
                  <div className="bg-gray-50 rounded-full flex items-center p-1">
                    <input 
                      type="text" 
                      placeholder="Ask a question about plants..." 
                      className="bg-transparent border-none flex-grow px-3 py-1 focus:outline-none text-sm"
                    />
                    <button className="bg-primary text-white rounded-full p-2">
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                      </svg>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AiFeatureSection;
