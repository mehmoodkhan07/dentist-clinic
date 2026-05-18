'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Calendar, ArrowRight, BookOpen } from 'lucide-react';

interface BlogType {
  _id: string;
  title: string;
  slug: string;
  excerpt: string;
  coverImage: string;
  category: string;
  publishedAt: string;
  author: {
    name: string;
    avatar: string;
  };
}

export default function BlogSection() {
  const [blogs, setBlogs] = useState<BlogType[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchBlogs = async () => {
      try {
        const res = await fetch('/api/blogs?limit=3');
        if (res.ok) {
          const data = await res.json();
          if (data.blogs && data.blogs.length > 0) {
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



  const formatDate = (dateStr: string) => {
    try {
      const date = new Date(dateStr);
      return date.toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
      });
    } catch (e) {
      return 'May 18, 2026';
    }
  };

  return (
    <section className="w-full bg-white py-20 lg:py-28 px-6 md:px-12 select-none border-b border-card-border">
      <div className="max-w-7xl mx-auto flex flex-col">
        
        {/* Header Block with Inline Navigation */}
        <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between gap-6 mb-16">
          <div className="text-left max-w-xl">
            <span className="inline-block bg-primary/10 text-primary text-[10px] font-bold tracking-[0.15em] uppercase px-4 py-1.5 rounded-full mb-4">
              Latest Blog News
            </span>
            <h2 className="font-sans font-bold text-3xl text-text-primary">
              Stay Updated With Modern Dental Insights
            </h2>
          </div>

          <Link
            href="/blog"
            className="flex items-center gap-1.5 font-sans font-semibold text-xs text-primary hover:text-accent transition-colors shrink-0 group"
          >
            <span>View All Posts</span>
            <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        {/* Blogs Grid (3 Columns) or Empty State */}
        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 w-full">
            {Array(3).fill(0).map((_, i) => (
              <div key={i} className="bg-light-gray-bg rounded-2xl h-[360px] border border-card-border animate-pulse" />
            ))}
          </div>
        ) : blogs.length === 0 ? (
          <div className="w-full py-16 bg-light-gray-bg rounded-3xl border border-card-border text-center flex flex-col items-center justify-center gap-3">
            <BookOpen size={36} className="text-text-secondary/40" />
            <p className="font-sans font-medium text-sm text-text-secondary">No blog posts available at the moment.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 w-full">
            {blogs.map((blog) => (
              <article
                key={blog._id}
                className="bg-light-gray-bg border border-card-border rounded-2xl overflow-hidden shadow-sm hover-lift flex flex-col text-left"
              >
                {/* Cover Image */}
                <div className="h-[180px] w-full overflow-hidden bg-white relative">
                  <img
                    src={blog.coverImage || 'https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?w=500'}
                    alt={blog.title}
                    className="w-full h-full object-cover hover:scale-102 transition-transform duration-500"
                  />
                  
                  {/* Category tag */}
                  <div className="absolute top-4 left-4 bg-primary text-white rounded-md py-1 px-3 text-[9px] font-bold uppercase tracking-wider">
                    {blog.category}
                  </div>
                </div>

                {/* Info Panel */}
                <div className="p-5 flex flex-col flex-grow">
                  {/* Date details */}
                  <div className="flex items-center gap-1.5 text-text-secondary/60 text-[10px] font-mono mb-2.5">
                    <Calendar size={11} />
                    <span>{formatDate(blog.publishedAt)}</span>
                  </div>

                  <h3 className="font-sans font-bold text-sm text-text-primary line-clamp-2 leading-snug mb-3 hover:text-primary transition-colors">
                    <Link href={`/blog/${blog.slug}`}>{blog.title}</Link>
                  </h3>

                  <p className="font-sans text-[11px] text-text-secondary line-clamp-3 leading-relaxed mb-6 select-text">
                    {blog.excerpt}
                  </p>

                  {/* Footer metadata: Author info */}
                  <div className="flex items-center justify-between border-t border-card-border/60 pt-4 mt-auto">
                    <div className="flex items-center gap-2.5">
                      <div className="w-7 h-7 rounded-full overflow-hidden border border-card-border shrink-0">
                        <img
                          src={blog.author.avatar || 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=80'}
                          alt={blog.author.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <span className="font-sans font-semibold text-[10px] text-text-primary">
                        {blog.author.name}
                      </span>
                    </div>

                    <Link
                      href={`/blog/${blog.slug}`}
                      className="flex items-center gap-1 font-sans font-bold text-[9px] text-primary hover:text-accent transition-colors"
                    >
                      <span>Read More</span>
                      <ArrowRight size={10} />
                    </Link>
                  </div>

                </div>
              </article>
            ))}
          </div>
        )}

      </div>
    </section>
  );
}
