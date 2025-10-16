import { ImageWithFallback } from './figma/ImageWithFallback';
import { Calendar, Tag, Heart, MessageCircle, Share2, User, ThumbsUp, ArrowLeft } from 'lucide-react';
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from "framer-motion";
import { SEO, createArticleSchema } from './SEO';

interface BlogPost {
  id: number;
  title: string;
  excerpt: string;
  content?: string;
  category: string;
  date: string;
  readTime: string;
  image: string;
  author?: string;
  tags?: string[];
}

interface Comment {
  id: number;
  postId: number;
  name: string;
  email?: string;
  message: string;
  date: string;
  likes: number;
}

interface BlogPostDetailProps {
  postId: number;
  onBack: () => void;
  onNavigate?: (page: string) => void;
}

export function BlogPostDetail({ postId, onBack, onNavigate }: BlogPostDetailProps) {
  const [post, setPost] = useState<BlogPost | null>(null);
  const [liked, setLiked] = useState(false);
  const [likeCount, setLikeCount] = useState(0);
  const [comments, setComments] = useState<Comment[]>([]);
  const [commentLikes, setCommentLikes] = useState<Record<number, boolean>>({});
  const [newComment, setNewComment] = useState({ name: '', email: '', message: '' });
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    // Load post
    const savedPosts = localStorage.getItem('blogPosts');
    if (savedPosts) {
      const posts: BlogPost[] = JSON.parse(savedPosts);
      const foundPost = posts.find((p) => p.id === postId);
      if (foundPost) {
        setPost(foundPost);
      }
    }

    // Load likes
    const savedLikes = localStorage.getItem(`post_${postId}_likes`);
    if (savedLikes) {
      setLikeCount(parseInt(savedLikes));
    }

    const savedLiked = localStorage.getItem(`post_${postId}_liked`);
    setLiked(savedLiked === 'true');

    // Load comments
    const savedComments = localStorage.getItem(`post_${postId}_comments`);
    if (savedComments) {
      setComments(JSON.parse(savedComments));
    }

    // Scroll progress
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = (scrollTop / docHeight) * 100;
      setScrollProgress(progress);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [postId]);

  const handleLike = () => {
    const newLiked = !liked;
    const newCount = likeCount + (newLiked ? 1 : -1);
    setLiked(newLiked);
    setLikeCount(newCount);
    localStorage.setItem(`post_${postId}_likes`, newCount.toString());
    localStorage.setItem(`post_${postId}_liked`, newLiked.toString());
  };

  const handleCommentLike = (commentId: number) => {
    const newLiked = !commentLikes[commentId];
    setCommentLikes({ ...commentLikes, [commentId]: newLiked });

    const updatedComments = comments.map((comment) => {
      if (comment.id === commentId) {
        return { ...comment, likes: comment.likes + (newLiked ? 1 : -1) };
      }
      return comment;
    });

    setComments(updatedComments);
    localStorage.setItem(`post_${postId}_comments`, JSON.stringify(updatedComments));
  };

  const handleSubmitComment = (e: React.FormEvent) => {
    e.preventDefault();
    if (newComment.name && newComment.message) {
      const comment: Comment = {
        id: Date.now(),
        postId,
        name: newComment.name,
        email: newComment.email,
        message: newComment.message,
        date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
        likes: 0,
      };

      const updatedComments = [...comments, comment];
      setComments(updatedComments);
      localStorage.setItem(`post_${postId}_comments`, JSON.stringify(updatedComments));
      setNewComment({ name: '', email: '', message: '' });
    }
  };

  if (!post) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-muted-foreground">Post not found</p>
      </div>
    );
  }

  const relatedPosts: BlogPost[] = [];
  const savedPosts = localStorage.getItem('blogPosts');
  if (savedPosts) {
    const allPosts: BlogPost[] = JSON.parse(savedPosts);
    relatedPosts.push(
      ...allPosts
        .filter((p) => p.id !== postId && p.category === post.category)
        .slice(0, 3)
    );
  }

  const articleSchema = createArticleSchema({
    headline: post.title,
    description: post.excerpt,
    image: post.image,
    datePublished: post.date,
    author: post.author || 'Fase Fort Editorial Team',
  });

  return (
    <div className="w-full">
      <SEO
        title={`${post.title} – Fase Fort Blog`}
        description={post.excerpt}
        canonical={`https://www.fasefort.ng/blog/${postId}`}
        schema={articleSchema}
      />

      {/* Reading Progress Bar */}
      <div className="fixed top-0 left-0 right-0 h-1 bg-secondary z-50">
        <motion.div
          className="h-full bg-primary"
          style={{ width: `${scrollProgress}%` }}
          initial={{ width: 0 }}
          animate={{ width: `${scrollProgress}%` }}
          transition={{ duration: 0.1 }}
        />
      </div>

      {/* Back Button */}
      <div className="bg-secondary border-b border-border">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <button
            onClick={onBack}
            className="inline-flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors group"
          >
            <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
            Back to Blog
          </button>
        </div>
      </div>

      {/* Hero Image */}
      <section className="relative h-[60vh] overflow-hidden">
        <ImageWithFallback
          src={post.image}
          alt={post.title}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />
      </section>

      {/* Article Content */}
      <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 -mt-32 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="bg-card rounded-2xl p-8 md:p-12 shadow-2xl"
        >
          {/* Meta */}
          <div className="flex flex-wrap items-center gap-4 mb-6">
            <span className="px-4 py-1.5 bg-primary/10 text-primary rounded-full text-sm">
              <Tag className="w-3 h-3 inline mr-1" />
              {post.category}
            </span>
            <span className="text-muted-foreground text-sm flex items-center gap-1">
              <Calendar className="w-4 h-4" />
              {post.date}
            </span>
            <span className="text-muted-foreground text-sm">{post.readTime}</span>
          </div>

          {/* Title */}
          <h1 className="mb-6 text-4xl md:text-5xl tracking-tight">{post.title}</h1>

          {/* Author */}
          <div className="flex items-center gap-3 pb-8 mb-8 border-b border-border">
            <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
              <User className="w-6 h-6 text-primary" />
            </div>
            <div>
              <p className="font-medium">{post.author || 'Fase Fort Editorial Team'}</p>
              <p className="text-sm text-muted-foreground">Author</p>
            </div>
          </div>

          {/* Content */}
          <div className="prose prose-lg max-w-none mb-12">
            <p className="text-lg leading-relaxed text-muted-foreground mb-6">{post.excerpt}</p>
            
            {post.content ? (
              <div dangerouslySetInnerHTML={{ __html: post.content }} />
            ) : (
              <>
                <p className="leading-relaxed mb-6">
                  Nigerian textile making represents centuries of cultural heritage, innovation, and artistic
                  expression. From the intricate patterns of Adire to the bold geometry of Aso Oke, each
                  technique carries with it stories passed down through generations of master artisans.
                </p>
                <p className="leading-relaxed mb-6">
                  At Fase Fort, we believe in honoring these traditions while exploring their potential in
                  contemporary design. Our partnerships with local artisans create a bridge between ancestral
                  knowledge and modern aesthetic sensibilities, resulting in pieces that speak to both heritage
                  and innovation.
                </p>
                <h2 className="mt-12 mb-6">The Process</h2>
                <p className="leading-relaxed mb-6">
                  Each collection begins with extensive research and collaboration. We spend time in workshops
                  across Nigeria, learning from master craftspeople who have dedicated their lives to perfecting
                  their techniques. This immersive approach ensures authenticity and respect for the craft.
                </p>
                <p className="leading-relaxed mb-6">
                  The result is not just fashion—it's wearable art that tells a story. Every stitch, every dye
                  bath, every weave pattern carries meaning and purpose. We're not just creating products; we're
                  preserving and evolving a rich cultural legacy.
                </p>
              </>
            )}
          </div>

          {/* Tags */}
          {post.tags && post.tags.length > 0 && (
            <div className="flex flex-wrap gap-2 mb-8 pb-8 border-b border-border">
              {post.tags.map((tag, index) => (
                <span
                  key={index}
                  className="px-3 py-1 bg-secondary text-sm rounded-lg hover:bg-primary/10 transition-colors cursor-pointer"
                >
                  #{tag}
                </span>
              ))}
            </div>
          )}

          {/* Like & Share Actions */}
          <div className="flex items-center gap-4 mb-12 pb-12 border-b border-border">
            <button
              onClick={handleLike}
              className={`flex items-center gap-2 px-6 py-3 rounded-xl transition-all hover:scale-105 ${
                liked
                  ? 'bg-primary text-primary-foreground'
                  : 'bg-secondary text-foreground hover:bg-primary/10'
              }`}
            >
              <Heart className={`w-5 h-5 ${liked ? 'fill-current' : ''}`} />
              <span>{likeCount}</span>
            </button>
            <button className="flex items-center gap-2 px-6 py-3 rounded-xl bg-secondary hover:bg-primary/10 transition-all hover:scale-105">
              <MessageCircle className="w-5 h-5" />
              <span>{comments.length}</span>
            </button>
            <button className="flex items-center gap-2 px-6 py-3 rounded-xl bg-secondary hover:bg-primary/10 transition-all hover:scale-105">
              <Share2 className="w-5 h-5" />
              <span>Share</span>
            </button>
          </div>

          {/* Comments Section */}
          <div className="mb-12">
            <h3 className="mb-8 text-2xl">Comments ({comments.length})</h3>

            {/* Comment Form */}
            <form onSubmit={handleSubmitComment} className="mb-12 p-6 bg-secondary rounded-xl">
              <h4 className="mb-4">Leave a Comment</h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                <input
                  type="text"
                  placeholder="Your Name *"
                  value={newComment.name}
                  onChange={(e) => setNewComment({ ...newComment, name: e.target.value })}
                  required
                  className="px-4 py-3 bg-background border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-primary"
                />
                <input
                  type="email"
                  placeholder="Your Email (optional)"
                  value={newComment.email}
                  onChange={(e) => setNewComment({ ...newComment, email: e.target.value })}
                  className="px-4 py-3 bg-background border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>
              <textarea
                placeholder="Your Comment *"
                value={newComment.message}
                onChange={(e) => setNewComment({ ...newComment, message: e.target.value })}
                required
                rows={4}
                className="w-full px-4 py-3 bg-background border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-primary mb-4"
              />
              <button
                type="submit"
                className="px-6 py-3 bg-primary text-primary-foreground rounded-xl hover:bg-accent transition-all hover:scale-105"
              >
                Post Comment
              </button>
            </form>

            {/* Comments List */}
            <div className="space-y-6">
              {comments.map((comment) => (
                <motion.div
                  key={comment.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="p-6 bg-secondary rounded-xl"
                >
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                        <User className="w-5 h-5 text-primary" />
                      </div>
                      <div>
                        <p className="font-medium">{comment.name}</p>
                        <p className="text-sm text-muted-foreground">{comment.date}</p>
                      </div>
                    </div>
                  </div>
                  <p className="text-muted-foreground mb-3 ml-13">{comment.message}</p>
                  <button
                    onClick={() => handleCommentLike(comment.id)}
                    className={`ml-13 inline-flex items-center gap-1.5 text-sm px-3 py-1.5 rounded-lg transition-all hover:scale-105 ${
                      commentLikes[comment.id]
                        ? 'bg-primary/20 text-primary'
                        : 'bg-background hover:bg-primary/10'
                    }`}
                  >
                    <ThumbsUp className={`w-4 h-4 ${commentLikes[comment.id] ? 'fill-current' : ''}`} />
                    <span>{comment.likes}</span>
                  </button>
                </motion.div>
              ))}
            </div>

            {comments.length === 0 && (
              <p className="text-center text-muted-foreground py-8">
                No comments yet. Be the first to share your thoughts!
              </p>
            )}
          </div>
        </motion.div>
      </article>

      {/* Related Articles */}
      {relatedPosts.length > 0 && (
        <section className="py-24 bg-secondary">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="mb-12 text-3xl tracking-tight">Related Articles</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {relatedPosts.map((relatedPost) => (
                <article
                  key={relatedPost.id}
                  onClick={() => {
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                    window.location.hash = `blog-post-${relatedPost.id}`;
                  }}
                  className="group cursor-pointer"
                >
                  <div className="aspect-[4/3] overflow-hidden bg-background rounded-xl mb-4">
                    <ImageWithFallback
                      src={relatedPost.image}
                      alt={relatedPost.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      loading="lazy"
                    />
                  </div>
                  <div className="flex items-center gap-3 mb-3">
                    <span className="text-xs tracking-widest text-primary uppercase">
                      {relatedPost.category}
                    </span>
                    <span className="text-xs text-muted-foreground">{relatedPost.date}</span>
                  </div>
                  <h3 className="mb-2 text-xl group-hover:text-primary transition-colors">
                    {relatedPost.title}
                  </h3>
                  <p className="text-muted-foreground text-sm">{relatedPost.excerpt}</p>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
