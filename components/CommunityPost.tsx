import React, { useState } from 'react';
import { CommunityPost as PostType, Comment, MediaType, MediaItem } from '../types';
import UploadForm from './UploadForm'; // Re-use the form for editing

interface CommunityPostProps {
  post: PostType;
  onUpdatePost: (updatedPost: PostType) => void;
}

const FileIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 flex-shrink-0" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M4 4a2 2 0 012-2h4.586A2 2 0 0112 2.586L15.414 6A2 2 0 0116 7.414V16a2 2 0 01-2 2H6a2 2 0 01-2-2V4zm2 6a1 1 0 011-1h6a1 1 0 110 2H7a1 1 0 01-1-1zm1 3a1 1 0 100 2h6a1 1 0 100-2H7z" clipRule="evenodd" /></svg>;
const ImageGrid: React.FC<{ images: MediaItem[] }> = ({ images }) => (
    <div className="grid grid-cols-2 md:grid-cols-3 gap-2 mt-4">
        {images.map((image, index) => (
            <a key={index} href={image.url} target="_blank" rel="noopener noreferrer" className="overflow-hidden rounded-lg group">
                <img src={image.url} alt={`Attachment ${index + 1}`} className="w-full h-40 object-cover transform group-hover:scale-110 transition-transform duration-300" />
            </a>
        ))}
    </div>
);

const FileList: React.FC<{ files: MediaItem[] }> = ({ files }) => (
    <div className="mt-4 space-y-2">
        <h4 className="font-semibold text-brand-dark-blue">Attached Files:</h4>
        <ul className="list-none space-y-2">
            {files.map((file, index) => (
                <li key={index}>
                    <a href={file.url} download target="_blank" rel="noopener noreferrer" className="flex items-center space-x-2 text-brand-cyan hover:underline p-2 bg-brand-light-blue rounded-md transition-colors">
                        <FileIcon />
                        <span>{file.name || `Download File ${index + 1}`}</span>
                    </a>
                </li>
            ))}
        </ul>
    </div>
);


const CommunityPost: React.FC<CommunityPostProps> = ({ post: initialPost, onUpdatePost }) => {
  const [post, setPost] = useState(initialPost);
  const [isLiked, setIsLiked] = useState(false);
  const [showComments, setShowComments] = useState(false);
  const [newComment, setNewComment] = useState('');
  const [isEditing, setIsEditing] = useState(false);

  // Simple mock for user authentication
  const isAuthor = post.author === 'Current User';

  const handleLike = () => {
    const newLikes = isLiked ? post.reactions.likes - 1 : post.reactions.likes + 1;
    const updatedPost = { ...post, reactions: { likes: newLikes } };
    setPost(updatedPost);
    // In a real app, you'd call onUpdatePost here after a successful API call
    setIsLiked(!isLiked);
  };

  const handleAddComment = (e: React.FormEvent) => {
    e.preventDefault();
    if (newComment.trim() === '') return;
    const comment: Comment = { id: Date.now(), author: 'Current User', text: newComment };
    const updatedPost = { ...post, comments: [...post.comments, comment] };
    setPost(updatedPost);
    // In a real app, you'd call onUpdatePost here
    setNewComment('');
  };
  
  const handleUpdatePost = (updatedData: Omit<PostType, 'id' | 'reactions' | 'comments'>) => {
    const updatedPost = { ...post, ...updatedData };
    onUpdatePost(updatedPost); // Call parent handler to update state
    setPost(updatedPost); // Update local state
    setIsEditing(false);
  };

  if (isEditing) {
      return (
          <div className="bg-white rounded-lg shadow-xl p-4 sm:p-8 border border-brand-accent">
              <UploadForm
                  onSubmit={handleUpdatePost}
                  onCancel={() => setIsEditing(false)}
                  existingPost={post}
              />
          </div>
      );
  }

  const images = post.media.filter(m => m.type === MediaType.Image);
  const files = post.media.filter(m => m.type === MediaType.File);

  return (
    <div className="bg-white rounded-lg shadow-xl overflow-hidden border border-gray-200">
      <div className="p-6">
        <div className="flex justify-between items-start">
            <div>
                <div className="flex flex-wrap items-center gap-2 mb-2">
                    <span className="text-xs font-semibold bg-brand-cyan text-white py-1 px-3 rounded-full">{post.subject}</span>
                    <span className="text-xs font-semibold bg-brand-accent text-brand-dark-blue py-1 px-3 rounded-full">{post.topic}</span>
                </div>
                <p className="text-sm text-gray-500 mb-4">Posted by {post.author}</p>
            </div>
            {isAuthor && (
                <button onClick={() => setIsEditing(true)} className="text-sm px-4 py-2 bg-gray-200 hover:bg-gray-300 text-brand-dark-blue rounded-lg font-semibold transition-colors">
                    Edit Post
                </button>
            )}
        </div>

        {post.explanation && <p className="text-brand-text mb-4 whitespace-pre-wrap">{post.explanation}</p>}

        {images.length > 0 && <ImageGrid images={images} />}
        {files.length > 0 && <FileList files={files} />}
        
        <div className="flex items-center space-x-6 text-gray-600 border-t border-b py-2 mt-4">
          <button onClick={handleLike} className={`flex items-center space-x-1 hover:text-rose-500 transition-all duration-200 transform hover:scale-110 ${isLiked ? 'text-rose-500' : ''}`}>
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z" clipRule="evenodd" /></svg>
            <span>{post.reactions.likes} Likes</span>
          </button>
          <button onClick={() => setShowComments(!showComments)} className="flex items-center space-x-1 hover:text-brand-cyan transition-colors duration-200">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M18 10c0 3.866-3.582 7-8 7a8.841 8.841 0 01-4.083-.98L2 17l1.08-3.239A8.958 8.958 0 012 10c0-3.866 3.582-7 8-7s8 3.134 8 7zM4.75 12.375a.75.75 0 01.75-.75h8.5a.75.75 0 010 1.5h-8.5a.75.75 0 01-.75-.75zM4.75 9.375a.75.75 0 01.75-.75h5.5a.75.75 0 010 1.5h-5.5a.75.75 0 01-.75-.75z" clipRule="evenodd" /></svg>
            <span>{post.comments.length} Comments</span>
          </button>
        </div>

        {showComments && (
          <div className="mt-4 space-y-4 animate-fade-in-up">
            {post.comments.map(comment => (
              <div key={comment.id} className="bg-brand-gray p-3 rounded-lg border-l-2 border-brand-cyan">
                <p className="font-semibold text-sm text-brand-dark-blue">{comment.author}</p>
                <p className="text-brand-text">{comment.text}</p>
              </div>
            ))}
            <form onSubmit={handleAddComment} className="flex space-x-2">
              <input 
                type="text"
                value={newComment}
                onChange={(e) => setNewComment(e.target.value)}
                placeholder="Write a comment..."
                className="flex-grow mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-brand-cyan focus:border-brand-cyan"
              />
              <button type="submit" className="px-4 py-2 bg-brand-dark-blue text-white font-semibold rounded-lg shadow-md hover:bg-brand-cyan transition-colors">Reply</button>
            </form>
          </div>
        )}
      </div>
    </div>
  );
};

export default CommunityPost;