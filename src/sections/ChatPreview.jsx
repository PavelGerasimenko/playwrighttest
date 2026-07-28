import { useState } from 'react'
import { Send, Circle } from 'lucide-react'
import Section from '../components/layout/Section'
import Container from '../components/layout/Container'
import GlassCard from '../components/ui/GlassCard'
import Avatar from '../components/ui/Avatar'
import Button from '../components/ui/Button'
import SectionHeading from '../components/ui/SectionHeading'
import { chatThreads, threadMessages } from '../data/chatThreads'

export default function ChatPreview() {
  const [selectedThreadId, setSelectedThreadId] = useState(1)
  const selectedThread = chatThreads.find(t => t.id === selectedThreadId)
  const messages = threadMessages[selectedThreadId] || []

  return (
    <Section>
      <Container>
        <SectionHeading
          eyebrow="Real-time"
          title="Live Chat & Messaging"
          subtitle="Stay connected with your team and opponents"
        />

        <GlassCard className="p-0 overflow-hidden">
          <div className="grid grid-cols-1 md:grid-cols-3 h-96 md:h-[500px]">
            {/* Threads List */}
            <div className="border-r border-white/10 overflow-y-auto">
              {chatThreads.map((thread) => (
                <button
                  key={thread.id}
                  onClick={() => setSelectedThreadId(thread.id)}
                  className={`w-full text-left px-4 py-4 border-b border-white/5 transition-colors hover:bg-navy-800/30 ${
                    selectedThreadId === thread.id ? 'bg-navy-800/50 border-l-2 border-l-brand-green' : ''
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <div className="relative flex-shrink-0">
                      <Avatar name={thread.name} size="sm" />
                      {thread.type === 'group' && (
                        <Circle size={8} className="absolute -bottom-1 -right-1 fill-brand-green text-brand-green" />
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between gap-2 mb-1">
                        <p className="font-semibold truncate">{thread.name}</p>
                        {thread.unread > 0 && (
                          <span className="flex-shrink-0 w-5 h-5 rounded-full bg-brand-green text-navy-950 text-xs font-bold flex items-center justify-center">
                            {thread.unread}
                          </span>
                        )}
                      </div>
                      <p className="text-text-secondary text-xs truncate">{thread.lastMessage}</p>
                      <p className="text-text-secondary text-xs mt-1">{thread.timestamp}</p>
                    </div>
                  </div>
                </button>
              ))}
            </div>

            {/* Chat Area */}
            <div className="md:col-span-2 flex flex-col bg-navy-800/20">
              {/* Header */}
              <div className="p-4 border-b border-white/10 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <Avatar name={selectedThread.name} size="sm" />
                  <div>
                    <p className="font-semibold">{selectedThread.name}</p>
                    <p className="text-text-secondary text-xs">{selectedThread.type === 'group' ? '4 members online' : 'Online'}</p>
                  </div>
                </div>
              </div>

              {/* Messages */}
              <div className="flex-1 overflow-y-auto p-4 space-y-4">
                {messages.map((msg, idx) => (
                  <div key={idx} className={`flex ${msg.sender === 'You' ? 'justify-end' : 'justify-start'}`}>
                    <GlassCard className={`max-w-xs p-3 ${msg.sender === 'You' ? 'bg-brand-green/20 border-brand-green/30' : ''}`}>
                      {msg.sender !== 'You' && (
                        <p className="text-text-secondary text-xs mb-1 font-semibold">{msg.sender}</p>
                      )}
                      <p className="text-sm">{msg.message}</p>
                      <p className="text-text-secondary text-xs mt-1">{msg.timestamp}</p>
                    </GlassCard>
                  </div>
                ))}

                {/* Typing indicator */}
                <div className="flex items-center gap-2">
                  <Avatar name={selectedThread.name.split(' ')[0]} size="sm" />
                  <div className="flex gap-1 p-2">
                    <span className="w-2 h-2 bg-text-secondary rounded-full animate-bounce" style={{ animationDelay: '0s' }} />
                    <span className="w-2 h-2 bg-text-secondary rounded-full animate-bounce" style={{ animationDelay: '0.2s' }} />
                    <span className="w-2 h-2 bg-text-secondary rounded-full animate-bounce" style={{ animationDelay: '0.4s' }} />
                  </div>
                </div>
              </div>

              {/* Input */}
              <div className="p-4 border-t border-white/10 flex gap-2">
                <input
                  type="text"
                  placeholder="Type a message..."
                  disabled
                  className="flex-1 bg-navy-800/30 border border-white/10 rounded-lg px-4 py-2 text-white placeholder-text-secondary focus:outline-none disabled:opacity-50"
                />
                <Button variant="primary" size="sm" disabled className="flex-shrink-0">
                  <Send size={18} />
                </Button>
              </div>
            </div>
          </div>
        </GlassCard>
      </Container>
    </Section>
  )
}
