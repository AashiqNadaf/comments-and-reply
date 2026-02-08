import { useState } from 'react';
import { generateUniqueId } from '../data/utils';

const useComment = (initialComments) => {
  const [comments, setComments] = useState([...initialComments]);

  const addNode = (commentTree, commentId, newComment) => {
    return commentTree?.map((comment) => {
      if (comment.id === commentId) {
        return {
          ...comment,
          replies: [...comment.replies, newComment],
        };
      } else if (comment?.replies && comment?.replies?.length > 0) {
        return {
          ...comment,
          replies: addNode(comment.replies, commentId, newComment),
        };
      }
      return comment;
    });
  };

  const addComment = (commentId, content) => {
    const newComment = {
      id: generateUniqueId(),
      content,
      timeStamp: new Date().toISOString(),
      replies: [],
    };
    if (commentId) {
      setComments((prev) => addNode(prev, commentId, newComment));
    } else {
      setComments((prev) => [newComment, ...prev]);
    }
  };
  return {
    comments,
    addComment,
  };
};

export default useComment;
