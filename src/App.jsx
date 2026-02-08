import { useState } from 'react';
import './App.css';
import { data } from './data/data';
import useComment from './hooks/comment-hook';
import Comment from './Components/Comment';

function App() {
  const { comments, addComment } = useComment([...data]);
  const [commentValue, setCommentValue] = useState('');

  const onReplySubmitHandler = (commentId, content) => {
    addComment(commentId, content);
  };
  const onSubmitHandler = () => {
    onReplySubmitHandler(undefined, commentValue);
    setCommentValue('');
  };

  return (
    <div className="min-w-screen min-h-screen flex flex-col justify-start items-center p-2.5 gap-5">
      <div className="w-full flex gap-2.5 justify-between p-2.5">
        <textarea
          className="border-2 w-full p-1 rounded-lg"
          rows={3}
          cols={5}
          value={commentValue}
          onChange={(e) => setCommentValue(e?.target?.value)}
        />
        <button
          className="border-2 bg-blue-600 px-10 rounded-3xl cursor-pointer"
          onClick={onSubmitHandler}
        >
          Add
        </button>
      </div>
      <div className="w-full flex flex-col justify-start items-center gap-2 p-2.5">
        {comments?.map((comment) => (
          <Comment
            comment={comment}
            key={comment.id}
            submitHandler={onReplySubmitHandler}
          />
        ))}
      </div>
    </div>
  );
}

export default App;
