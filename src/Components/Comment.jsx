import { useCallback, useState } from 'react';

const Comment = ({ comment, submitHandler }) => {
  const [commentValue, setCommentValue] = useState('');
  const [showReply, setShowReply] = useState(false);
  const [showAddComment, setShowAddComment] = useState(false);

  const onSubmitHandler = () => {
    submitHandler(comment?.id, commentValue);
    setCommentValue('')
    setShowAddComment(false);
    setShowReply(true);
  }

  const onCancelHandler = useCallback(() => {
    setCommentValue('');
    setShowAddComment(false)
  }, [])
  return (
    <div className="bg-blue-300 w-full p-2.5 border-l-2 flex flex-col gap-2.5">
      <p className="text-lg font-bold">{comment?.content}</p>
      <p className="text-sm text-gray-500">{comment?.timeStamp}</p>
      {showAddComment && (
        <div className="w-full flex gap-2.5 justify-between p-2.5">
          <textarea
            className="border-2 w-full p-1 bg-white rounded-lg"
            rows={1}
            value={commentValue}
            onChange={(e) => setCommentValue(e?.target?.value)}
          />
          <button
            className="border-2 bg-blue-600 px-2 rounded-lg cursor-pointer"
            onClick={onSubmitHandler}
          >
            Add
          </button>
          <button
            className="border-2 bg-orange-600 px-2 rounded-lg cursor-pointer"
            onClick={onCancelHandler}
          >
            Cancel
          </button>
        </div>
      )}
      <p className="flex flex-row justify-start gap-2">
        <button
          className="p-2 border-2 cursor-pointer bg-blue-700 rounded-lg"
          onClick={() => setShowAddComment(true)}
        >
          Reply
        </button>
        {comment?.replies && comment?.replies?.length > 0 && <button
          className="p-2 border-2 cursor-pointer bg-blue-700 rounded-lg"
          onClick={() => setShowReply((prev) => !prev)}
        >
          {showReply ? 'Hide reply' : 'Show reply'}
        </button>}
      </p>
      {showReply &&
        comment?.replies?.map((reply) => (
          <Comment
            key={reply.id}
            comment={reply}
            submitHandler={submitHandler}
          />
        ))}
    </div>
  );
};

export default Comment;
