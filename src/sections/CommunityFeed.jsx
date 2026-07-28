import { useState } from 'react'
import { Heart, MessageCircle, Share2, Send } from 'lucide-react'
import Section from '../components/layout/Section'
import Container from '../components/layout/Container'
import GlassCard from '../components/ui/GlassCard'
import Avatar from '../components/ui/Avatar'
import Button from '../components/ui/Button'
import SectionHeading from '../components/ui/SectionHeading'
import { communityPosts } from '../data/posts'

export default function CommunityFeed() {
  const [likes, setLikes] = useState(new Set(communityPosts.map(p => p.id)))

  const toggleLike = (postId) => {
    if (likes.has(postId)) {
      setLikes(new Set([...likes].filter(id => id !== postId)))
    } else {
      setLikes(new Set([...likes, postId]))
    }
  }

  return (
    <Section tone="light">
      <Container>
        <SectionHeading
          eyebrow="Community"
          title="What's Happening"
          subtitle="Connect with players and share your moments"
        />

        {/* Share Input */}
        <GlassCard className="p-4 md:p-6 mb-8">
          <div className="flex gap-4">
            <Avatar name="You" size="md" />
            <input
              type="text"
              placeholder="Share your game highlights..."
              className="flex-1 bg-navy-800/30 border border-white/10 rounded-lg px-4 py-2 text-white placeholder-text-secondary focus:outline-none focus:border-brand-green/50 transition-colors"
            />
            <Button variant="primary" size="sm" className="flex-shrink-0">
              <Send size={18} />
            </Button>
          </div>
        </GlassCard>

        {/* Feed */}
        <div className="max-w-2xl mx-auto space-y-6">
          {communityPosts.map((post) => (
            <GlassCard key={post.id} className="overflow-hidden">
              <div className="p-4 md:p-6">
                {/* Header */}
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <Avatar name={post.author} size="md" />
                    <div>
                      <p className="font-semibold">{post.author}</p>
                      <p className="text-text-secondary text-sm">{post.timestamp}</p>
                    </div>
                  </div>
                </div>

                {/* Content */}
                <p className="text-white mb-4">{post.content}</p>

                {/* Image */}
                {post.image && (
                  <img
                    src={post.image}
                    alt="Post"
                    className="w-full rounded-lg mb-4 max-h-96 object-cover"
                  />
                )}

                {/* Actions */}
                <div className="flex items-center justify-between text-text-secondary border-t border-white/10 pt-4">
                  <button
                    onClick={() => toggleLike(post.id)}
                    className="flex items-center gap-2 hover:text-brand-green transition-colors"
                  >
                    <Heart
                      size={18}
                      className={likes.has(post.id) ? 'fill-red-500 text-red-500' : ''}
                    />
                    <span className="text-sm">{post.likes}</span>
                  </button>
                  <button className="flex items-center gap-2 hover:text-brand-green transition-colors">
                    <MessageCircle size={18} />
                    <span className="text-sm">{post.comments}</span>
                  </button>
                  <button className="flex items-center gap-2 hover:text-brand-green transition-colors">
                    <Share2 size={18} />
                  </button>
                </div>
              </div>
            </GlassCard>
          ))}
        </div>

        <div className="text-center mt-8">
          <Button variant="outline">Load More Posts</Button>
        </div>
      </Container>
    </Section>
  )
}
