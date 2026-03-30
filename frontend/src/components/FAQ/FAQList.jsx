import React from "react";
import FAQItem from "./FAQItem.jsx";

const faqData = [
  {
    id: 1,
    question: "How can I place an order?",
    answer:
      "You can place an order by browsing our products, adding your favorite items to the cart, and proceeding to checkout. After entering your shipping and payment details, simply confirm your order.",
  },
  {
    id: 2,
    question: "What payment methods do you accept?",
    answer:
      "We accept multiple payment methods such as Cash on Delivery, UPI, debit cards, credit cards, net banking, and other secure online payment options depending on your location.",
  },
  {
    id: 3,
    question: "Can I cancel my order after placing it?",
    answer:
      "Yes, you can cancel your order before it is shipped. Once the order has been dispatched, cancellation may not be possible, but you can still request a return or replacement if eligible.",
  },
  {
    id: 4,
    question: "How can I track my order?",
    answer:
      "After your order is confirmed and shipped, you will receive tracking details through email, SMS, or in your account dashboard, where you can monitor the delivery status of your package.",
  },
  {
    id: 5,
    question: "Do you offer returns and refunds?",
    answer:
      "Yes, we offer returns and refunds on eligible products within the specified return period. The product must be unused, in original condition, and returned with proper packaging according to our return policy.",
  },
  {
    id: 6,
    question: "How long does delivery take?",
    answer:
      "Delivery time depends on your location and the shipping method selected. Standard delivery usually takes a few business days, while express delivery may arrive sooner.",
  },
  {
    id: 7,
    question: "Can I change my delivery address after ordering?",
    answer:
      "Yes, address changes may be possible before the order is shipped. Please contact our support team as soon as possible to request any updates to your delivery details.",
  },
  {
    id: 8,
    question: "Are the products shown on the website in stock?",
    answer:
      "We regularly update product availability on our website. However, in rare cases, stock may change quickly. If an item becomes unavailable after ordering, our team will contact you with the next steps.",
  },
  {
    id: 9,
    question: "Do you provide Cash on Delivery?",
    answer:
      "Yes, Cash on Delivery is available for selected locations and products. The COD option will appear during checkout if it is available for your order and delivery area.",
  },
  {
    id: 10,
    question: "How can I use a coupon code?",
    answer:
      "You can apply a coupon code during checkout in the coupon or promo code section. Once entered, the discount will be applied automatically if the code is valid and meets the offer conditions.",
  },
  {
    id: 11,
    question: "What should I do if I receive a damaged or wrong product?",
    answer:
      "If you receive a damaged, defective, or incorrect product, please contact our support team immediately with your order details and product photos. We will help you with a replacement or refund process.",
  },
  {
    id: 12,
    question: "Do I need an account to place an order?",
    answer:
      "Depending on the website setup, you may either place an order as a guest or create an account for a faster checkout experience, order tracking, and easier access to your order history.",
  },
];

const FAQList = () => {
  return (
    <div className="space-y-4">
      {faqData.map((faq, index) => (
        <FAQItem
          key={faq.id}
          question={faq.question}
          answer={faq.answer}
          defaultOpen={index === 0}
        />
      ))}
    </div>
  );
};

export default FAQList;