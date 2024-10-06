import { useEffect, useRef } from 'react';
import useGetMessages from '../../hooks/useGetMessages';
import MessageSkeleton from '../skeletons/MessageSkeleton';
import Message from './Message';
import useListenMessages from '../../hooks/useListenMessages';

function Messages() {
  const { isLoading, messages } = useGetMessages();

  useListenMessages();

  const lastMessageRef = useRef();

  useEffect(
    function () {
      setTimeout(() => {
        lastMessageRef.current?.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    },
    [messages],
  );

  return (
    <div className="flex-1 overflow-auto px-4">
      {isLoading &&
        [...Array(3)].map((_, idx) => <MessageSkeleton key={idx} />)}

      {!isLoading && messages.length === 0 && (
        <p className="text-center">Send a message to start the conversation</p>
      )}

      {!isLoading &&
        messages.length > 0 &&
        messages.map((message) => (
          <Message key={message._id} message={message} />
        ))}
    </div>
  );
}

export default Messages;
