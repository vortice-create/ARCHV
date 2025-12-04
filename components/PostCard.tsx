import React from 'react';
import { Post, User } from '../types';
import ReactionBar from './ReactionBar';

interface PostCardProps {
  post: Post;
  user: User;
}

const PostCard: React.FC<PostCardProps> = ({ post, user }) => {
  return (
    <article className="w-full border-b-2 border-black mb-8 last:mb-24 bg-white">
      {/* Header */}
      <div className="flex justify-between items-center px-4 py-3 border-b border-black">
        <div className="flex flex-col">
          <span className="font-bold text-sm uppercase tracking-widest">{user.username}</span>
          <span className="text-[10px] text-gray-500 font-mono">{post.timestamp}</span>
        </div>
        <div className="w-2 h-2 bg-black"></div>
      </div>

      {/* Image */}
      <div className="w-full relative group">
        <img 
          src={post.imageUrl} 
          alt={post.caption} 
          className="w-full h-auto object-cover grayscale-[20%] contrast-110 group-hover:grayscale-0 transition-all duration-500"
          loading="lazy"
        />
        {/* Brutalist overlay decoration */}
        <div className="absolute top-4 right-4 bg-black text-white px-2 py-0.5 text-[10px] font-mono">
          IMG_RAW
        </div>
      </div>

      {/* Caption */}
      <div className="p-4 border-b border-black">
        <p className="font-sans text-sm leading-tight uppercase font-bold tracking-wide">
          {post.caption}
        </p>
      </div>

      {/* Reactions */}
      <ReactionBar initialReactions={post.reactions} />
    </article>
  );
};

export default PostCard;