// app/components/pages/blog/FeaturedBlogCard.tsx
import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Calendar } from 'lucide-react';
import { UnilabBlogPost } from '@/app/types/unilabBlog';

interface FeaturedBlogCardProps {
  post: UnilabBlogPost;
  locale: string;
}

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

const FeaturedBlogCard: React.FC<FeaturedBlogCardProps> = ({ post, locale }) => {
  const postUrl = `/${locale}/blog/${post.slug}`;
  
  // Format the post date
  const formattedDate = formatDate(post.date, locale);
  
  // Default image for posts with missing images
  const defaultImage = "/blog/default-image.webp";
  
  return (
    <div className="group relative cursor-pointer bg-white dark:bg-gray-800/90 rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-all duration-300 border border-gray-200 dark:border-gray-700 hover:border-gray-300 dark:hover:border-gray-600">
      {/* Link covering the entire article */}
      <Link href={postUrl} className="absolute inset-0 z-10">
        <span className="sr-only">{post.title}</span>
      </Link>
      
      <div className="grid md:grid-cols-2 gap-0">
        {/* Image section with subtle hover effects */}
        <div className="relative h-full overflow-hidden min-h-[240px] md:min-h-[280px]">
          <Image 
            src={post.image || defaultImage} 
            alt={post.title}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-102"
          />
          
          {/* Subtle overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent opacity-40 group-hover:opacity-60 transition-opacity duration-300"></div>
          
          {/* Category label */}
          <div className="absolute top-4 left-4 z-10">
            <span className="bg-gray-800/80 dark:bg-gray-700/80 backdrop-blur-sm text-white px-3 py-1.5 text-xs font-medium rounded-md">
              {post.category}
            </span>
          </div>
        </div>
        
        {/* Content section */}
        <div className="p-6 relative flex flex-col">
          {/* Subtle line indicator */}
          <div className="absolute left-0 top-0 w-0 h-0.5 bg-gray-400 dark:bg-gray-500 group-hover:w-full transition-all duration-400"></div>
          
          <div className="flex items-center mb-4">
            <span className="text-gray-500 dark:text-gray-400 text-sm flex items-center">
              <Calendar className="w-3.5 h-3.5 mr-1.5" />
              {formattedDate}
            </span>
          </div>
          
          <h3 className="text-xl font-medium text-gray-800 dark:text-gray-200 mb-3 group-hover:text-gray-600 dark:group-hover:text-gray-100 transition-colors duration-300 leading-snug">
            {post.title}
          </h3>
          
          {/* Excerpt */}
          <div className="mb-6 flex-grow">
            <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed">
              {post.excerpt}
            </p>
          </div>
          
          {/* Tags section */}
          {post.tags && post.tags.length > 0 && (
            <div className="flex flex-wrap gap-2 mb-6">
              {post.tags.slice(0, 3).map((tag, index) => (
                <Link 
                  key={index}
                  href={`/${locale}/blog?tag=${encodeURIComponent(tag)}`}
                  className="bg-gray-100 dark:bg-gray-700/50 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600/50 px-2.5 py-1 text-xs rounded-md z-20 pointer-events-auto transition-colors duration-200"
                  onClick={(e) => e.stopPropagation()}
                >
                  {tag}
                </Link>
              ))}
            </div>
          )}
          
          {/* Read more button */}
          <div className="mt-auto relative z-20 pointer-events-none">
            <span className="text-gray-700 dark:text-gray-300 hover:text-gray-900 dark:hover:text-gray-100 text-sm font-medium inline-flex items-center group/link">
              <span>{locale === 'tr' ? 'Devamını Oku' : 'Read More'}</span>
              <ArrowRight className="ml-2 w-4 h-4 transform group-hover:translate-x-1 transition-transform duration-300" />
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FeaturedBlogCard;