import { generateUniqueId } from './utils';

export const data = [
  {
    id: generateUniqueId(),
    content: 'this is the comment content',
    timeStamp: new Date().toISOString(),
    replies: [
      {
        id: generateUniqueId(),
        content: 'this is the comment content',
        timeStamp: new Date().toISOString(),
        replies: [],
      },
      {
        id: generateUniqueId(),
        content: 'this is the comment content',
        timeStamp: new Date().toISOString(),
        replies: [],
      },
      {
        id: generateUniqueId(),
        content: 'this is the comment content',
        timeStamp: new Date().toISOString(),
        replies: [],
      },
    ],
  },
  {
    id: generateUniqueId(),
    content: 'this is the comment content',
    timeStamp: new Date().toISOString(),
    replies: [],
  },
  {
    id: generateUniqueId(),
    content: 'this is the comment content',
    timeStamp: new Date().toISOString(),
    replies: [],
  },
  {
    id: generateUniqueId(),
    content: 'this is the comment content',
    timeStamp: new Date().toISOString(),
    replies: [],
  },
  {
    id: generateUniqueId(),
    content: 'this is the comment content',
    timeStamp: new Date().toISOString(),
    replies: [],
  },
  {
    id: generateUniqueId(),
    content: 'this is the comment content',
    timeStamp: new Date().toISOString(),
    replies: [],
  },
];
