
import React from "react";
import Layout from "@/components/layout/Layout";
import { 
  Accordion, 
  AccordionContent, 
  AccordionItem, 
  AccordionTrigger 
} from "@/components/ui/accordion";
import { ChevronDown } from "lucide-react";

const FAQ = () => {
  const faqs = [
    {
      question: "What types of plants does PlantHaven offer?",
      answer: "PlantHaven offers a wide variety of indoor and outdoor plants, including ornamental plants, flowering plants, succulents, herbs, vegetables, fruit trees, and rare exotic species. Our inventory is carefully curated to ensure healthy, high-quality plants for all your gardening needs."
    },
    {
      question: "How do I care for my newly purchased plants?",
      answer: "Each plant purchased from PlantHaven comes with specific care instructions. Generally, you should place your plant in appropriate lighting conditions, water according to its specific needs, and maintain proper humidity levels. For personalized advice, use our AI plant care assistant in the Chat section of our website."
    },
    {
      question: "Do you offer delivery services?",
      answer: "Yes, we offer island-wide delivery services throughout Sri Lanka. Delivery times and charges may vary based on your location. Local deliveries are typically completed within 2-3 business days, while remote areas may take 3-5 business days."
    },
    {
      question: "What is your return policy?",
      answer: "We have a 7-day return policy for plants that arrive damaged or unhealthy. Please contact our customer service with photos of the plant within 48 hours of receiving your order. We offer replacements or store credit for eligible returns."
    },
    {
      question: "How does the PlantHaven AI assistant work?",
      answer: "Our AI assistant is powered by advanced machine learning technology specifically trained on plant care and gardening knowledge. It can answer questions about plant identification, care instructions, troubleshooting plant issues, and provide gardening tips tailored to your specific needs and local climate conditions."
    },
    {
      question: "Can the AI assistant identify my plants?",
      answer: "Yes, our AI assistant can help identify plants based on descriptions you provide. For best results, describe the plant's leaves, flowers, size, and growing conditions. In the future, we plan to add image-based plant identification features."
    },
    {
      question: "What kind of questions can I ask the AI assistant?",
      answer: "You can ask any plant-related questions such as care instructions, troubleshooting plant problems, gardening advice, information about specific plant species, growing tips, soil requirements, and pest control methods. Our AI is specifically designed to answer plant and gardening related questions only."
    },
    {
      question: "Do you offer workshops or gardening classes?",
      answer: "Yes, PlantHaven regularly hosts workshops and classes on various gardening topics such as plant propagation, container gardening, and sustainable gardening practices. Check our website or subscribe to our newsletter for upcoming events."
    },
    {
      question: "How can I become a member of PlantHaven?",
      answer: "You can register for a PlantHaven account by clicking on the 'Register' link in the navigation bar. Membership benefits include personalized recommendations, order history tracking, early access to new plant arrivals, and exclusive promotions."
    },
    {
      question: "What measures do you take to ensure plant health during shipping?",
      answer: "We carefully package our plants using eco-friendly materials designed to protect them during transit. Plants are secured to prevent movement and damage, and we use appropriate insulation methods depending on the weather conditions. We also select shipping methods that minimize transit time to ensure your plants arrive fresh and healthy."
    }
  ];

  return (
    <Layout>
      <div className="container mx-auto px-4 py-12">
        <div className="max-w-3xl mx-auto">
          <h1 className="text-3xl font-bold text-center mb-8">Frequently Asked Questions</h1>
          <p className="text-gray-600 text-center mb-10">
            Find answers to common questions about PlantHaven and our AI plant care assistant.
          </p>
          
          <Accordion type="single" collapsible className="w-full">
            {faqs.map((faq, index) => (
              <AccordionItem key={index} value={`item-${index}`}>
                <AccordionTrigger className="text-left font-medium">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-gray-600">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
          
          <div className="mt-12 p-6 bg-gray-50 rounded-lg">
            <h2 className="text-xl font-semibold mb-4">Still have questions?</h2>
            <p className="text-gray-600 mb-4">
              If you couldn't find the answer to your question, please don't hesitate to contact us.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <a 
                href="/contact" 
                className="bg-primary text-white px-6 py-3 rounded hover:bg-primary/90 transition-colors text-center"
              >
                Contact Us
              </a>
              <a 
                href="/chat" 
                className="bg-secondary text-secondary-foreground px-6 py-3 rounded hover:bg-secondary/80 transition-colors text-center"
              >
                Chat with AI Assistant
              </a>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default FAQ;
