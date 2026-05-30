'use client';

import { useState, useEffect } from 'react';
import { useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import { ArrowLeft, BookOpen, Plus, Trash2, CheckCircle, HelpCircle } from 'lucide-react';
import Link from 'next/link';

interface DocType {
  _id: string;
  title: string;
  category: 'Clinic Info' | 'Services' | 'Doctors' | 'Policies' | 'FAQ' | 'Aftercare' | 'Pricing';
  content: string;
  tags: string[];
}

export default function AIKnowledgeDashboard() {
  const { data: session, status } = useSession();
  const router = useRouter();

  const [docs, setDocs] = useState<DocType[]>([]);
  const [loading, setLoading] = useState(true);

  // Form states
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState<'Clinic Info' | 'Services' | 'Doctors' | 'Policies' | 'FAQ' | 'Aftercare' | 'Pricing'>('FAQ');
  const [content, setContent] = useState('');
  const [tagsStr, setTagsStr] = useState('');
  const [formLoading, setFormLoading] = useState(false);

  // Load articles from DB
  const loadKnowledgeDocs = async () => {
    try {
      const res = await fetch('/api/admin/knowledge');
      if (res.ok) {
        const data = await res.json();
        setDocs(data.docs || []);
      }
    } catch (err) {
      console.error('Error fetching knowledge docs:', err);
    } finally {
      setLoading(false);
    }
  };

  // Authenticate admin access
  useEffect(() => {
    if (status === 'authenticated') {
      if ((session.user as any).role !== 'admin') {
        router.push('/dashboard');
      } else {
        loadKnowledgeDocs();
      }
    } else if (status === 'unauthenticated') {
      router.push('/login');
    }
  }, [status]);

  // Create new article
  const handleAddDoc = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !content || formLoading) return;
    setFormLoading(true);

    const tags = tagsStr.split(',').map(t => t.trim().toLowerCase()).filter(t => t.length > 0);

    try {
      const res = await fetch('/api/admin/knowledge', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ title, category, content, tags })
      });

      if (res.ok) {
        setTitle('');
        setContent('');
        setTagsStr('');
        loadKnowledgeDocs();
      }
    } catch (err) {
      console.error('Create doc error:', err);
    } finally {
      setFormLoading(false);
    }
  };

  // Delete an article
  const handleDeleteDoc = async (id: string) => {
    if (!confirm('Are you sure you want to remove this article from Aria\'s RAG index?')) return;
    try {
      const res = await fetch(`/api/admin/knowledge?id=${id}`, {
        method: 'DELETE'
      });
      if (res.ok) {
        loadKnowledgeDocs();
      }
    } catch (err) {
      console.error('Delete doc error:', err);
    }
  };

  if (status === 'loading' || loading) {
    return (
      <div className="min-h-screen bg-light-gray-bg flex items-center justify-center py-20 select-none">
        <div className="flex flex-col items-center">
          <span className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin" />
          <span className="text-xs text-text-secondary mt-3">Accessing clinical index tables...</span>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-light-gray-bg py-12 px-6 md:px-12 relative z-10 text-left font-sans select-none">
      <div className="max-w-7xl mx-auto flex flex-col gap-8">
        
        {/* Header Breadcrumbs */}
        <div className="flex items-center gap-3.5 pb-4 border-b border-card-border">
          <Link
            href="/admin"
            className="w-9 h-9 rounded-full bg-white border border-card-border flex items-center justify-center text-text-secondary hover:text-primary transition-colors cursor-pointer"
          >
            <ArrowLeft size={16} />
          </Link>
          <div className="flex flex-col text-left">
            <span className="text-[10px] font-bold text-primary uppercase tracking-[0.2em]">ADMIN PORTAL / KNOWLEDGE BASE</span>
            <h1 className="font-serif text-2xl md:text-3xl text-text-primary mt-0.5">Aria Knowledge Manager</h1>
          </div>
        </div>

        {/* Console Content split panels */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 text-left">
          
          {/* LEFT: Add Knowledge Article Form (5/12 width) */}
          <div className="lg:col-span-5 bg-white border border-card-border rounded-3xl p-6 shadow-sm self-start">
            <h4 className="font-sans font-bold text-sm text-text-primary mb-5 flex items-center gap-2 select-none">
              <BookOpen size={16} className="text-primary" />
              <span>Index Clinical Document</span>
            </h4>

            <form onSubmit={handleAddDoc} className="flex flex-col gap-4">
              <div className="flex flex-col gap-1.5">
                <label className="font-sans text-xs font-semibold text-text-primary">Article Title</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Sedation Dentistry guidelines"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="bg-light-gray-bg border border-card-border rounded-full py-3 px-4 text-xs text-text-primary outline-none focus:border-primary transition-colors"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="font-sans text-xs font-semibold text-text-primary">Operational Category</label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value as any)}
                  className="bg-light-gray-bg border border-card-border rounded-full py-3 px-4 text-xs text-text-primary outline-none focus:border-primary transition-colors"
                >
                  <option value="FAQ">FAQ</option>
                  <option value="Clinic Info">Clinic Info</option>
                  <option value="Services">Services</option>
                  <option value="Doctors">Doctors</option>
                  <option value="Policies">Policies</option>
                  <option value="Aftercare">Aftercare</option>
                  <option value="Pricing">Pricing</option>
                </select>
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="font-sans text-xs font-semibold text-text-primary">Body / Content Guidelines</label>
                <textarea
                  rows={6}
                  required
                  placeholder="Write clear, informative content Aria will query during conversations..."
                  value={content}
                  onChange={(e) => setContent(e.target.value)}
                  className="bg-light-gray-bg border border-card-border rounded-2xl py-3 px-4 text-xs text-text-primary outline-none focus:border-primary transition-colors resize-none leading-relaxed"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="font-sans text-xs font-semibold text-text-primary">Indexing tags (separated by commas)</label>
                <input
                  type="text"
                  placeholder="sedation, pain, sleep, nitrous"
                  value={tagsStr}
                  onChange={(e) => setTagsStr(e.target.value)}
                  className="bg-light-gray-bg border border-card-border rounded-full py-3 px-4 text-xs text-text-primary outline-none focus:border-primary transition-colors"
                />
              </div>

              <button
                type="submit"
                disabled={formLoading}
                className="bg-primary hover:bg-primary/95 text-white font-sans font-semibold text-xs rounded-full py-3.5 flex items-center justify-center gap-2 hover:shadow-md transition-all duration-300 mt-2 cursor-pointer disabled:bg-primary/50 select-none"
              >
                {formLoading ? (
                  <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                ) : (
                  <>
                    <Plus size={14} />
                    <span>Sync & Index to Aria ✓</span>
                  </>
                )}
              </button>
            </form>
          </div>

          {/* RIGHT: Active Articles directory logs list (7/12 width) */}
          <div className="lg:col-span-7 bg-white border border-card-border rounded-3xl p-6 shadow-sm overflow-hidden flex flex-col gap-5">
            <h4 className="font-sans font-bold text-sm text-text-primary select-none flex items-center gap-2">
              <CheckCircle size={16} className="text-success" />
              <span>Aria&apos;s active RAG Index Directory</span>
            </h4>

            <div className="flex flex-col gap-4 max-h-[520px] overflow-y-auto pr-1">
              {docs.length === 0 ? (
                <div className="p-12 text-center flex flex-col items-center justify-center my-auto">
                  <HelpCircle size={32} className="text-card-border mb-3" />
                  <span className="font-sans text-xs text-text-secondary">No custom RAG articles indexed yet.</span>
                </div>
              ) : (
                docs.map((doc) => (
                  <div
                    key={doc._id}
                    className="bg-light-gray-bg border border-card-border rounded-2xl p-4 flex items-start justify-between gap-4"
                  >
                    <div className="flex flex-col text-left">
                      <div className="flex items-center gap-2 select-none">
                        <span className="font-sans font-bold text-xs text-text-primary">{doc.title}</span>
                        <span className="text-[8px] font-bold text-primary bg-primary/10 border border-primary/10 rounded px-1.5 uppercase">
                          {doc.category}
                        </span>
                      </div>
                      <p className="text-[10px] text-text-secondary leading-relaxed mt-2 line-clamp-3 whitespace-pre-line">
                        {doc.content}
                      </p>
                      
                      {doc.tags && doc.tags.length > 0 && (
                        <div className="flex flex-wrap items-center gap-1 mt-2.5 select-none">
                          {doc.tags.map(t => (
                            <span key={t} className="text-[8px] font-semibold text-text-secondary bg-card-border/30 rounded-full px-2 py-0.5">
                              #{t}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>

                    <button
                      onClick={() => handleDeleteDoc(doc._id)}
                      className="p-2 bg-danger/10 text-danger hover:bg-danger hover:text-white rounded-full transition-colors cursor-pointer shrink-0 mt-0.5"
                      title="Delete Article"
                    >
                      <Trash2 size={13} />
                    </button>
                  </div>
                ))
              )}
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}
