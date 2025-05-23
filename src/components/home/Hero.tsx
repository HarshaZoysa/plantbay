import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import heroImage from '@/assets/images/heroimage.jpg';

const Hero = () => {
  return (
    <section className="hero-section">
      <div className="container mx-auto px-4">
        <div className="flex flex-col lg:flex-row items-center">
          <div className="lg:w-1/2 text-center lg:text-left mb-8 lg:mb-0">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4 text-gray-900">
              Bring <span className="text-primary">Nature</span> Into Your Home
            </h1>
            <p className="text-lg md:text-xl text-gray-700 mb-8 max-w-lg mx-auto lg:mx-0">
              Discover our collection of beautiful plants and get expert AI-powered care advice to keep them thriving.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <Link to="/shop">
                <Button size="lg" className="px-8">Shop Plants</Button>
              </Link>
              <Link to="/chat">
                <Button size="lg" variant="outline" className="px-8">Ask AI Expert</Button>
              </Link>
            </div>
          </div>
          <div className="lg:w-1/2 mx-4">
            <img 
              src={heroImage} 
              alt="Plants in a home setting" 
              className="rounded-lg shadow-lg w-full object-cover h-[320px] lg:h-[400px]"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
