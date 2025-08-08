import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import chatbotKnowledge from './chatbot-knowledge.json';
import './Chatbot.css';

/**
 * Intelligent Chatbot UI Component with Decision Tree
 * @param {Object} props - Component props
 * @param {boolean} props.isOpen - Whether the chatbot is open
 * @param {function} props.onClose - Function to close the chatbot
 */
const Chatbot = ({ isOpen, onClose }) => {
  const [messages, setMessages] = useState([])
  const [inputValue, setInputValue] = useState('')
  const [currentContext, setCurrentContext] = useState('main') // 'main', 'category', 'subcategory'
  const [selectedCategory, setSelectedCategory] = useState(null)
  const [isFirstVisit, setIsFirstVisit] = useState(true)

  // Initialize chat with welcome message and main categories
  useEffect(() => {
    if (isOpen && isFirstVisit) {
      setIsFirstVisit(false)
      const welcomeMessage = {
        type: 'bot',
        content: chatbotKnowledge.welcomeMessage,
        timestamp: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }),
        options: chatbotKnowledge.mainCategories
      }
      setMessages([welcomeMessage])
      setCurrentContext('main')
    }
  }, [isOpen, isFirstVisit])

  // Handle option selection
  const handleOptionSelect = (option) => {
    // Add user selection message
    const userMessage = {
      type: 'user',
      content: option.label,
      timestamp: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })
    }
    
    let botResponse = {
      type: 'bot',
      timestamp: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })
    }

    if (currentContext === 'main') {
      // Main category selected - show subcategories
      const subcategories = chatbotKnowledge.subcategories[option.id]
      if (subcategories) {
        botResponse.content = `Great! Here are the ${option.label} options I can help you with:`
        botResponse.options = subcategories.map(sub => ({
          id: sub.id,
          label: sub.label,
          categoryId: option.id
        }))
        setSelectedCategory(option.id)
        setCurrentContext('category')
      }
    } else if (currentContext === 'category') {
      // Subcategory selected - show detailed response
      const subcategory = chatbotKnowledge.subcategories[option.categoryId]?.find(sub => sub.id === option.id)
      if (subcategory) {
        botResponse.content = subcategory.response
        botResponse.options = [
          { id: 'more_info', label: 'Tell me more about this' },
          { id: 'demo_request', label: 'Schedule a demo' },
          { id: 'back_to_category', label: `Back to ${chatbotKnowledge.mainCategories.find(cat => cat.id === option.categoryId)?.label}` },
          { id: 'back_to_main', label: 'Back to main menu' }
        ]
        setCurrentContext('subcategory')
      }
    }

    setMessages(prev => [...prev, userMessage, botResponse])
  }

  // Handle special actions
  const handleSpecialAction = (actionId) => {
    const userMessage = {
      type: 'user',
      content: getActionLabel(actionId),
      timestamp: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })
    }

    let botResponse = {
      type: 'bot',
      timestamp: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })
    }

    switch (actionId) {
      case 'back_to_main':
        botResponse.content = "What else can I help you with today?"
        botResponse.options = chatbotKnowledge.mainCategories
        setCurrentContext('main')
        setSelectedCategory(null)
        break
      case 'back_to_category':
        if (selectedCategory) {
          const category = chatbotKnowledge.mainCategories.find(cat => cat.id === selectedCategory)
          const subcategories = chatbotKnowledge.subcategories[selectedCategory]
          botResponse.content = `Here are the ${category.label} options:`
          botResponse.options = subcategories.map(sub => ({
            id: sub.id,
            label: sub.label,
            categoryId: selectedCategory
          }))
          setCurrentContext('category')
        }
        break
      case 'demo_request':
        botResponse.content = "I'd be happy to help you schedule a demo! Please contact our sales team at:\n\n📧 Email: sales@corpodsv.com\n📞 Phone: 1-800-CORP-DSV\n\nOr visit our website to book a demo slot that works for your schedule."
        botResponse.options = [
          { id: 'back_to_main', label: 'Back to main menu' }
        ]
        break
      case 'more_info':
        botResponse.content = "For more detailed information about our solutions, I recommend:\n\n• Exploring our interactive dashboards\n• Scheduling a personalized demo\n• Speaking with our technical team\n\nWhat would you like to do next?"
        botResponse.options = [
          { id: 'demo_request', label: 'Schedule a demo' },
          { id: 'back_to_main', label: 'Back to main menu' }
        ]
        break
      default:
        botResponse.content = "I'm here to help! Please select from the available options."
        botResponse.options = chatbotKnowledge.mainCategories
        setCurrentContext('main')
    }

    setMessages(prev => [...prev, userMessage, botResponse])
  }

  // Get label for action
  const getActionLabel = (actionId) => {
    const actionLabels = {
      'back_to_main': 'Back to main menu',
      'back_to_category': 'Go back',
      'demo_request': 'Schedule a demo',
      'more_info': 'Tell me more about this'
    }
    return actionLabels[actionId] || actionId
  }

  // Handle text input submission
  const handleSubmit = (e) => {
    e.preventDefault()
    if (!inputValue.trim()) return

    const userMessage = {
      type: 'user',
      content: inputValue,
      timestamp: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })
    }

    const botMessage = {
      type: 'bot',
      content: `Thank you for your message: "${inputValue}"\n\n${chatbotKnowledge.fallbackMessage}`,
      timestamp: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }),
      options: currentContext === 'main' ? chatbotKnowledge.mainCategories : [
        { id: 'back_to_main', label: 'Back to main menu' }
      ]
    }

    setMessages(prev => [...prev, userMessage, botMessage])
    setInputValue('')
  }

  const chatVariants = {
    hidden: { 
      opacity: 0, 
      scale: 0.8,
      y: 20 
    },
    visible: { 
      opacity: 1, 
      scale: 1,
      y: 0,
      transition: {
        duration: 0.3,
        ease: 'easeOut'
      }
    },
    exit: {
      opacity: 0,
      scale: 0.8,
      y: 20,
      transition: {
        duration: 0.2,
        ease: 'easeIn'
      }
    }
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            className="chatbot-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />
          
          {/* Chatbot Container */}
          <motion.div
            className="chatbot-container"
            variants={chatVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
          >
            {/* Header */}
            <div className="chatbot-header">
              <div className="chatbot-title">
                <div className="chatbot-avatar">
                  <svg viewBox="0 0 24 24" className="chatbot-icon">
                    <path
                      fill="currentColor"
                      d="M12,2A2,2 0 0,1 14,4C14,4.74 13.6,5.39 13,5.73V7A1,1 0 0,0 14,8H16A1,1 0 0,0 17,7V5.73C16.4,5.39 16,4.74 16,4A2,2 0 0,1 18,2A2,2 0 0,1 20,4C20,5.81 18.6,7.3 16.83,7.82C17.58,8.69 18,9.8 18,11V12A6,6 0 0,1 12,18A6,6 0 0,1 6,12V11C6,9.8 6.42,8.69 7.17,7.82C5.4,7.3 4,5.81 4,4A2,2 0 0,1 6,2A2,2 0 0,1 8,4C8,4.74 7.6,5.39 7,5.73V7A1,1 0 0,0 8,8H10A1,1 0 0,0 11,7V5.73C10.4,5.39 10,4.74 10,4A2,2 0 0,1 12,2Z"
                    />
                  </svg>
                </div>
                <div>
                  <h3>CorpODS Assistant</h3>
                  <span className="chatbot-status">Online</span>
                </div>
              </div>
              <button className="chatbot-close" onClick={onClose}>
                <svg viewBox="0 0 24 24">
                  <path
                    fill="currentColor"
                    d="M19,6.41L17.59,5L12,10.59L6.41,5L5,6.41L10.59,12L5,17.59L6.41,19L12,13.41L17.59,19L19,17.59L13.41,12L19,6.41Z"
                  />
                </svg>
              </button>
            </div>

            {/* Messages Area */}
            <div className="chatbot-messages">
              {messages.map((msg, index) => (
                <div key={index} className={`message ${msg.type}`}>
                  {msg.type === 'bot' && (
                    <div className="message-avatar">
                      <svg viewBox="0 0 24 24">
                        <path
                          fill="currentColor"
                          d="M12,2A2,2 0 0,1 14,4C14,4.74 13.6,5.39 13,5.73V7A1,1 0 0,0 14,8H16A1,1 0 0,0 17,7V5.73C16.4,5.39 16,4.74 16,4A2,2 0 0,1 18,2A2,2 0 0,1 20,4C20,5.81 18.6,7.3 16.83,7.82C17.58,8.69 18,9.8 18,11V12A6,6 0 0,1 12,18A6,6 0 0,1 6,12V11C6,9.8 6.42,8.69 7.17,7.82C5.4,7.3 4,5.81 4,4A2,2 0 0,1 6,2A2,2 0 0,1 8,4C8,4.74 7.6,5.39 7,5.73V7A1,1 0 0,0 8,8H10A1,1 0 0,0 11,7V5.73C10.4,5.39 10,4.74 10,4A2,2 0 0,1 12,2Z"
                        />
                      </svg>
                    </div>
                  )}
                  <div className="message-content">
                    <p style={{ whiteSpace: 'pre-line' }}>{msg.content}</p>
                    
                    {/* Option buttons */}
                    {msg.options && (
                      <div className="message-options">
                        {msg.options.map((option, optIndex) => (
                          <button
                            key={optIndex}
                            className="option-button"
                            onClick={() => {
                              if (['back_to_main', 'back_to_category', 'demo_request', 'more_info'].includes(option.id)) {
                                handleSpecialAction(option.id)
                              } else {
                                handleOptionSelect(option)
                              }
                            }}
                          >
                            {option.icon && <span className="option-icon">{option.icon}</span>}
                            {option.label}
                          </button>
                        ))}
                      </div>
                    )}
                    
                    <span className="message-time">{msg.timestamp}</span>
                  </div>
                  {msg.type === 'user' && (
                    <div className="message-avatar">
                      <svg viewBox="0 0 24 24">
                        <path
                          fill="currentColor"
                          d="M12 4A4 4 0 0 1 16 8A4 4 0 0 1 12 12A4 4 0 0 1 8 8A4 4 0 0 1 12 4M12 14C16.42 14 20 15.79 20 18V20H4V18C4 15.79 7.58 14 12 14Z"
                        />
                      </svg>
                    </div>
                  )}
                </div>
              ))}
            </div>

            {/* Input Form */}
            <form className="chatbot-input-form" onSubmit={handleSubmit}>
              <input
                type="text"
                className="chatbot-input"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                placeholder="Type your question here..."
              />
              <button type="submit" className="chatbot-send" disabled={!inputValue.trim()}>
                <svg viewBox="0 0 24 24">
                  <path
                    fill="currentColor"
                    d="M2,21L23,12L2,3V10L17,12L2,14V21Z"
                  />
                </svg>
              </button>
            </form>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}

export default Chatbot
