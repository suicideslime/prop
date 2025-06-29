
import React, { useState } from "react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqItems = [
  {
    question: "How do I list my property on Propitious?",
    answer:
      "To list your property, create an account, verify your identity, and click on 'List Property' in your dashboard. Fill out the required details about your property, upload high-quality images, and submit for review. Once approved, your property will be visible to potential tenants.",
  },
  {
    question: "What types of properties can I find on Propitious?",
    answer:
      "Propitious offers a diverse range of properties across Africa including apartments, houses, commercial spaces, and land. Our platform focuses on quality listings with verified owners to ensure a smooth experience for all users.",
  },
  {
    question: "How does the payment system work?",
    answer:
      "Propitious offers a secure payment system that protects both property owners and tenants. You can choose to pay through bank transfers, cards, or mobile money. Some properties also offer installment payment plans to make it easier for tenants.",
  },
  {
    question: "Is my location information protected?",
    answer:
      "Yes, we take privacy seriously. Exact property locations are only revealed to users who have been verified and have paid the required viewing fee. This ensures that only serious prospects can access sensitive location details.",
  },
  {
    question: "Can I share a room with others?",
    answer:
      "Yes, some properties on Propitious allow room sharing. You can filter your search to find properties that specifically permit this arrangement, making it more affordable for students or young professionals.",
  },
  {
    question: "What happens if I have issues with a property?",
    answer:
      "If you encounter any issues with a property, our customer support team is available to help resolve disputes. We also have a rating system that helps maintain quality standards across all listings.",
  },
];

const FaqSection = () => {
  return (
    <section className="bg-white py-16">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center mb-12">
          <h2 className="text-3xl font-bold mb-4">Frequently Asked Questions</h2>
          <p className="text-gray-600">
            Everything you need to know about finding your dream home in Africa
          </p>
        </div>

        <div className="max-w-3xl mx-auto">
          <Accordion type="single" collapsible className="w-full">
            {faqItems.map((item, index) => (
              <AccordionItem key={index} value={`item-${index}`}>
                <AccordionTrigger className="text-left">
                  {item.question}
                </AccordionTrigger>
                <AccordionContent className="text-gray-600">
                  {item.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>

        <div className="mt-12 text-center">
          <p className="text-gray-600 mb-4">
            Still have questions? Contact our support team.
          </p>
          <a
            href="/contact"
            className="inline-block bg-propitious-primary text-white px-6 py-3 rounded-md hover:bg-propitious-primary/90 transition-colors"
          >
            Contact Support
          </a>
        </div>
      </div>
    </section>
  );
};

export default FaqSection;
