import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { CommentsList } from "./CommentsList";
import { Post } from "@/types/post";

interface PostDetailProps {
  post: Post | null;
  open: boolean;
  onClose: () => void;
}

export function PostDetail({ post, open, onClose }: PostDetailProps) {
  if (!post) return null;

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl max-h-[90vh] p-0">
        <DialogHeader className="p-6 pb-3 border-b">
          <div className="flex items-center gap-3">
            <Avatar className="h-12 w-12">
              <AvatarFallback className="bg-gradient-primary text-primary-foreground">
                U{post.userId}
              </AvatarFallback>
            </Avatar>
            <div>
              <DialogTitle className="text-xl">User {post.userId}</DialogTitle>
              <p className="text-sm text-muted-foreground">Just now</p>
            </div>
          </div>
        </DialogHeader>
        <ScrollArea className="max-h-[calc(90vh-200px)]">
          <div className="p-6 space-y-6">
            <div>
              <h2 className="text-2xl font-bold mb-3 capitalize">{post.title}</h2>
              <p className="text-foreground leading-relaxed">{post.body}</p>
            </div>
            <div className="pt-4 border-t">
              <CommentsList postId={post.id} />
            </div>
          </div>
        </ScrollArea>
      </DialogContent>
    </Dialog>
  );
}
