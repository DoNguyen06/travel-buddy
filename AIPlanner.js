import React, { useState, useRef, useEffect } from 'react';
import '../styles/AIPlanner.css';

const AIPlanner = () => {
  const [messages, setMessages] = useState([
    {
      id: 1,
      type: 'bot',
      content: 'Hi! I\'m your AI Travel Assistant 🤖 I can help you plan trips, calculate budgets, and find the best places to visit. Try asking me something like:',
      timestamp: new Date().toLocaleTimeString()
    },
    {
      id: 2,
      type: 'bot',
      content: '"Plan a 3-day trip to Da Nang with 5 million VND"',
      timestamp: new Date().toLocaleTimeString()
    }
  ]);
  const [inputMessage, setInputMessage] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);

  const quickReplies = [
    'Plan trip to Da Nang',
    'Budget for Hoi An',
    'Food tour Hanoi',
    'Weekend getaway'
  ];

  // Auto-scroll to bottom when new messages arrive
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const addMessage = (content, type = 'user') => {
    const newMessage = {
      id: Date.now(),
      type,
      content,
      timestamp: new Date().toLocaleTimeString()
    };
    setMessages(prev => [...prev, newMessage]);
  };

  const handleSendMessage = (e) => {
    e.preventDefault();
    if (!inputMessage.trim()) return;

    // Add user message
    addMessage(inputMessage);
    const userQuery = inputMessage;
    setInputMessage('');
    setIsTyping(true);

    // Process the query and respond
    setTimeout(() => {
      processQuery(userQuery);
      setIsTyping(false);
    }, 1500);
  };

  const processQuery = (query) => {
    const lowerQuery = query.toLowerCase();
    
    // Budget calculation patterns
    const budgetMatch = query.match(/(\d+(?:[.,]\d+)?)\s*(?:million|mil|m)\s*vnd/i);
    const daysMatch = query.match(/(\d+)\s*(?:days?|day)/i);
    const destinationMatch = query.match(/(?:to|in|visit)\s+(\w+)/i);
    
    if (budgetMatch && daysMatch) {
      const budget = parseFloat(budgetMatch[1]) * 1000000;
      const days = parseInt(daysMatch[1]);
      const destination = destinationMatch ? destinationMatch[1] : 'Da Nang';
      
      generateTravelPlan(budget, days, destination);
    } else if (lowerQuery.includes('budget') || lowerQuery.includes('cost') || lowerQuery.includes('price')) {
      handleBudgetInquiry(query);
    } else if (lowerQuery.includes('restaurant') || lowerQuery.includes('food') || lowerQuery.includes('eat')) {
      handleFoodInquiry(query);
    } else if (lowerQuery.includes('hotel') || lowerQuery.includes('stay') || lowerQuery.includes('accommodation')) {
      handleAccommodationInquiry(query);
    } else if (lowerQuery.includes('coffee') || lowerQuery.includes('cafe')) {
      handleCoffeeInquiry(query);
    } else {
      addMessage('I can help you plan trips, calculate budgets, and find places to visit! Try asking about:\n\n• "Plan a 3-day trip to Da Nang with 5 million VND"\n• "What\'s a good budget for Hoi An?"\n• "Best coffee shops in Hanoi"\n• "Cheap hotels in Da Nang"', 'bot');
    }
  };

  const generateTravelPlan = (budget, days, destination) => {
    const accommodationBudget = budget * 0.3;
    const foodBudget = budget * 0.4;
    const activitiesBudget = budget * 0.2;
    const transportBudget = budget * 0.1;
    
    const response = `🎯 **Perfect! Here's your ${days}-day ${destination} trip plan:**\n\n💰 **Total Budget:** ${budget.toLocaleString('vi-VN')} VND\n\n📋 **Budget Breakdown:**\n🏨 Accommodation: ${accommodationBudget.toLocaleString('vi-VN')} VND (${Math.round(accommodationBudget/days).toLocaleString('vi-VN')} VND/night)\n🍽️ Food & Drinks: ${foodBudget.toLocaleString('vi-VN')} VND\n🎯 Activities: ${activitiesBudget.toLocaleString('vi-VN')} VND\n🚗 Transport: ${transportBudget.toLocaleString('vi-VN')} VND`;
    
    addMessage(response, 'bot');
    
    setTimeout(() => {
      addMessage('🏨 **Recommended Hotels:**\n• Christina\'s Da Nang - ${Math.round(accommodationBudget/days/1.5).toLocaleString(\'vi-VN\')} VND/night\n• The Memory Danang - ${Math.round(accommodationBudget/days).toLocaleString(\'vi-VN\')} VND/night', 'bot');
    }, 1000);
    
    setTimeout(() => {
      addMessage('🍽️ **Must-Try Restaurants:**\n• Banh Xeo Ba Duong - 80,000 VND/person\n• Mi Quang Ba Mua - 50,000 VND/person\n• Hai San Be Man - 300,000 VND/person\n\n☕ **Coffee Shops:**\n• Cong Ca Phe - 50,000 VND/drink\n• The Hideout Cafe - 40,000 VND/drink', 'bot');
    }, 2000);
  };

  const handleBudgetInquiry = (query) => {
    addMessage('💡 **Budget Guidelines for Vietnam:**\n\n🏨 **Accommodation:**\n• Budget: 200,000-500,000 VND/night\n• Mid-range: 500,000-1,200,000 VND/night\n• Luxury: 1,200,000+ VND/night\n\n🍽️ **Food:**\n• Street food: 30,000-80,000 VND/meal\n• Restaurant: 100,000-300,000 VND/meal\n• Coffee: 25,000-60,000 VND', 'bot');
  };

  const handleFoodInquiry = (query) => {
    addMessage('🍜 **Best Food Experiences:**\n\n**Da Nang Specialties:**\n• Mi Quang - 50,000 VND\n• Banh Xeo - 80,000 VND\n• Cao Lau - 45,000 VND\n\n**Top Restaurants:**\n• Madame Lan - Fine dining\n• Fatfish - Seafood specialist\n• Madam Thu - Local authentic', 'bot');
  };

  const handleAccommodationInquiry = (query) => {
    addMessage('🏨 **Accommodation Recommendations:**\n\n**Budget-Friendly:**\n• Mai Villa - 400,000 VND/night\n• Banana Homestay - 300,000 VND/night\n\n**Mid-Range:**\n• The Memory Danang - 800,000 VND/night\n• Nesta Hotel - 650,000 VND/night\n\n**Luxury:**\n• InterContinental - 3,000,000 VND/night\n• Hyatt Regency - 2,500,000 VND/night', 'bot');
  };

  const handleCoffeeInquiry = (query) => {
    addMessage('☕ **Best Coffee Spots:**\n\n**Local Favorites:**\n• Cong Ca Phe - Vietnamese style, 45,000 VND\n• The Hideout Cafe - Hidden gem, 40,000 VND\n• K Coffee - Rooftop views, 55,000 VND\n\n**Specialty Coffee:**\n• Milano Coffee - Italian style, 60,000 VND\n• Starbucks - International, 80,000 VND', 'bot');
  };

  const handleQuickReply = (reply) => {
    setInputMessage(reply);
  };

  const generateDaNangPlan = (budget, duration) => {
    // This is a simplified logic. A real AI would be more complex.
    const accommodationBudget = budget * 0.3;
    const foodBudget = budget * 0.4;
    const activitiesBudget = budget * 0.2;
    const transportBudget = budget * 0.1;

    return {
      destination: 'Da Nang',
      duration: `${duration} days`,
      totalBudget: budget.toLocaleString('vi-VN'),
      budgetBreakdown: [
        { category: 'Accommodation', icon: '🏨', budget: accommodationBudget.toLocaleString('vi-VN'), description: 'Budget-friendly hotel or homestay' },
        { category: 'Food & Drinks', icon: '🍽️', budget: foodBudget.toLocaleString('vi-VN'), description: 'Local eateries and coffee shops' },
        { category: 'Activities', icon: '🎯', budget: activitiesBudget.toLocaleString('vi-VN'), description: 'Sightseeing and local experiences' },
        { category: 'Transport', icon: '🚗', budget: transportBudget.toLocaleString('vi-VN'), description: 'Motorbike rental or ride-sharing' },
      ],
      recommendations: {
        accommodation: [
          { name: 'Christina\'s Da Nang', type: 'Homestay', price: `~${(accommodationBudget / duration / 1.5).toLocaleString('vi-VN')} VND/night` },
          { name: 'The Memory - Danang', type: 'Hotel', price: `~${(accommodationBudget / duration).toLocaleString('vi-VN')} VND/night` },
        ],
        restaurants: [
          { name: 'Banh Xeo Ba Duong', type: 'Local Specialty', price: '~80,000 VND/person' },
          { name: 'Mi Quang Ba Mua', type: 'Noodle Shop', price: '~50,000 VND/person' },
          { name: 'Hai San Be Man', type: 'Seafood', price: '~300,000 VND/person' },
        ],
        coffeeShops: [
          { name: 'Cong Ca Phe', type: 'Vintage Theme', price: '~50,000 VND/drink' },
          { name: 'The Hideout Cafe', type: 'Hidden Gem', price: '~40,000 VND/drink' },
        ],
      },
      itinerary: [
        {
          day: 1,
          title: 'City Exploration & Local Food',
          activities: [
            'Check into your hotel/homestay',
            'Lunch: Mi Quang Ba Mua',
            'Visit the Marble Mountains',
            'Dinner: Banh Xeo Ba Duong',
            'Evening: Stroll along the Han River'
          ]
        },
        {
          day: 2,
          title: 'Sun, Sand & Seafood',
          activities: [
            'Relax at My Khe Beach',
            'Coffee break at The Hideout Cafe',
            'Visit the Linh Ung Pagoda',
            'Dinner: Fresh seafood at Hai San Be Man'
          ]
        },
        {
          day: 3,
          title: 'Culture & Departure',
          activities: [
            'Visit the Da Nang Museum of Cham Sculpture',
            'Souvenir shopping at Han Market',
            'Final coffee at Cong Ca Phe',
            'Depart from Da Nang'
          ]
        }
      ]
    };
  };

  return (
    <div className="ai-planner">
      <div className="planner-header">
        <h2>AI Travel Assistant</h2>
        <p>Chat with our AI to plan your perfect trip with personalized recommendations and budget calculations</p>
      </div>

      <div className="chat-container">
        {/* Messages Area */}
        <div className="messages-area">
          {messages.map((message) => (
            <div key={message.id} className={`message ${message.type}`}>
              <div className="message-content">
                {message.content.split('\n').map((line, index) => (
                  <div key={index}>{line}</div>
                ))}
              </div>
              <div className="message-time">{message.timestamp}</div>
            </div>
          ))}
          
          {isTyping && (
            <div className="message bot">
              <div className="typing-indicator">
                <span></span>
                <span></span>
                <span></span>
              </div>
            </div>
          )}
          
          <div ref={messagesEndRef} />
        </div>

        {/* Quick Replies */}
        <div className="quick-replies">
          {quickReplies.map((reply, index) => (
            <button 
              key={index} 
              className="quick-reply-btn"
              onClick={() => handleQuickReply(reply)}
            >
              {reply}
            </button>
          ))}
        </div>

        {/* Input Area */}
        <form onSubmit={handleSendMessage} className="input-area">
          <input
            type="text"
            value={inputMessage}
            onChange={(e) => setInputMessage(e.target.value)}
            placeholder="Ask me anything about travel, budgets, or destinations..."
            disabled={isTyping}
          />
          <button type="submit" disabled={isTyping || !inputMessage.trim()}>
            <span>➤</span>
          </button>
        </form>
      </div>
    </div>
  );
};

export default AIPlanner;

