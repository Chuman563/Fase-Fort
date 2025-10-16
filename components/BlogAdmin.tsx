import { useState, useEffect } from 'react';
import { Plus, Edit2, Trash2, Save, X } from 'lucide-react';
import { SEO, organizationSchema } from './SEO';

interface BlogPost {
  id: number;
  title: string;
  excerpt: string;
  category: string;
  date: string;
  readTime: string;
  image: string;
  content?: string;
  featured?: boolean;
}

export function BlogAdmin() {
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [isEditing, setIsEditing] = useState(false);
  const [currentPost, setCurrentPost] = useState<BlogPost | null>(null);
  const [password, setPassword] = useState('');
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  // Load posts from localStorage
  useEffect(() => {
    const savedPosts = localStorage.getItem('blogPosts');
    if (savedPosts) {
      setPosts(JSON.parse(savedPosts));
    } else {
      // Initialize with default posts
      const defaultPosts: BlogPost[] = [
        {
          id: 1,
          title: 'The Art of Nigerian Textile Making',
          excerpt: 'Exploring centuries-old techniques that continue to inspire modern design and cultural expression.',
          category: 'Craft',
          date: 'Oct 10, 2025',
          readTime: '5 min read',
          image: 'https://images.unsplash.com/photo-1758188408858-0f5389c35f50?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxBZnJpY2FuJTIwcGF0dGVybiUyMHRleHRpbGVzfGVufDF8fHx8MTc2MDUzODMwNXww&ixlib=rb-4.1.0&q=80&w=1080',
          featured: true,
        },
        {
          id: 2,
          title: 'Sustainable Luxury: A New Paradigm',
          excerpt: 'How artisan-led production is reshaping the fashion industry for a better future.',
          category: 'Sustainability',
          date: 'Oct 5, 2025',
          readTime: '7 min read',
          image: 'https://images.unsplash.com/photo-1593671186131-d58817e7dee0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0ZXh0aWxlJTIwd2VhdmluZyUyMGhhbmRzfGVufDF8fHx8MTc2MDUzODMwNHww&ixlib=rb-4.1.0&q=80&w=1080',
        },
      ];
      setPosts(defaultPosts);
      localStorage.setItem('blogPosts', JSON.stringify(defaultPosts));
    }

    // Check authentication
    const auth = sessionStorage.getItem('blogAdminAuth');
    if (auth === 'true') {
      setIsAuthenticated(true);
    }
  }, []);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    // Simple password check (in production, use proper authentication)
    if (password === 'fasefort2025') {
      setIsAuthenticated(true);
      sessionStorage.setItem('blogAdminAuth', 'true');
    } else {
      alert('Incorrect password');
    }
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    sessionStorage.removeItem('blogAdminAuth');
    setPassword('');
  };

  const savePosts = (updatedPosts: BlogPost[]) => {
    setPosts(updatedPosts);
    localStorage.setItem('blogPosts', JSON.stringify(updatedPosts));
  };

  const handleAddNew = () => {
    setCurrentPost({
      id: Date.now(),
      title: '',
      excerpt: '',
      category: 'Craft',
      date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
      readTime: '5 min read',
      image: 'https://images.unsplash.com/photo-1758188408858-0f5389c35f50?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=1080',
      featured: false,
    });
    setIsEditing(true);
  };

  const handleEdit = (post: BlogPost) => {
    setCurrentPost({ ...post });
    setIsEditing(true);
  };

  const handleDelete = (id: number) => {
    if (confirm('Are you sure you want to delete this post?')) {
      const updatedPosts = posts.filter((p) => p.id !== id);
      savePosts(updatedPosts);
    }
  };

  const handleSave = () => {
    if (!currentPost) return;

    if (!currentPost.title || !currentPost.excerpt) {
      alert('Please fill in all required fields');
      return;
    }

    const existingIndex = posts.findIndex((p) => p.id === currentPost.id);
    let updatedPosts;

    if (existingIndex >= 0) {
      updatedPosts = [...posts];
      updatedPosts[existingIndex] = currentPost;
    } else {
      updatedPosts = [...posts, currentPost];
    }

    savePosts(updatedPosts);
    setIsEditing(false);
    setCurrentPost(null);
  };

  const handleCancel = () => {
    setIsEditing(false);
    setCurrentPost(null);
  };

  if (!isAuthenticated) {
    return (
      <div className="w-full min-h-screen flex items-center justify-center bg-background">
        <SEO
          title="Blog Admin - Fase Fort"
          description="Admin panel for managing Fase Fort blog posts"
          canonical="https://www.fasefort.ng/blog-admin"
          schema={organizationSchema}
        />
        <div className="bg-card border border-border rounded-lg p-8 w-full max-w-md">
          <h1 className="mb-6 text-3xl tracking-tight text-center">Blog Admin Login</h1>
          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label htmlFor="password" className="block mb-2 text-sm">
                Admin Password
              </label>
              <input
                type="password"
                id="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-3 bg-input-background border border-border focus:outline-none focus:ring-2 focus:ring-primary rounded"
                placeholder="Enter password"
              />
            </div>
            <button
              type="submit"
              className="w-full px-6 py-3 bg-primary text-primary-foreground hover:bg-accent transition-colors rounded"
            >
              Login
            </button>
            <p className="text-xs text-muted-foreground text-center mt-4">
              Default password: fasefort2025
            </p>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full min-h-screen bg-background">
      <SEO
        title="Blog Admin - Fase Fort"
        description="Admin panel for managing Fase Fort blog posts"
        canonical="https://www.fasefort.ng/blog-admin"
        schema={organizationSchema}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-4xl tracking-tight">Blog Admin Panel</h1>
          <div className="flex gap-4">
            <button
              onClick={handleAddNew}
              className="px-6 py-3 bg-primary text-primary-foreground hover:bg-accent transition-colors inline-flex items-center gap-2 rounded"
            >
              <Plus className="w-4 h-4" />
              New Post
            </button>
            <button
              onClick={handleLogout}
              className="px-6 py-3 bg-secondary text-secondary-foreground hover:bg-muted transition-colors rounded"
            >
              Logout
            </button>
          </div>
        </div>

        {isEditing && currentPost ? (
          <div className="bg-card border border-border rounded-lg p-8 mb-8">
            <h2 className="mb-6 text-2xl tracking-tight">
              {posts.find((p) => p.id === currentPost.id) ? 'Edit Post' : 'New Post'}
            </h2>
            <div className="space-y-4">
              <div>
                <label className="block mb-2 text-sm">Title *</label>
                <input
                  type="text"
                  value={currentPost.title}
                  onChange={(e) => setCurrentPost({ ...currentPost, title: e.target.value })}
                  className="w-full px-4 py-3 bg-input-background border border-border focus:outline-none focus:ring-2 focus:ring-primary rounded"
                  placeholder="Post title"
                />
              </div>

              <div>
                <label className="block mb-2 text-sm">Excerpt *</label>
                <textarea
                  value={currentPost.excerpt}
                  onChange={(e) => setCurrentPost({ ...currentPost, excerpt: e.target.value })}
                  rows={3}
                  className="w-full px-4 py-3 bg-input-background border border-border focus:outline-none focus:ring-2 focus:ring-primary rounded resize-none"
                  placeholder="Brief description"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label className="block mb-2 text-sm">Category</label>
                  <select
                    value={currentPost.category}
                    onChange={(e) => setCurrentPost({ ...currentPost, category: e.target.value })}
                    className="w-full px-4 py-3 bg-input-background border border-border focus:outline-none focus:ring-2 focus:ring-primary rounded"
                  >
                    <option value="Craft">Craft</option>
                    <option value="Sustainability">Sustainability</option>
                    <option value="People">People</option>
                    <option value="Culture">Culture</option>
                    <option value="Design">Design</option>
                  </select>
                </div>

                <div>
                  <label className="block mb-2 text-sm">Read Time</label>
                  <input
                    type="text"
                    value={currentPost.readTime}
                    onChange={(e) => setCurrentPost({ ...currentPost, readTime: e.target.value })}
                    className="w-full px-4 py-3 bg-input-background border border-border focus:outline-none focus:ring-2 focus:ring-primary rounded"
                    placeholder="5 min read"
                  />
                </div>

                <div className="flex items-end">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={currentPost.featured || false}
                      onChange={(e) =>
                        setCurrentPost({ ...currentPost, featured: e.target.checked })
                      }
                      className="w-4 h-4 text-primary focus:ring-primary"
                    />
                    <span className="text-sm">Featured Post</span>
                  </label>
                </div>
              </div>

              <div>
                <label className="block mb-2 text-sm">Image URL</label>
                <input
                  type="url"
                  value={currentPost.image}
                  onChange={(e) => setCurrentPost({ ...currentPost, image: e.target.value })}
                  className="w-full px-4 py-3 bg-input-background border border-border focus:outline-none focus:ring-2 focus:ring-primary rounded"
                  placeholder="https://..."
                />
              </div>

              <div className="flex gap-4 pt-4">
                <button
                  onClick={handleSave}
                  className="px-6 py-3 bg-primary text-primary-foreground hover:bg-accent transition-colors inline-flex items-center gap-2 rounded"
                >
                  <Save className="w-4 h-4" />
                  Save Post
                </button>
                <button
                  onClick={handleCancel}
                  className="px-6 py-3 bg-secondary text-secondary-foreground hover:bg-muted transition-colors inline-flex items-center gap-2 rounded"
                >
                  <X className="w-4 h-4" />
                  Cancel
                </button>
              </div>
            </div>
          </div>
        ) : null}

        <div className="bg-card border border-border rounded-lg overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-secondary">
                <tr>
                  <th className="px-6 py-4 text-left text-sm tracking-wider">Title</th>
                  <th className="px-6 py-4 text-left text-sm tracking-wider">Category</th>
                  <th className="px-6 py-4 text-left text-sm tracking-wider">Date</th>
                  <th className="px-6 py-4 text-left text-sm tracking-wider">Featured</th>
                  <th className="px-6 py-4 text-right text-sm tracking-wider">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {posts.map((post) => (
                  <tr key={post.id} className="hover:bg-secondary/50 transition-colors">
                    <td className="px-6 py-4">
                      <div className="max-w-xs">
                        <p className="truncate">{post.title}</p>
                        <p className="text-sm text-muted-foreground truncate">{post.excerpt}</p>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className="inline-block px-3 py-1 bg-primary/10 text-primary text-xs rounded-full">
                        {post.category}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-sm text-muted-foreground">{post.date}</td>
                    <td className="px-6 py-4">
                      {post.featured && (
                        <span className="inline-block px-3 py-1 bg-accent/10 text-accent text-xs rounded-full">
                          Featured
                        </span>
                      )}
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex justify-end gap-2">
                        <button
                          onClick={() => handleEdit(post)}
                          className="p-2 text-primary hover:bg-primary/10 rounded transition-colors"
                          aria-label="Edit post"
                        >
                          <Edit2 className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => handleDelete(post.id)}
                          className="p-2 text-destructive hover:bg-destructive/10 rounded transition-colors"
                          aria-label="Delete post"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {posts.length === 0 && (
          <div className="text-center py-12 text-muted-foreground">
            No posts yet. Click "New Post" to create your first blog post.
          </div>
        )}
      </div>
    </div>
  );
}
