
import Layout from "@/components/layout/Layout";

const About = () => {
  return (
    <Layout>
      <div className="container mx-auto px-4 py-12">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl font-bold mb-8 text-center">About PlantHaven</h1>
          
          <div className="mb-12">
            <img 
              src="https://images.unsplash.com/photo-1488590528505-98d2b5aba04b" 
              alt="Our team working with plants" 
              className="w-full h-80 object-cover rounded-lg shadow-md"
            />
          </div>
          
          <div className="prose prose-lg max-w-none">
            <h2 className="text-2xl font-bold mb-4">Our Mission</h2>
            <p className="mb-6">
              At PlantHaven, our mission is to bring the joy and benefits of plants into everyone's life. 
              We believe that plants are not just decorative elements but living companions that improve our wellbeing, 
              purify our air, and create a sense of calm in our increasingly digital world.
            </p>
            
            <h2 className="text-2xl font-bold mb-4">Our Story</h2>
            <p className="mb-6">
              Founded in 2023, PlantHaven began as a small boutique plant shop with a passion for quality plants and exceptional customer service. 
              What sets us apart is our dedication to not just selling plants, but ensuring they thrive in their new homes.
            </p>
            <p className="mb-6">
              As plant enthusiasts ourselves, we recognized that many people struggle with plant care and don't know where to turn for advice. 
              This inspired us to integrate cutting-edge AI technology to provide personalized plant care guidance to our customers.
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 my-12">
              <div className="bg-green-50 p-6 rounded-lg">
                <h3 className="text-xl font-semibold mb-3">Sustainability Commitment</h3>
                <p>
                  We're committed to sustainable practices in all aspects of our business, from eco-friendly packaging to responsible sourcing of plants and materials.
                </p>
              </div>
              <div className="bg-green-50 p-6 rounded-lg">
                <h3 className="text-xl font-semibold mb-3">Community Impact</h3>
                <p>
                  For every plant sold, we donate a portion of proceeds to environmental conservation efforts and community garden projects in underserved areas.
                </p>
              </div>
            </div>
            
            <h2 className="text-2xl font-bold mb-4">Our Team</h2>
            <p className="mb-6">
              Our team consists of passionate plant experts, horticulturists, customer service specialists, and technology innovators, all working together to provide you with the best plant shopping experience.
            </p>
            
            <h2 className="text-2xl font-bold mb-4">Our AI Technology</h2>
            <p className="mb-8">
              What truly distinguishes PlantHaven is our integration of AI technology to assist in plant care. Our AI assistant can:
            </p>
            <ul className="list-disc pl-6 mb-8 space-y-2">
              <li>Answer specific plant care questions based on the latest horticultural knowledge</li>
              <li>Identify plant diseases from images and provide treatment recommendations</li>
              <li>Offer customized care advice based on your location and environment</li>
              <li>Help you select the right plants for your specific living conditions</li>
            </ul>
          </div>
          
          <div className="mt-12 bg-gray-50 p-8 rounded-lg border border-gray-100">
            <h2 className="text-2xl font-bold mb-4 text-center">Visit Our Store</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
              <div>
                <h3 className="font-semibold mb-2">Store Hours</h3>
                <ul className="space-y-1">
                  <li className="flex justify-between">
                    <span>Monday - Friday</span>
                    <span>9:00 AM - 7:00 PM</span>
                  </li>
                  <li className="flex justify-between">
                    <span>Saturday</span>
                    <span>10:00 AM - 6:00 PM</span>
                  </li>
                  <li className="flex justify-between">
                    <span>Sunday</span>
                    <span>11:00 AM - 4:00 PM</span>
                  </li>
                </ul>
              </div>
              <div>
                <h3 className="font-semibold mb-2">Contact Information</h3>
                <p>123 Botanical Avenue</p>
                <p>Green City, GC 12345</p>
                <p>Phone: (555) 123-4567</p>
                <p>Email: info@planthaven.com</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default About;
