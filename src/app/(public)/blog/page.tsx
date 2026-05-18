'use client';

import { useState, useEffect } from 'react';
import { BookOpen, Calendar, Clock, ChevronRight, Search, Sparkles } from 'lucide-react';
import Link from 'next/link';

interface BlogPost {
  title: string;
  category: 'Hygiene' | 'Aesthetics' | 'Clinical';
  date: string;
  readTime: string;
  summary: string;
  content: string;
}

export default function BlogPage() {
  const [blogs, setBlogs] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    const fetchBlogs = async () => {
      try {
        const res = await fetch('/api/blogs?limit=100'); // Fetch all blogs for the page
        if (res.ok) {
          const data = await res.json();
          if (data.blogs) {
            setBlogs(data.blogs);
          }
        }
      } catch (err) {
        console.error('Failed to fetch blogs', err);
      } finally {
        setLoading(false);
      }
    };
    fetchBlogs();
  }, []);

  const categories = ['All', 'Clinical', 'Aesthetics', 'Hygiene', 'Treatment', 'Tips', 'News'];

  // Filtering
  const filteredPosts = blogs.filter((post) => {
    const matchesSearch = post.title?.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          post.excerpt?.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || post.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const formatDate = (dateStr: string) => {
    try {
      const date = new Date(dateStr);
      return date.toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
      });
    } catch (e) {
      return 'Recent';
    }
  };

  return (
    <div className="min-h-screen bg-light-gray-bg relative z-10 py-16 px-6 md:px-12 select-none">
      <div className="max-w-5xl mx-auto flex flex-col gap-12 text-left">
        
        {/* Header Segment */}
        <div className="border-b border-card-border pb-8 flex flex-col gap-3">
          <span className="text-[10px] font-sans font-bold text-primary uppercase tracking-[0.2em]">
            CLINICAL JOURNAL / JOURNAL OF DENTAL PROGRESS
          </span>
          <h1 className="font-serif text-4xl md:text-5xl text-text-primary leading-tight font-normal">
            Organic Precision Journal
          </h1>
          <p className="font-sans text-sm text-text-secondary max-w-xl leading-relaxed mt-2">
            Read comprehensive analyses from our dental specialists on biomaterials, clinical research, microscopic hygiene protocols, and dental aesthetics.
          </p>
        </div>

        {/* Filters Controls Panel */}
        <div className="bg-white border border-card-border rounded-3xl p-6 flex flex-col md:flex-row items-center justify-between gap-6 shadow-sm">
          {/* Search bar */}
          <div className="relative w-full md:max-w-xs">
            <input
              type="text"
              placeholder="Search articles..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-light-gray-bg border border-card-border rounded-full py-3 pl-11 pr-5 text-xs text-text-primary outline-none focus:border-primary transition-colors"
            />
            <Search size={14} className="absolute left-4 top-1/2 -translate-y-1/2 text-text-secondary/60" />
          </div>

          {/* Specialty Categories */}
          <div className="flex flex-wrap items-center gap-2 w-full md:w-auto">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`py-2 px-4 rounded-full text-[10px] font-bold uppercase transition-all duration-200 cursor-pointer ${
                  selectedCategory === cat
                    ? 'bg-primary text-white shadow-md'
                    : 'bg-light-gray-bg text-text-secondary hover:bg-card-border/10'
                }`}
              >
                {cat === 'All' ? 'All Articles' : cat}
              </button>
            ))}
          </div>
        </div>

        {/* Blog Post List */}
        {loading ? (
          <div className="flex flex-col gap-6">
            {Array(3).fill(0).map((_, i) => (
              <div key={i} className="bg-white border border-card-border rounded-3xl p-6 sm:p-8 flex flex-col gap-4 shadow-sm animate-pulse h-48" />
            ))}
          </div>
        ) : filteredPosts.length === 0 ? (
          <div className="py-20 text-center bg-white border border-card-border rounded-3xl">
            <BookOpen size={36} className="text-card-border mx-auto mb-3" />
            <p className="font-sans text-xs text-text-secondary">No clinical journal articles available right now.</p>
          </div>
        ) : (
          <div className="flex flex-col gap-6">
            {filteredPosts.map((post, idx) => (
              <div
                key={post._id || idx}
                className="bg-white border border-card-border rounded-3xl p-6 sm:p-8 flex flex-col gap-4 shadow-sm hover:shadow-md transition-shadow group text-left"
              >
                <div className="flex items-center gap-4 text-[10px] font-sans font-bold select-none">
                  <span className="text-primary uppercase tracking-widest">{post.category}</span>
                  <span className="text-text-secondary/40 border-l border-card-border pl-4 flex items-center gap-1">
                    <Calendar size={11} /> {formatDate(post.publishedAt)}
                  </span>
                  <span className="text-text-secondary/40 border-l border-card-border pl-4 flex items-center gap-1">
                    <Clock size={11} /> {post.readTime || 5} min read
                  </span>
                </div>

                <Link href={`/blog/${post.slug}`}>
                  <h3 className="font-serif text-lg sm:text-2xl text-text-primary leading-snug group-hover:text-primary transition-colors cursor-pointer">
                    {post.title}
                  </h3>
                </Link>

                <p className="font-sans text-xs text-text-secondary leading-relaxed">
                  {post.excerpt}
                </p>

                <div className="flex items-center justify-between border-t border-card-border/40 pt-4 mt-2">
                  <span className="text-[10px] font-sans font-semibold text-text-secondary select-none">
                    Written by {post.author?.name || 'Marsh Clinic Specialists'}
                  </span>
                  <Link href={`/blog/${post.slug}`}>
                    <button className="flex items-center gap-1 font-sans font-bold text-[10px] text-primary hover:text-accent uppercase tracking-wider transition-colors cursor-pointer">
                      <span>Read Article</span>
                      <ChevronRight size={12} />
                    </button>
                  </Link>
                </div>

              </div>
            ))}
          </div>
        )}

      </div>
    </div>
  );
}
