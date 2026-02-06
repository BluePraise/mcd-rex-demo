import { useState, useEffect, useCallback } from 'react';
import type { Comment, CreateCommentInput, UpdateCommentInput, User } from '../types';
import { initialComments, organizeCommentsIntoThreads, currentUser } from '../data/mockData';

const STORAGE_KEY = 'rex-comments';

/**
 * Custom hook for managing comments with CRUD operations
 * Uses localStorage for persistence in this demo
 */
export const useComments = (schematicId: number, touchpointId?: number, placeId?: number) => {
  const [comments, setComments] = useState<Comment[]>([]);
  const [loading, setLoading] = useState(true);

  // Load comments from localStorage on mount
  useEffect(() => {
    const storedComments = localStorage.getItem(STORAGE_KEY);
    const allComments = storedComments ? JSON.parse(storedComments) : initialComments;

    // Filter comments by schematic, touchpoint, and place
    let filtered = allComments.filter((c: Comment) => c.schematicId === schematicId);

    if (touchpointId !== undefined) {
      filtered = filtered.filter((c: Comment) => c.touchpointId === touchpointId);
    }

    if (placeId !== undefined) {
      filtered = filtered.filter((c: Comment) => c.placeId === placeId);
    }

    setComments(organizeCommentsIntoThreads(filtered));
    setLoading(false);
  }, [schematicId, touchpointId, placeId]);

  // Save comments to localStorage
  const saveComments = useCallback((updatedComments: Comment[]) => {
    const storedComments = localStorage.getItem(STORAGE_KEY);
    const allComments = storedComments ? JSON.parse(storedComments) : initialComments;

    // Remove old comments for this context and add updated ones
    const otherComments = allComments.filter((c: Comment) => {
      if (c.schematicId !== schematicId) return true;
      if (touchpointId !== undefined && c.touchpointId !== touchpointId) return true;
      if (placeId !== undefined && c.placeId !== placeId) return true;
      return false;
    });

    // Flatten threaded comments for storage
    const flattenComments = (comments: Comment[]): Comment[] => {
      const flat: Comment[] = [];
      comments.forEach(comment => {
        const { replies, ...commentWithoutReplies } = comment;
        flat.push(commentWithoutReplies);
        if (replies && replies.length > 0) {
          flat.push(...flattenComments(replies));
        }
      });
      return flat;
    };

    const newAllComments = [...otherComments, ...flattenComments(updatedComments)];
    localStorage.setItem(STORAGE_KEY, JSON.stringify(newAllComments));
  }, [schematicId, touchpointId, placeId]);

  // Create a new comment
  const createComment = useCallback((input: CreateCommentInput) => {
    const newComment: Comment = {
      id: `c${Date.now()}`,
      schematicId: input.schematicId,
      touchpointId: input.touchpointId,
      placeId: input.placeId,
      subPlaceId: input.subPlaceId,
      rotationBoxId: input.rotationBoxId,
      author: currentUser,
      content: input.content,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      parentId: input.parentId,
      replies: [],
    };

    setComments(prevComments => {
      const updatedComments = [...prevComments];

      if (newComment.parentId) {
        // Add as reply to parent
        const addReplyToParent = (comments: Comment[]): Comment[] => {
          return comments.map(comment => {
            if (comment.id === newComment.parentId) {
              return {
                ...comment,
                replies: [...(comment.replies || []), newComment],
              };
            }
            if (comment.replies && comment.replies.length > 0) {
              return {
                ...comment,
                replies: addReplyToParent(comment.replies),
              };
            }
            return comment;
          });
        };
        const withReply = addReplyToParent(updatedComments);
        saveComments(withReply);
        return withReply;
      } else {
        // Add as top-level comment
        const withNew = [...updatedComments, newComment];
        saveComments(withNew);
        return withNew;
      }
    });

    return newComment;
  }, [saveComments]);

  // Update an existing comment
  const updateComment = useCallback((input: UpdateCommentInput) => {
    setComments(prevComments => {
      const updateInTree = (comments: Comment[]): Comment[] => {
        return comments.map(comment => {
          if (comment.id === input.id) {
            return {
              ...comment,
              content: input.content,
              updatedAt: new Date().toISOString(),
            };
          }
          if (comment.replies && comment.replies.length > 0) {
            return {
              ...comment,
              replies: updateInTree(comment.replies),
            };
          }
          return comment;
        });
      };
      const updated = updateInTree(prevComments);
      saveComments(updated);
      return updated;
    });
  }, [saveComments]);

  // Delete a comment
  const deleteComment = useCallback((commentId: string) => {
    setComments(prevComments => {
      const deleteFromTree = (comments: Comment[]): Comment[] => {
        return comments.filter(comment => {
          if (comment.id === commentId) {
            return false;
          }
          if (comment.replies && comment.replies.length > 0) {
            comment.replies = deleteFromTree(comment.replies);
          }
          return true;
        });
      };
      const filtered = deleteFromTree(prevComments);
      saveComments(filtered);
      return filtered;
    });
  }, [saveComments]);

  // Get comment count (including replies)
  const getCommentCount = useCallback(() => {
    const countComments = (comments: Comment[]): number => {
      return comments.reduce((count, comment) => {
        return count + 1 + (comment.replies ? countComments(comment.replies) : 0);
      }, 0);
    };
    return countComments(comments);
  }, [comments]);

  return {
    comments,
    loading,
    createComment,
    updateComment,
    deleteComment,
    commentCount: getCommentCount(),
  };
};