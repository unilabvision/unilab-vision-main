'use client';

import React, { useState, useMemo, useEffect } from 'react';
import CategoryFilter from './CategoryFilter';
import BlogCard from './BlogCard';
import FeaturedBlogCard from './FeaturedBlogCard';
import SearchBar from './SearchBar';
import { UnilabBlogPost } from '@/app/types/unilabBlog';
import { useRouter } from 'next/navigation';

// Function to format date in the desired format based on locale
function formatDate(dateString: string, locale: string): string {
  const date = new Date(dateString);
  
  if (locale === 'tr') {
    // Turkish date format: 25 Temmuz, 2025
    const months = [
      'Ocak', 'Şubat', 'Mart', 'Nisan', 'Mayıs', 'Haziran',
      'Temmuz', 'Ağustos', 'Eylül', 'Ekim', 'Kasım', 'Aralık'
    ];
    return `${date.getDate()} ${months[date.getMonth()]}, ${date.getFullYear()}`;
  } else {
    // English date format: July 25, 2025
    const months = [
      'January', 'February', 'March', 'April', 'May', 'June',
      'July', 'August', 'September', 'October', 'November', 'December'
    ];
    return `${months[date.getMonth()]} ${date.getDate()}, ${date.getFullYear()}`;
  }
}

interface BlogPageProps {
  content: {
    title: string;
    description: string;
    categories: string[];
    posts: UnilabBlogPost[];
    featured: UnilabBlogPost[];
  };
  locale: string;
}

const BlogPage: React.FC<BlogPageProps> = ({ content, locale }) => {
  const router = useRouter();
  const [activeCategory, setActiveCategory] = useState(''); // '' means 'all'
  const [searchQuery, setSearchQuery] = useState('');

  // Format dates for all posts
  const postsWithFormattedDates = useMemo(() => {
    return content.posts.map(post => ({
      ...post,
      formattedDate: formatDate(post.date, locale)
    }));
  }, [content.posts, locale]);

  // Format dates for featured posts
  const featuredPostsWithFormattedDates = useMemo(() => {
    return content.featured.map(post => ({
      ...post,
      formattedDate: formatDate(post.date, locale)
    }));
  }, [content.featured, locale]);

  // Initialize category from URL hash when component mounts
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const hash = window.location.hash.slice(1);
      if (hash && content.categories.includes(hash)) {
        setActiveCategory(hash);
      } else {
        setActiveCategory(''); // Default to 'all'
      }
    }
  }, [content.categories]);

  // Update URL hash when category changes
  const handleCategoryChange = (category: string) => {
    setActiveCategory(category);
    const newHash = category === '' ? '' : `#${category}`;
    router.push(`/${locale}/blog${newHash}`, { scroll: false });
  };
  
  // Filter by category and search
  const filteredPosts = useMemo(() => {
    let filtered = [...postsWithFormattedDates];
    
    // Apply category filter first
    if (activeCategory && activeCategory !== '') {
      filtered = filtered.filter(post => post.category === activeCategory);
    }
    
    // Then apply search filter
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(post => 
        post.title.toLowerCase().includes(query) || 
        post.excerpt.toLowerCase().includes(query) ||
        (post.tags && post.tags.some(tag => tag.toLowerCase().includes(query)))
      );
    }
    
    return filtered;
  }, [postsWithFormattedDates, activeCategory, searchQuery]);

  // Check if showing all posts (no filter)
  const isShowingAll = !activeCategory || activeCategory === '';
  
  return (
    <div className="w-full max-w-7xl mx-auto px-6 sm:px-6 lg:px-8 mt-8">
      {/* Search Bar */}
      <div className="mb-8">
        <SearchBar onSearch={setSearchQuery} locale={locale} />
      </div>
      
      {/* Category Filter */}
      <div className="mb-8">
        <CategoryFilter
          categories={content.categories} // ✅ DOĞRU: sadece kategoriler
          activeCategory={activeCategory}
          onChange={handleCategoryChange}
          locale={locale}
        />
      </div>
      
      <div className="py-8">
        {/* Featured Blog Posts - Only show when no filters are active */}
        {featuredPostsWithFormattedDates.length > 0 && !searchQuery && isShowingAll && (
          <section className="mb-12">
            <div className="mb-8">
              <h2 className="text-2xl font-medium text-neutral-900 dark:text-neutral-100 mb-3">
                {locale === 'tr' ? 'Öne Çıkan Yazılar' : 'Featured Posts'}
              </h2>
              <p className="text-neutral-600 dark:text-neutral-400 max-w-2xl leading-relaxed">
                {locale === 'tr' 
                  ? 'UNILAB Vision platformundaki en güncel ve önemli çalışmalar.' 
                  : 'Our most current and important work in the UNILAB Vision platform.'}
              </p>
            </div>
            
            <div className="space-y-8">
              {featuredPostsWithFormattedDates.map((post) => (
                <FeaturedBlogCard key={post.id} post={post} locale={locale} />
              ))}
            </div>
          </section>
        )}
        
        {/* All Blog Posts */}
        <section className="mb-12">
          <div className="mb-8">
            <h2 className="text-2xl font-medium text-neutral-900 dark:text-neutral-100 mb-3">
              {activeCategory 
                ? `${activeCategory} ${locale === 'tr' ? 'Kategorisi' : 'Category'}`
                : (locale === 'tr' ? 'Tüm Yazılar' : 'All Posts')
              }
            </h2>
            <p className="text-neutral-600 dark:text-neutral-400 max-w-2xl leading-relaxed">
              {searchQuery 
                ? `"${searchQuery}" ${locale === 'tr' ? 'için arama sonuçları' : 'search results'}`
                : (locale === 'tr' ? 'Blog yazılarımızı keşfedin.' : 'Explore our blog posts.')
              }
            </p>
          </div>
          
          {/* Results Count */}
          <div className="mb-6 text-sm text-neutral-500 dark:text-neutral-400">
            {locale === 'tr' 
              ? `${filteredPosts.length} yazı bulundu`
              : `${filteredPosts.length} posts found`
            }
          </div>
          
          {filteredPosts.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredPosts.map((post) => (
                <BlogCard key={post.id} post={post} locale={locale} />
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <div className="text-neutral-400 dark:text-neutral-500 mb-4">
                <svg className="w-16 h-16 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
              </div>
              <h3 className="text-lg font-medium text-neutral-900 dark:text-neutral-100 mb-2">
                {locale === 'tr' ? 'Yazı bulunamadı' : 'No posts found'}
              </h3>
              <p className="text-neutral-600 dark:text-neutral-400 mb-6">
                {locale === 'tr' 
                  ? 'Arama kriterlerinizi değiştirmeyi deneyin.'
                  : 'Try adjusting your search criteria.'}
              </p>
              <button
                onClick={() => {
                  setSearchQuery('');
                  setActiveCategory('');
                }}
                className="inline-flex items-center px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
              >
                {locale === 'tr' ? 'Filtreleri Temizle' : 'Clear Filters'}
              </button>
            </div>
          )}
        </section>
      </div>
    </div>
  );
};

export default BlogPage;