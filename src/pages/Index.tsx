import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Plus, RefreshCw } from "lucide-react";
import { PostCard } from "@/components/PostCard";
import { PostForm } from "@/components/PostForm";
import { PostDetail } from "@/components/PostDetail";
import { useToast } from "@/hooks/use-toast";
import { Post } from "@/types/post";
import { Skeleton } from "@/components/ui/skeleton";

const Index = () => {
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingPost, setEditingPost] = useState<Post | undefined>();
  const [selectedPost, setSelectedPost] = useState<Post | null>(null);
  const { toast } = useToast();

  const fetchPosts = async () => {
    setLoading(true);
    try {
      const response = await fetch(
        "https://jsonplaceholder.typicode.com/posts"
      );
      const data = await response.json();
      setPosts(data.slice(0, 10)); // Limit to 10 posts for better UX
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to fetch posts",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPosts();
  }, []);

  const handleCreatePost = async (data: Partial<Post>) => {
    try {
      const response = await fetch(
        "https://jsonplaceholder.typicode.com/posts",
        {
          method: "POST",
          body: JSON.stringify(data),
          headers: {
            "Content-type": "application/json; charset=UTF-8",
          },
        }
      );
      const newPost = await response.json();
      setPosts([newPost, ...posts]);
      toast({
        title: "Success!",
        description: "Post created successfully",
      });
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to create post",
        variant: "destructive",
      });
    }
  };

  const handleUpdatePost = async (data: Partial<Post>) => {
    if (!data.id) return;

    try {
      const response = await fetch(
        `https://jsonplaceholder.typicode.com/posts/${data.id}`,
        {
          method: "PUT",
          body: JSON.stringify(data),
          headers: {
            "Content-type": "application/json; charset=UTF-8",
          },
        }
      );
      const updatedPost = await response.json();
      setPosts(posts.map((p) => (p.id === data.id ? updatedPost : p)));
      toast({
        title: "Success!",
        description: "Post updated successfully",
      });
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to update post",
        variant: "destructive",
      });
    }
  };

  const handleDeletePost = async (id: number) => {
    try {
      await fetch(`https://jsonplaceholder.typicode.com/posts/${id}`, {
        method: "DELETE",
      });
      setPosts(posts.filter((p) => p.id !== id));
      toast({
        title: "Success!",
        description: "Post deleted successfully",
      });
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to delete post",
        variant: "destructive",
      });
    }
  };

  const openEditForm = (post: Post) => {
    setEditingPost(post);
    setIsFormOpen(true);
  };

  const closeForm = () => {
    setIsFormOpen(false);
    setEditingPost(undefined);
  };

  const handleSubmit = async (data: Partial<Post>) => {
    if (editingPost) {
      await handleUpdatePost(data);
    } else {
      await handleCreatePost(data);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <header className="sticky top-0 z-10 bg-card border-b shadow-sm backdrop-blur-sm bg-opacity-95">
        <div className="container max-w-2xl mx-auto px-4 py-4 flex items-center justify-between">
          <h1 className="text-2xl font-bold bg-gradient-primary bg-clip-text text-transparent">
            Social Feed
          </h1>
          <div className="flex gap-2">
            <Button
              variant="outline"
              size="icon"
              onClick={fetchPosts}
              disabled={loading}
            >
              <RefreshCw
                className={`h-4 w-4 ${loading ? "animate-spin" : ""}`}
              />
            </Button>
            <Button
              onClick={() => setIsFormOpen(true)}
              className="bg-gradient-primary hover:opacity-90"
            >
              <Plus className="h-4 w-4 mr-2" />
              New Post
            </Button>
          </div>
        </div>
      </header>

      <main className="container max-w-2xl mx-auto px-4 py-6">
        <div className="space-y-4">
          {loading
            ? Array.from({ length: 5 }).map((_, i) => (
                <div key={i} className="space-y-3 p-6 border rounded-lg">
                  <div className="flex items-center gap-3">
                    <Skeleton className="h-10 w-10 rounded-full" />
                    <div className="space-y-2">
                      <Skeleton className="h-4 w-24" />
                      <Skeleton className="h-3 w-16" />
                    </div>
                  </div>
                  <Skeleton className="h-6 w-3/4" />
                  <Skeleton className="h-20 w-full" />
                </div>
              ))
            : posts.map((post) => (
                <PostCard
                  key={post.id}
                  post={post}
                  onEdit={openEditForm}
                  onDelete={handleDeletePost}
                  onViewComments={(postId) => {
                    const post = posts.find((p) => p.id === postId);
                    setSelectedPost(post || null);
                  }}
                />
              ))}
        </div>
      </main>

      <PostForm
        open={isFormOpen}
        onClose={closeForm}
        onSubmit={handleSubmit}
        initialData={editingPost}
      />

      <PostDetail
        post={selectedPost}
        open={!!selectedPost}
        onClose={() => setSelectedPost(null)}
      />
    </div>
  );
};

export default Index;
