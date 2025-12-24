'use client'

import { useState, useRef, useEffect } from 'react'

interface Message {
  role: 'user' | 'assistant'
  content: string
  timestamp: Date
}

interface PhoneAgentProps {
  config: {
    restaurantName: string
    cuisineType: string
    address: string
    phoneNumber: string
    openingHours: string
    closedDays: string
  }
}

export default function PhoneAgent({ config }: PhoneAgentProps) {
  const [messages, setMessages] = useState<Message[]>([])
  const [input, setInput] = useState('')
  const [isCallActive, setIsCallActive] = useState(false)
  const [isProcessing, setIsProcessing] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const startCall = () => {
    setIsCallActive(true)
    const greeting: Message = {
      role: 'assistant',
      content: `Thank you for calling ${config.restaurantName}. This is our automated assistant. How may I help you today?`,
      timestamp: new Date(),
    }
    setMessages([greeting])
  }

  const endCall = () => {
    if (messages.length > 1) {
      const closing: Message = {
        role: 'assistant',
        content: `Thank you for calling ${config.restaurantName}. Have a wonderful day!`,
        timestamp: new Date(),
      }
      setMessages([...messages, closing])
    }
    setTimeout(() => {
      setIsCallActive(false)
      setMessages([])
      setInput('')
    }, 2000)
  }

  const generateResponse = async (userMessage: string): Promise<string> => {
    const lowerMessage = userMessage.toLowerCase()

    // Hours inquiry
    if (lowerMessage.includes('hour') || lowerMessage.includes('open') || lowerMessage.includes('close') || lowerMessage.includes('time')) {
      return `Our opening hours are: ${config.openingHours}. ${config.closedDays !== 'None - Open 7 days a week' ? `We are closed on ${config.closedDays}.` : 'We are open 7 days a week.'}`
    }

    // Location inquiry
    if (lowerMessage.includes('address') || lowerMessage.includes('location') || lowerMessage.includes('where')) {
      return `We are located at ${config.address}. Would you like directions or any other assistance?`
    }

    // Reservation request
    if (lowerMessage.includes('reserv') || lowerMessage.includes('book') || lowerMessage.includes('table')) {
      return `I'd be happy to help you with a reservation. May I please have the following information:\n1. Your name\n2. Date of reservation\n3. Time you'd like to dine\n4. Number of guests\n5. Contact phone number`
    }

    // Menu inquiry
    if (lowerMessage.includes('menu') || lowerMessage.includes('dish') || lowerMessage.includes('food') || lowerMessage.includes('serve')) {
      return `We specialize in ${config.cuisineType} cuisine. Our menu features a variety of delicious dishes. For specific menu items and pricing, would you like me to connect you with our staff, or do you have a particular dish in mind?`
    }

    // Popular dishes
    if (lowerMessage.includes('popular') || lowerMessage.includes('recommend') || lowerMessage.includes('best')) {
      return `Our most popular dishes include items from our ${config.cuisineType} menu. For detailed recommendations based on your preferences, I can connect you with our staff who can better assist you. Would you like me to transfer you?`
    }

    // Takeaway/Delivery
    if (lowerMessage.includes('takeaway') || lowerMessage.includes('takeout') || lowerMessage.includes('delivery') || lowerMessage.includes('pick up')) {
      return `Yes, we offer both takeaway and delivery services. You can place orders by calling us directly at ${config.phoneNumber}, or through our preferred delivery partners. Typical preparation time is 20-30 minutes. What would you like to order?`
    }

    // Dietary restrictions
    if (lowerMessage.includes('vegetarian') || lowerMessage.includes('vegan') || lowerMessage.includes('gluten') || lowerMessage.includes('allergy') || lowerMessage.includes('halal') || lowerMessage.includes('kosher')) {
      return `We absolutely accommodate special dietary requirements. We have vegetarian, vegan, and allergy-friendly options available. For specific ingredient information and to ensure proper preparation, let me connect you with our staff who can assist you thoroughly. Would that be helpful?`
    }

    // Manager request
    if (lowerMessage.includes('manager') || lowerMessage.includes('speak to someone') || lowerMessage.includes('human') || lowerMessage.includes('staff')) {
      return `Of course. Please hold for a moment while I connect you to our staff.`
    }

    // Complaint or upset
    if (lowerMessage.includes('complain') || lowerMessage.includes('upset') || lowerMessage.includes('angry') || lowerMessage.includes('terrible') || lowerMessage.includes('problem')) {
      return `I sincerely apologize for any inconvenience. Your concern is important to us. Let me connect you with our manager right away who can personally address this. Please hold.`
    }

    // Price inquiry
    if (lowerMessage.includes('price') || lowerMessage.includes('cost') || lowerMessage.includes('expensive') || lowerMessage.includes('how much')) {
      return `For specific pricing information, I'd be happy to connect you with our staff who can provide detailed pricing for our menu items. Would you like me to transfer you?`
    }

    // Thank you
    if (lowerMessage.includes('thank')) {
      return `You're very welcome! Is there anything else I can help you with today?`
    }

    // Goodbye
    if (lowerMessage.includes('bye') || lowerMessage.includes('goodbye') || lowerMessage.includes('that\'s all')) {
      return `Thank you for calling ${config.restaurantName}. Have a wonderful day!`
    }

    // Didn't understand
    return `I'm sorry, could you please repeat that or provide more details about how I can assist you today?`
  }

  const handleSend = async () => {
    if (!input.trim() || isProcessing) return

    const userMessage: Message = {
      role: 'user',
      content: input,
      timestamp: new Date(),
    }

    setMessages([...messages, userMessage])
    setInput('')
    setIsProcessing(true)

    // Simulate processing delay
    await new Promise((resolve) => setTimeout(resolve, 800))

    const responseText = await generateResponse(input)
    const assistantMessage: Message = {
      role: 'assistant',
      content: responseText,
      timestamp: new Date(),
    }

    setMessages((prev) => [...prev, assistantMessage])
    setIsProcessing(false)
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSend()
    }
  }

  return (
    <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 border border-white/20 shadow-2xl">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-4">
          <div className={`w-4 h-4 rounded-full ${isCallActive ? 'bg-green-500 animate-pulse' : 'bg-gray-500'}`} />
          <h2 className="text-2xl font-bold text-white">
            {isCallActive ? '📞 Call Active' : '📱 Start Call'}
          </h2>
        </div>
        {!isCallActive ? (
          <button
            onClick={startCall}
            className="px-6 py-3 bg-green-600 hover:bg-green-700 text-white rounded-lg font-semibold transition-colors flex items-center gap-2"
          >
            <span>📞</span> Start Call
          </button>
        ) : (
          <button
            onClick={endCall}
            className="px-6 py-3 bg-red-600 hover:bg-red-700 text-white rounded-lg font-semibold transition-colors flex items-center gap-2"
          >
            <span>📞</span> End Call
          </button>
        )}
      </div>

      {isCallActive && (
        <>
          <div className="bg-black/30 rounded-xl p-4 h-[500px] overflow-y-auto mb-4 space-y-4">
            {messages.map((message, index) => (
              <div
                key={index}
                className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[80%] px-4 py-3 rounded-2xl ${
                    message.role === 'user'
                      ? 'bg-purple-600 text-white'
                      : 'bg-white/20 text-white border border-white/30'
                  }`}
                >
                  <div className="flex items-start gap-2">
                    <span className="text-lg">
                      {message.role === 'user' ? '👤' : '🤖'}
                    </span>
                    <div>
                      <p className="whitespace-pre-wrap">{message.content}</p>
                      <p className="text-xs opacity-60 mt-1">
                        {message.timestamp.toLocaleTimeString()}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
            {isProcessing && (
              <div className="flex justify-start">
                <div className="bg-white/20 text-white border border-white/30 px-4 py-3 rounded-2xl">
                  <div className="flex items-center gap-2">
                    <span className="text-lg">🤖</span>
                    <span>Typing...</span>
                    <div className="flex gap-1">
                      <div className="w-2 h-2 bg-white rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                      <div className="w-2 h-2 bg-white rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                      <div className="w-2 h-2 bg-white rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                    </div>
                  </div>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          <div className="flex gap-3">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="Type your message..."
              className="flex-1 px-4 py-3 rounded-lg bg-white/20 text-white border border-white/30 focus:outline-none focus:border-purple-400 placeholder-gray-400"
              disabled={isProcessing}
            />
            <button
              onClick={handleSend}
              disabled={isProcessing || !input.trim()}
              className="px-6 py-3 bg-purple-600 hover:bg-purple-700 disabled:bg-gray-600 disabled:cursor-not-allowed text-white rounded-lg font-semibold transition-colors"
            >
              Send
            </button>
          </div>
        </>
      )}

      {!isCallActive && (
        <div className="text-center py-20 text-gray-400">
          <p className="text-xl mb-4">No active call</p>
          <p>Click "Start Call" to begin interacting with the AI phone agent</p>
        </div>
      )}
    </div>
  )
}
