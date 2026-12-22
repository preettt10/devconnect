// src/pages/EditPost.jsx
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { Eye, Edit, ImagePlus, X, Tag } from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import AppLayout from '../components/layout/AppLayout.jsx';
import Input, { Textarea } from '../components/ui/Input.jsx';
import Button from '../components/ui/Button.jsx';
import Badge from '../components/ui/Badge.jsx';
import CodeBlock from '../components/ui/CodeBlock.jsx';
import { PostCardSkeleton } from '../components/ui/Skeleton.jsx';
import { usePost, useUpdatePost } from '../hooks/usePosts.js';
import { useAuth } from '../context/AuthContext.jsx';
import api from '../api/axios.js';
import toast from 'react-hot-toast';

const schema = z.object({
  title: z.string().min(1, 'Title is required').max(150, 'Title too long'),
  content: z.string().min(1, 'Content is required'),
  tagInput: z.string().optional(),
});

const EditPost = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const { data: post, isLoading } = usePost(id);
  const { mutate: updatePost, isPending } = useUpdatePost(id);

  const [preview, setPreview] = useState(false);
  const [tags, setTags] = useState([]);
  const [coverPreview, setCoverPreview] = useState(null);
  const [coverFile, setCoverFile] = useState(null);
  const [deleteCover, setDeleteCover] = useState(false);
  const [uploadingCover, setUploadingCover] = useState(false);

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    reset,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(schema),
  });

  const contentValue = watch('content', '');
  const tagInputValue = watch('tagInput', '');
  const wordCount = contentValue.trim() ? contentValue.trim().split(/\s+/).length : 0;

  useEffect(() => {
    if (post) {
      reset({
        title: post.title,
        content: post.content,
        tagInput: '',
      });
      setTags(post.tags || []);
      setCoverPreview(post.coverImage || null);
    }
  }, [post, reset]);

  useEffect(() => {
    if (post && user && (post.author?._id || post.author) !== user._id) {
      toast.error('You can only edit your own posts');
      navigate(`/posts/${id}`);
    }
  }, [post, user, id, navigate]);

  const addTag = (e) => {
    if ((e.key === 'Enter' || e.key === ',') && tagInputValue.trim()) {
      e.preventDefault();
      const tag = tagInputValue.trim().toLowerCase().replace(/^#/, '');
      if (!tags.includes(tag) && tags.length < 5) {
        setTags((prev) => [...prev, tag]);
      }
      setValue('tagInput', '');
    }
  };

  const removeTag = (tag) => setTags((prev) => prev.filter((t) => t !== tag));

  const handleCoverChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setCoverFile(file);
    setCoverPreview(URL.createObjectURL(file));
    setDeleteCover(false);
  };

  const onSubmit = async ({ title, content }) => {
    const payload = { title, content, tags };
    if (deleteCover) {
      payload.coverImage = '';
    }

    updatePost(payload, {
      onSuccess: async () => {
        if (coverFile) {
          setUploadingCover(true);
          const formData = new FormData();
          formData.append('cover', coverFile);
          try {
            await api.post(`/posts/${id}/cover`, formData, {
              headers: { 'Content-Type': 'multipart/form-data' },
            });
          } catch {
            toast.error('Post updated but cover upload failed');
          } finally {
            setUploadingCover(false);
          }
        }
        navigate(`/posts/${id}`);
      },
    });
  };

  if (isLoading) {
    return (
      <AppLayout sidebar={false}>
        <div className="max-w-3xl mx-auto space-y-5">
          <PostCardSkeleton />
          <PostCardSkeleton />
        </div>
      </AppLayout>
    );
  }

  return (
    <AppLayout sidebar={false}>
      <div className="max-w-3xl mx-auto">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-[var(--color-text-primary)]">
              Edit Post
            </h1>
            <p className="text-xs font-mono text-[var(--color-text-muted)] mt-0.5">
              {wordCount} words · Markdown &amp; fenced code blocks supported
            </p>
          </div>
          <Button
            type="button"
            variant="secondary"
            size="sm"
            onClick={() => setPreview((v) => !v)}
            leftIcon={preview ? <Edit size={14} /> : <Eye size={14} />}
          >
            {preview ? 'Write' : 'Preview'}
          </Button>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
          <div className="card overflow-hidden">
            {coverPreview ? (
              <div className="relative">
                <img src={coverPreview} alt="Cover" className="w-full h-52 object-cover" />
                <button
                  type="button"
                  onClick={() => {
                    setCoverPreview(null);
                    setCoverFile(null);
                    setDeleteCover(true);
                  }}
                  aria-label="Remove cover image"
                  className="absolute top-3 right-3 bg-black/60 rounded-lg p-1.5 hover:bg-black/80 transition-colors cursor-pointer"
                >
                  <X size={16} className="text-white" />
                </button>
              </div>
            ) : (
              <label className="flex flex-col items-center justify-center h-32 cursor-pointer hover:bg-[var(--color-bg-elevated)] transition-colors group">
                <ImagePlus
                  size={24}
                  className="text-[var(--color-text-muted)] group-hover:text-indigo-400 transition-colors mb-1.5"
                />
                <span className="text-xs font-medium text-[var(--color-text-muted)] group-hover:text-[var(--color-text-secondary)] transition-colors">
                  Add a cover image (optional)
                </span>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleCoverChange}
                  className="hidden"
                />
              </label>
            )}
          </div>

          <Input
            placeholder="Post title..."
            className="text-2xl font-bold h-auto py-3.5 bg-transparent border-0 border-b border-[var(--color-border)] rounded-none focus:ring-0 focus:border-indigo-500 px-0"
            error={errors.title?.message}
            {...register('title')}
          />

          <div className="card p-3.5">
            <div className="flex items-center gap-2 flex-wrap">
              <Tag size={15} className="text-[var(--color-text-muted)]" />
              {tags.map((tag) => (
                <Badge key={tag} variant="brand" onClick={() => removeTag(tag)}>
                  #{tag} <X size={10} className="ml-1" />
                </Badge>
              ))}
              {tags.length < 5 && (
                <input
                  type="text"
                  placeholder="Add up to 5 tags (press Enter)..."
                  className="bg-transparent text-sm font-mono text-[var(--color-text-secondary)] placeholder-[var(--color-text-muted)] outline-none flex-1 min-w-36"
                  {...register('tagInput')}
                  onKeyDown={addTag}
                />
              )}
            </div>
          </div>

          {preview ? (
            <div className="card p-6 sm:p-8 prose-devconnect min-h-72 shadow-[var(--shadow-card)]">
              <ReactMarkdown
                remarkPlugins={[remarkGfm]}
                components={{
                  code({ className, children, ...props }) {
                    const match = /language-(\w+)/.exec(className || '');
                    const raw = String(children).replace(/\n$/, '');
                    if (match || raw.includes('\n')) {
                      return <CodeBlock code={raw} language={match?.[1] || 'code'} className="my-4" />;
                    }
                    return (
                      <code className={className} {...props}>
                        {children}
                      </code>
                    );
                  },
                  pre({ children }) {
                    return <>{children}</>;
                  },
                }}
              >
                {contentValue || '*Nothing to preview yet...*'}
              </ReactMarkdown>
            </div>
          ) : (
            <Textarea
              placeholder="Write your post in Markdown..."
              rows={18}
              className="font-mono text-sm leading-relaxed"
              error={errors.content?.message}
              {...register('content')}
            />
          )}

          <div className="flex items-center justify-end gap-3 pb-8">
            <Button type="button" variant="secondary" onClick={() => navigate(-1)}>
              Cancel
            </Button>
            <Button type="submit" isLoading={isPending || uploadingCover}>
              Save Changes
            </Button>
          </div>
        </form>
      </div>
    </AppLayout>
  );
};

export default EditPost;
