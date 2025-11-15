import { useState } from "react";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { MessageCircle, Edit2, Trash2 } from "lucide-react";
import { Post } from "@/types/post";

interface PostCardProps {
  post: Post;
  onEdit: (post: Post) => void;
  onDelete: (id: number) => void;
  onViewComments: (postId: number) => void;
}

export function PostCard({ post, onEdit, onDelete, onViewComments }: PostCardProps) {
  const [isDeleting, setIsDeleting] = useState(false);

  const handleDelete = async () => {
    setIsDeleting(true);
    await onDelete(post.id);
    setIsDeleting(false);
  };

  return (
    <Card className="shadow-card hover:shadow-hover transition-all duration-300 animate-fade-in">
      <CardHeader className="space-y-0 pb-3">
        <div className="flex items-center gap-3">
          <Avatar className="h-10 w-10">
            <AvatarFallback className="bg-gradient-primary text-primary-foreground">
              U{post.userId}
            </AvatarFallback>
          </Avatar>
          <div className="flex-1">
            <p className="font-semibold text-sm">User {post.userId}</p>
            <p className="text-xs text-muted-foreground">Just now</p>
          </div>
          <div className="flex gap-2">
            <Button
              variant="ghost"
              size="icon"
              className="h-8 w-8 hover:bg-secondary hover:text-secondary-foreground"
              onClick={() => onEdit(post)}
            >
              <Edit2 className="h-4 w-4" />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className="h-8 w-8 hover:bg-destructive/10 hover:text-destructive"
              onClick={handleDelete}
              disabled={isDeleting}
            >
              <Trash2 className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </CardHeader>
      <CardContent className="pb-3">
        <h3 className="font-semibold text-lg mb-2 capitalize">{post.title}</h3>
        <p className="text-muted-foreground">{post.body}</p>
      </CardContent>
      <CardFooter className="pt-3 border-t">
        <Button
          variant="ghost"
          className="w-full justify-start hover:bg-secondary"
          onClick={() => onViewComments(post.id)}
        >
          <MessageCircle className="h-4 w-4 mr-2" />
          View Comments
        </Button>
      </CardFooter>
    </Card>
  );
}
