import { useState } from 'react';
import { ChevronDown, ChevronUp, HelpCircle, Package, CreditCard, Truck, RefreshCw, Shield, Phone } from 'lucide-react';

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(null);

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  const faqCategories = [
    {
      category: "Orders & Payment",
      icon: <CreditCard className="text-blue-600" size={32} />,
      color: "from-blue-500 to-cyan-500",
      questions: [
        {
          question: "What payment methods do you accept?",
          answer: "We accept all major credit cards (Visa, MasterCard, American Express, Discover), PayPal, Apple Pay, Google Pay, and financing options through our Ashley Advantage program. All transactions are secured with industry-standard encryption."
        },
        {
          question: "Can I modify or cancel my order?",
          answer: "Yes! You can modify or cancel your order within 24 hours of placing it. Simply contact our customer service team at 1-800-ASHLEY or visit your account dashboard. After 24 hours, orders enter our fulfillment process and cannot be modified."
        },
        {
          question: "Do you offer financing options?",
          answer: "Absolutely! We offer flexible financing through Ashley Advantage with options for 0% APR for qualified buyers. You can apply online during checkout or visit any of our stores. Approval decisions are instant, and you can use your financing immediately."
        },
        {
          question: "How do I track my order?",
          answer: "Once your order ships, you'll receive a tracking number via email and SMS. You can also track your order by logging into your account and visiting the 'My Orders' section. Real-time updates will show your delivery progress."
        }
      ]
    },
    {
      category: "Shipping & Delivery",
      icon: <Truck className="text-purple-600" size={32} />,
      color: "from-purple-500 to-pink-500",
      questions: [
        {
          question: "What are the shipping costs?",
          answer: "Shipping costs vary based on your location and order size. Small items ship for $99, while larger furniture pieces may have higher delivery fees. We offer FREE shipping on orders over $1,999. Exact costs are calculated at checkout."
        },
        {
          question: "How long does delivery take?",
          answer: "Standard delivery takes 7-14 business days. Express delivery (2-5 business days) is available for select items at an additional cost. Custom orders may take 4-8 weeks. You'll receive estimated delivery dates during checkout."
        },
        {
          question: "Do you offer white glove delivery?",
          answer: "Yes! Our white glove service includes delivery, unpacking, assembly, and removal of packaging materials. We'll place your furniture exactly where you want it and ensure everything is perfect. This service is available for an additional fee."
        },
        {
          question: "What if I'm not home during delivery?",
          answer: "We require someone 18+ to be present to accept delivery. We'll contact you 24-48 hours before delivery to schedule a convenient time window. If you miss your delivery, we'll reschedule for the next available date."
        }
      ]
    },
    {
      category: "Returns & Exchanges",
      icon: <RefreshCw className="text-green-600" size={32} />,
      color: "from-green-500 to-teal-500",
      questions: [
        {
          question: "What is your return policy?",
          answer: "We offer a 30-day return policy on most items. Furniture must be in original condition with all packaging materials. Custom orders and clearance items are final sale. Return shipping fees may apply. Contact us to initiate a return."
        },
        {
          question: "How do I exchange an item?",
          answer: "To exchange an item, contact our customer service within 30 days of delivery. We'll arrange pickup of the original item and delivery of your exchange. The exchange must be of equal or greater value, and you'll pay any price difference."
        },
        {
          question: "What if my furniture arrives damaged?",
          answer: "We're sorry if this happens! Inspect your delivery immediately and note any damage on the delivery receipt. Contact us within 48 hours with photos, and we'll arrange a replacement or repair at no cost to you."
        },
        {
          question: "Can I return sale items?",
          answer: "Sale items can be returned within 14 days for store credit only. Clearance items marked 'Final Sale' cannot be returned or exchanged. Please review item details before purchasing sale merchandise."
        }
      ]
    },
    {
      category: "Product Information",
      icon: <Package className="text-orange-600" size={32} />,
      color: "from-orange-500 to-red-500",
      questions: [
        {
          question: "Are your products made in the USA?",
          answer: "Many of our products are made in the USA, while others are imported from trusted international manufacturers. Each product page indicates the country of origin. We maintain strict quality standards regardless of manufacturing location."
        },
        {
          question: "Do you offer furniture assembly?",
          answer: "Yes! Most furniture arrives ready to use or with minimal assembly required. We provide detailed instructions and all necessary hardware. Professional assembly services are available for an additional fee in most areas."
        },
        {
          question: "What materials are used in your furniture?",
          answer: "We use a variety of high-quality materials including solid wood, engineered wood, genuine leather, performance fabrics, and premium foam. Each product page lists specific materials and care instructions."
        },
        {
          question: "Can I request fabric or color samples?",
          answer: "Absolutely! We offer free fabric swatches and color samples. Order up to 5 samples at a time through our website or request them from any store location. Samples typically arrive within 5-7 business days."
        }
      ]
    },
    {
      category: "Warranty & Protection",
      icon: <Shield className="text-indigo-600" size={32} />,
      color: "from-indigo-500 to-purple-500",
      questions: [
        {
          question: "What warranty do you offer?",
          answer: "All furniture comes with a manufacturer's warranty ranging from 1-10 years depending on the product. This covers manufacturing defects and structural issues. Extended warranties and protection plans are available for purchase."
        },
        {
          question: "What does the warranty cover?",
          answer: "Our warranty covers manufacturing defects, structural failures, and workmanship issues. It does not cover normal wear and tear, accidental damage, or misuse. Specific coverage details are included with your purchase."
        },
        {
          question: "Should I purchase a protection plan?",
          answer: "We highly recommend our protection plans for high-use items like sofas and dining sets. Plans cover accidental stains, rips, burns, and structural damage. Claims are easy to file and most repairs are completed in your home."
        },
        {
          question: "How do I file a warranty claim?",
          answer: "Contact our customer service with your order number and photos of the issue. We'll review your claim within 2 business days and arrange for repair, replacement, or refund as appropriate under your warranty terms."
        }
      ]
    },
    {
      category: "Customer Support",
      icon: <Phone className="text-pink-600" size={32} />,
      color: "from-pink-500 to-rose-500",
      questions: [
        {
          question: "How can I contact customer service?",
          answer: "Reach us by phone at 1-800-ASHLEY (Mon-Fri 9AM-8PM, Sat 10AM-6PM, Sun 11AM-5PM), email at support@ashley.com, or live chat on our website. We typically respond to emails within 24 hours."
        },
        {
          question: "Do you have physical store locations?",
          answer: "Yes! We have over 1,000 store locations nationwide. Use our Store Locator to find the nearest location, view hours, and get directions. Many stores offer design consultations by appointment."
        },
        {
          question: "Can I schedule a design consultation?",
          answer: "Absolutely! Our professional designers offer free consultations in-store or virtually. They'll help you choose furniture, create room layouts, and coordinate styles. Book online or call your local store to schedule."
        },
        {
          question: "Do you price match?",
          answer: "Yes! We'll match any competitor's price on identical in-stock items. Bring in the competitor's current ad or show us their website. Some exclusions apply. Ask a sales associate for details."
        }
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-gray-50">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-purple-600 via-blue-600 to-cyan-600 text-white py-20 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 left-10 w-72 h-72 bg-white rounded-full blur-3xl animate-pulse-slow"></div>
          <div className="absolute bottom-10 right-10 w-96 h-96 bg-white rounded-full blur-3xl animate-pulse-slow delay-300"></div>
        </div>
        <div className="max-w-7xl mx-auto px-4 relative z-10">
          <div className="flex items-center justify-center mb-6 animate-fadeInUp">
            <HelpCircle size={64} className="animate-bounce-slow" />
          </div>
          <h1 className="text-5xl md:text-6xl font-bold mb-4 text-center animate-fadeInUp delay-100">
            Frequently Asked Questions
          </h1>
          <p className="text-xl md:text-2xl text-center max-w-3xl mx-auto animate-fadeInUp delay-200">
            Find answers to common questions about our products, services, and policies
          </p>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="max-w-7xl mx-auto px-4 -mt-12 mb-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white rounded-xl shadow-lg p-6 text-center hover-lift animate-scaleIn">
            <div className="text-4xl font-bold text-blue-600 mb-2">24/7</div>
            <p className="text-gray-600">Customer Support Available</p>
          </div>
          <div className="bg-white rounded-xl shadow-lg p-6 text-center hover-lift animate-scaleIn delay-200">
            <div className="text-4xl font-bold text-purple-600 mb-2">1000+</div>
            <p className="text-gray-600">Store Locations Nationwide</p>
          </div>
          <div className="bg-white rounded-xl shadow-lg p-6 text-center hover-lift animate-scaleIn delay-400">
            <div className="text-4xl font-bold text-green-600 mb-2">30 Days</div>
            <p className="text-gray-600">Return Policy</p>
          </div>
        </div>
      </div>

      {/* FAQ Categories */}
      <div className="max-w-7xl mx-auto px-4 pb-16">
        <div className="space-y-12">
          {faqCategories.map((category, categoryIndex) => (
            <div key={categoryIndex} className="animate-fadeInUp" style={{ animationDelay: `${categoryIndex * 0.1}s` }}>
              {/* Category Header */}
              <div className="flex items-center gap-4 mb-6">
                <div className={`w-16 h-16 bg-gradient-to-br ${category.color} rounded-2xl flex items-center justify-center shadow-lg transform hover:scale-110 transition-transform`}>
                  {category.icon}
                </div>
                <h2 className="text-3xl font-bold text-gray-800">{category.category}</h2>
              </div>

              {/* Questions */}
              <div className="space-y-4">
                {category.questions.map((faq, index) => {
                  const globalIndex = `${categoryIndex}-${index}`;
                  const isOpen = openIndex === globalIndex;

                  return (
                    <div
                      key={index}
                      className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition-all duration-300 animate-slideInLeft"
                      style={{ animationDelay: `${index * 0.05}s` }}
                    >
                      <button
                        onClick={() => toggleFAQ(globalIndex)}
                        className="w-full px-6 py-5 flex items-center justify-between text-left hover:bg-gray-50 transition-colors"
                      >
                        <span className="text-lg font-semibold text-gray-800 pr-4">
                          {faq.question}
                        </span>
                        <div className={`flex-shrink-0 transform transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`}>
                          {isOpen ? (
                            <ChevronUp className="text-blue-600" size={24} />
                          ) : (
                            <ChevronDown className="text-gray-400" size={24} />
                          )}
                        </div>
                      </button>
                      
                      <div
                        className={`overflow-hidden transition-all duration-300 ${
                          isOpen ? 'max-h-96' : 'max-h-0'
                        }`}
                      >
                        <div className="px-6 pb-5 pt-2 text-gray-600 leading-relaxed border-t border-gray-100">
                          {faq.answer}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Still Have Questions Section */}
      <div className="bg-gradient-to-r from-orange-500 to-red-500 py-16">
        <div className="max-w-4xl mx-auto px-4 text-center text-white">
          <h2 className="text-4xl font-bold mb-4 animate-fadeInUp">Still Have Questions?</h2>
          <p className="text-xl mb-8 animate-fadeInUp delay-100">
            Our customer service team is here to help you with any inquiries
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fadeInUp delay-200">
            <a
              href="/contact"
              className="bg-white text-orange-600 font-bold px-8 py-4 rounded-lg hover:bg-gray-100 transition-all transform hover:scale-105 shadow-lg"
            >
              Contact Us
            </a>
            <a
              href="tel:1-800-ASHLEY"
              className="bg-transparent border-2 border-white text-white font-bold px-8 py-4 rounded-lg hover:bg-white hover:text-orange-600 transition-all transform hover:scale-105"
            >
              Call 1-800-ASHLEY
            </a>
          </div>
        </div>
      </div>

      {/* Help Topics */}
      <div className="max-w-7xl mx-auto px-4 py-16">
        <h2 className="text-4xl font-bold text-gray-800 text-center mb-12 animate-fadeInUp">
          Popular Help Topics
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <a href="/contact" className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-xl p-6 text-center hover:shadow-lg transition-all hover-lift animate-scaleIn">
            <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
              <Truck className="text-white" size={28} />
            </div>
            <h3 className="font-bold text-gray-800 mb-2">Track Order</h3>
            <p className="text-sm text-gray-600">Check your delivery status</p>
          </a>

          <a href="/contact" className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl p-6 text-center hover:shadow-lg transition-all hover-lift animate-scaleIn delay-100">
            <div className="w-16 h-16 bg-purple-600 rounded-full flex items-center justify-center mx-auto mb-4">
              <RefreshCw className="text-white" size={28} />
            </div>
            <h3 className="font-bold text-gray-800 mb-2">Returns</h3>
            <p className="text-sm text-gray-600">Start a return or exchange</p>
          </a>

          <a href="/contact" className="bg-gradient-to-br from-green-50 to-teal-50 rounded-xl p-6 text-center hover:shadow-lg transition-all hover-lift animate-scaleIn delay-200">
            <div className="w-16 h-16 bg-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
              <Shield className="text-white" size={28} />
            </div>
            <h3 className="font-bold text-gray-800 mb-2">Warranty</h3>
            <p className="text-sm text-gray-600">Learn about protection plans</p>
          </a>

          <a href="/contact" className="bg-gradient-to-br from-orange-50 to-red-50 rounded-xl p-6 text-center hover:shadow-lg transition-all hover-lift animate-scaleIn delay-300">
            <div className="w-16 h-16 bg-orange-600 rounded-full flex items-center justify-center mx-auto mb-4">
              <CreditCard className="text-white" size={28} />
            </div>
            <h3 className="font-bold text-gray-800 mb-2">Financing</h3>
            <p className="text-sm text-gray-600">Explore payment options</p>
          </a>
        </div>
      </div>
    </div>
  );
}
