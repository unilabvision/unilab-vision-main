// app/components/pages/blog/BlogCard.tsx
import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { UnilabBlogPost } from '@/app/types/unilabBlog';

interface BlogCardProps {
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

const BlogCard: React.FC<BlogCardProps> = ({ post, locale }) => {
  // Format the post date
  const formattedDate = formatDate(post.date, locale);
  
  return (
    <div className="group bg-white dark:bg-gray-800/90 rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-all duration-300 border border-gray-200 dark:border-gray-700 hover:border-gray-300 dark:hover:border-gray-600 flex flex-col h-full">
      {/* Image section with subtle hover effects */}
      <Link href={`/${locale}/blog/${post.slug}`} className="block aspect-[16/9] relative overflow-hidden">
        <Image 
          src={post.image || "/blog/default-image.webp"} 
          alt={post.title}
          width={400}
          height={225}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-102"
        />
        
        {/* Subtle overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent opacity-40 group-hover:opacity-60 transition-opacity duration-300"></div>
        
        {/* Category label */}
        <div className="absolute top-3 left-3 z-10">
          <span className="bg-gray-800/80 dark:bg-gray-700/80 backdrop-blur-sm text-white px-2.5 py-1 text-xs font-medium rounded-md">
            {post.category}
          </span>
        </div>
        
        {/* Date - subtle animation */}
        <div className="absolute bottom-3 right-3 z-10">
          <span className="bg-white/90 dark:bg-gray-800/90 backdrop-blur-sm text-gray-700 dark:text-gray-300 px-2.5 py-1 text-xs rounded-md transform group-hover:translate-y-[-2px] transition-all duration-300">
            {formattedDate}
          </span>
        </div>
      </Link>
      
      {/* Content section */}
      <div className="p-5 flex flex-col flex-grow">
        <Link href={`/${locale}/blog/${post.slug}`} className="block">
          <h3 className="text-lg font-medium text-gray-800 dark:text-gray-200 mb-3 group-hover:text-gray-600 dark:group-hover:text-gray-100 transition-colors duration-300 line-clamp-2">
            {post.title}
          </h3>
        </Link>
        
        <p className="text-gray-600 dark:text-gray-400 text-sm mb-4 line-clamp-3 flex-grow leading-relaxed">
          {post.excerpt}
        </p>
        
        <Link 
          href={`/${locale}/blog/${post.slug}`} 
          className="text-gray-700 dark:text-gray-300 hover:text-gray-900 dark:hover:text-gray-100 text-sm font-medium inline-flex items-center mt-auto group/link"
        >
          <span>{locale === 'tr' ? 'Devamını Oku' : 'Read More'}</span>
          <ArrowRight className="ml-2 w-4 h-4 transform group-hover/link:translate-x-1 transition-transform duration-300" />
        </Link>
      </div>
    </div>
  );
};

export default BlogCard;