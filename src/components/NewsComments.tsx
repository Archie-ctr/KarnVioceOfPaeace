import { useState, useEffect, useCallback } from 'react';
import { supabase } from '@/lib/supabase';
import { ThumbsUp, MessageCircle, Share2, Send, ChevronDown } from 'lucide-react';

interface Comment {
  id: string;
  article_id: string;
  parent_id: string | null;
  commenter_name: string;
  commenter_email?: string;
  avatar_initials?: string;
  content: string;
  likes_count: number;
  created_at: string;
  replies?: Comment[];
  userLiked?: boolean;
}

interface Props {
  articleId: string;
  articleTitle: string;
}

function getSessionId(): string {
  let id = localStorage.getItem('rkarn_session');
  if (!id) {
    id = Math.random().toString(36).slice(2) + Date.now().toString(36);
    localStorage.setItem('rkarn_session', id);
  }
  return id;
}

function timeAgo(dateStr: string): string {
  const diff = (Date.now() - new Date(dateStr).getTime()) / 1000;
  if (diff < 60) return 'just now';
  if (diff < 3600) return `${Math.floor(diff / 60)}m ago`;
  if (diff < 86400) return `${Math.floor(diff / 3600)}h ago`;
  return new Date(dateStr).toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
}

function Avatar({ initials, size = 10 }: { initials?: string; size?: number }) {
  const colors = ['bg-green-600','bg-blue-600','bg-purple-600','bg-orange-500','bg-teal-600','bg-rose-600'];
  const color = colors[(initials?.charCodeAt(0) || 0) % colors.length];
  return (
    <div className={`w-${size} h-${size} rounded-full ${color} text-white flex items-center justify-center text-xs font-bold shrink-0`}>
      {initials || '?'}
    </div>
  );
}

function CommentItem({ comment, articleId, depth = 0 }: { comment: Comment; articleId: string; depth?: number }) {
  const [liked, setLiked] = useState(comment.userLiked || false);
  const [likeCount, setLikeCount] = useState(comment.likes_count);
  const [showReplyBox, setShowReplyBox] = useState(false);
  const [replyText, setReplyText] = useState('');
  const [replyName, setReplyName] = useState('');
  const [replies, setReplies] = useState<Comment[]>(comment.replies || []);
  const [showReplies, setShowReplies] = useState(true);

  const toggleLike = async () => {
    const sessionId = getSessionId();
    if (liked) {
      await supabase.from('news_comment_likes').delete().eq('comment_id', comment.id).eq('session_id', sessionId);
      await supabase.from('news_comments').update({ likes_count: likeCount - 1 }).eq('id', comment.id);
      setLikeCount((c) => c - 1);
    } else {
      await supabase.from('news_comment_likes').insert({ comment_id: comment.id, session_id: sessionId });
      await supabase.from('news_comments').update({ likes_count: likeCount + 1 }).eq('id', comment.id);
      setLikeCount((c) => c + 1);
    }
    setLiked(!liked);
  };

  const submitReply = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!replyText.trim() || !replyName.trim()) return;
    const initials = replyName.trim().split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase();
    const { data } = await supabase.from('news_comments').insert({
      article_id: articleId,
      parent_id: comment.id,
      commenter_name: replyName.trim(),
      avatar_initials: initials,
      content: replyText.trim(),
    }).select().single();
    if (data) {
      setReplies((prev) => [...prev, data as Comment]);
    }
    setReplyText('');
    setShowReplyBox(false);
    setShowReplies(true);
  };

  return (
    <div className={depth > 0 ? 'mt-3 ml-10 sm:ml-12' : ''}>
      <div className="flex gap-2.5">
        <Avatar initials={comment.avatar_initials || comment.commenter_name.slice(0,2).toUpperCase()} size={depth === 0 ? 10 : 9} />
        <div className="flex-1 min-w-0">
          {/* Comment bubble */}
          <div className="bg-[#F0F2F5] rounded-2xl px-4 py-2.5 inline-block max-w-full">
            <div className="font-semibold text-[#050505] text-sm leading-tight">{comment.commenter_name}</div>
            <p className="text-sm text-[#050505] mt-1 leading-snug">{comment.content}</p>
          </div>
          {/* Action row */}
          <div className="flex items-center gap-4 mt-1.5 ml-1">
            <button
              onClick={toggleLike}
              className={`text-xs font-semibold transition-colors ${liked ? 'text-[#0B4D2B]' : 'text-[#65676B] hover:text-[#0B4D2B]'}`}
            >
              Like
            </button>
            {depth === 0 && (
              <button
                onClick={() => setShowReplyBox(!showReplyBox)}
                className="text-xs font-semibold text-[#65676B] hover:text-[#0B4D2B] transition-colors"
              >
                Reply
              </button>
            )}
            <span className="text-xs text-[#65676B]">{timeAgo(comment.created_at)}</span>
            {likeCount > 0 && (
              <div className="flex items-center gap-1 ml-auto">
                <div className="w-4.5 h-4.5 rounded-full bg-[#0B4D2B] flex items-center justify-center">
                  <ThumbsUp className="w-2.5 h-2.5 text-white fill-current" />
                </div>
                <span className="text-xs text-[#65676B]">{likeCount}</span>
              </div>
            )}
          </div>

          {/* Reply box */}
          {showReplyBox && (
            <form onSubmit={submitReply} className="mt-2 ml-1 flex flex-col gap-2">
              <input
                type="text"
                placeholder="Your name"
                value={replyName}
                onChange={(e) => setReplyName(e.target.value)}
                className="text-sm px-3 py-2 rounded-full border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#0B4D2B] bg-[#F0F2F5]"
              />
              <div className="flex gap-2">
                <input
                  type="text"
                  placeholder="Write a reply..."
                  value={replyText}
                  onChange={(e) => setReplyText(e.target.value)}
                  className="flex-1 text-sm px-3 py-2 rounded-full border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#0B4D2B] bg-[#F0F2F5]"
                />
                <button type="submit" className="w-9 h-9 rounded-full bg-[#0B4D2B] text-white flex items-center justify-center hover:bg-[#0d5c33]">
                  <Send className="w-4 h-4" />
                </button>
              </div>
            </form>
          )}

          {/* Replies */}
          {replies.length > 0 && (
            <div>
              {!showReplies && (
                <button onClick={() => setShowReplies(true)} className="flex items-center gap-1 mt-2 ml-1 text-xs font-semibold text-[#65676B] hover:text-[#0B4D2B]">
                  <ChevronDown className="w-3.5 h-3.5" />
                  {replies.length} {replies.length === 1 ? 'reply' : 'replies'}
                </button>
              )}
              {showReplies && replies.map((reply) => (
                <CommentItem key={reply.id} comment={reply} articleId={articleId} depth={depth + 1} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default function NewsComments({ articleId, articleTitle }: Props) {
  const [comments, setComments] = useState<Comment[]>([]);
  const [loading, setLoading] = useState(true);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [text, setText] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [liked, setLiked] = useState(false);
  const [likeCount, setLikeCount] = useState(0);
  const [shareText, setShareText] = useState('Share');
  const sessionId = getSessionId();

  const loadComments = useCallback(async () => {
    const { data } = await supabase
      .from('news_comments')
      .select('*')
      .eq('article_id', articleId)
      .is('parent_id', null)
      .eq('is_approved', true)
      .order('created_at', { ascending: false });

    const topLevel = (data || []) as Comment[];

    // Load replies for each top-level comment
    if (topLevel.length > 0) {
      const ids = topLevel.map((c) => c.id);
      const { data: replies } = await supabase
        .from('news_comments')
        .select('*')
        .in('parent_id', ids)
        .order('created_at', { ascending: true });

      // Load liked comments for this session
      const { data: likedComments } = await supabase
        .from('news_comment_likes')
        .select('comment_id')
        .eq('session_id', sessionId)
        .in('comment_id', [...ids, ...((replies || []).map((r: any) => r.id))]);

      const likedSet = new Set((likedComments || []).map((l: any) => l.comment_id));

      const withReplies = topLevel.map((c) => ({
        ...c,
        userLiked: likedSet.has(c.id),
        replies: ((replies || []) as Comment[])
          .filter((r) => r.parent_id === c.id)
          .map((r) => ({ ...r, userLiked: likedSet.has(r.id) })),
      }));

      setComments(withReplies);
    } else {
      setComments([]);
    }
    setLoading(false);
  }, [articleId, sessionId]);

  useEffect(() => {
    loadComments();
    // Load article reaction
    supabase
      .from('news_article_reactions')
      .select('id', { count: 'exact' })
      .eq('article_id', articleId)
      .then(({ count }) => setLikeCount(count || 0));
    supabase
      .from('news_article_reactions')
      .select('id')
      .eq('article_id', articleId)
      .eq('session_id', sessionId)
      .maybeSingle()
      .then(({ data }) => setLiked(!!data));
  }, [articleId, loadComments, sessionId]);

  const toggleArticleLike = async () => {
    if (liked) {
      await supabase.from('news_article_reactions').delete().eq('article_id', articleId).eq('session_id', sessionId);
      setLikeCount((c) => c - 1);
    } else {
      await supabase.from('news_article_reactions').insert({ article_id: articleId, session_id: sessionId, reaction_type: 'like' });
      setLikeCount((c) => c + 1);
    }
    setLiked(!liked);
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({ title: articleTitle, url: window.location.href });
    } else {
      navigator.clipboard.writeText(window.location.href);
      setShareText('Copied!');
      setTimeout(() => setShareText('Share'), 2000);
    }
  };

  const submitComment = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!text.trim() || !name.trim()) return;
    setSubmitting(true);
    const initials = name.trim().split(' ').map((n) => n[0]).join('').slice(0, 2).toUpperCase();
    const { data } = await supabase.from('news_comments').insert({
      article_id: articleId,
      commenter_name: name.trim(),
      commenter_email: email.trim() || null,
      avatar_initials: initials,
      content: text.trim(),
    }).select().single();
    if (data) {
      setComments((prev) => [{ ...(data as Comment), replies: [], userLiked: false }, ...prev]);
    }
    setText('');
    setSubmitting(false);
  };

  const totalComments = comments.length + comments.reduce((s, c) => s + (c.replies?.length || 0), 0);

  return (
    <div className="border-t border-gray-100 pt-6">
      {/* Reaction bar */}
      <div className="flex items-center justify-between pb-3 border-b border-gray-100 mb-4">
        {likeCount > 0 ? (
          <div className="flex items-center gap-1.5">
            <div className="flex">
              <div className="w-5 h-5 rounded-full bg-[#0B4D2B] flex items-center justify-center ring-2 ring-white">
                <ThumbsUp className="w-3 h-3 text-white fill-current" />
              </div>
            </div>
            <span className="text-sm text-gray-500">{likeCount} {likeCount === 1 ? 'Like' : 'Likes'}</span>
          </div>
        ) : <div />}
        {totalComments > 0 && (
          <span className="text-sm text-gray-500">{totalComments} {totalComments === 1 ? 'comment' : 'comments'}</span>
        )}
      </div>

      {/* Action buttons */}
      <div className="grid grid-cols-3 gap-1 mb-4 pb-4 border-b border-gray-100">
        <button
          onClick={toggleArticleLike}
          className={`flex items-center justify-center gap-2 py-2.5 rounded-lg text-sm font-semibold transition-colors ${liked ? 'text-[#0B4D2B] bg-green-50' : 'text-[#65676B] hover:bg-gray-50'}`}
        >
          <ThumbsUp className={`w-4 h-4 ${liked ? 'fill-[#0B4D2B]' : ''}`} />
          Like
        </button>
        <button className="flex items-center justify-center gap-2 py-2.5 rounded-lg text-sm font-semibold text-[#65676B] hover:bg-gray-50">
          <MessageCircle className="w-4 h-4" />
          Comment
        </button>
        <button onClick={handleShare} className="flex items-center justify-center gap-2 py-2.5 rounded-lg text-sm font-semibold text-[#65676B] hover:bg-gray-50">
          <Share2 className="w-4 h-4" />
          {shareText}
        </button>
      </div>

      {/* Comment input */}
      <form onSubmit={submitComment} className="mb-6">
        <div className="flex gap-2.5 mb-3">
          <div className="w-10 h-10 rounded-full bg-[#0B4D2B] text-white flex items-center justify-center text-xs font-bold shrink-0">
            {name ? name.split(' ').map(n => n[0]).join('').slice(0,2).toUpperCase() : '?'}
          </div>
          <div className="flex-1 space-y-2">
            <div className="grid sm:grid-cols-2 gap-2">
              <input
                type="text"
                placeholder="Your name *"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                className="px-4 py-2.5 rounded-full bg-[#F0F2F5] border-0 text-sm focus:outline-none focus:ring-2 focus:ring-[#0B4D2B] w-full"
              />
              <input
                type="email"
                placeholder="Email (optional)"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="px-4 py-2.5 rounded-full bg-[#F0F2F5] border-0 text-sm focus:outline-none focus:ring-2 focus:ring-[#0B4D2B] w-full"
              />
            </div>
            <div className="flex gap-2">
              <input
                type="text"
                placeholder="Write a comment..."
                value={text}
                onChange={(e) => setText(e.target.value)}
                required
                className="flex-1 px-4 py-2.5 rounded-full bg-[#F0F2F5] border-0 text-sm focus:outline-none focus:ring-2 focus:ring-[#0B4D2B]"
              />
              <button
                type="submit"
                disabled={submitting || !text.trim() || !name.trim()}
                className="w-10 h-10 rounded-full bg-[#0B4D2B] text-white flex items-center justify-center hover:bg-[#0d5c33] transition-colors disabled:opacity-40"
              >
                <Send className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </form>

      {/* Comments list */}
      {loading ? (
        <div className="space-y-4">
          {[...Array(2)].map((_, i) => (
            <div key={i} className="flex gap-3 animate-pulse">
              <div className="w-10 h-10 rounded-full bg-gray-200" />
              <div className="flex-1 space-y-2">
                <div className="h-14 rounded-2xl bg-gray-100 w-3/4" />
                <div className="h-3 bg-gray-100 rounded w-32" />
              </div>
            </div>
          ))}
        </div>
      ) : comments.length === 0 ? (
        <div className="text-center py-8 text-gray-400 text-sm">Be the first to comment on this story.</div>
      ) : (
        <div className="space-y-4">
          {comments.map((comment) => (
            <CommentItem key={comment.id} comment={comment} articleId={articleId} />
          ))}
        </div>
      )}
    </div>
  );
}
