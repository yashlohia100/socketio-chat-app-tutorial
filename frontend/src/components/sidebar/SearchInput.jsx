import { useState } from 'react';
import toast from 'react-hot-toast';
import { IoSearchSharp } from 'react-icons/io5';
import useGetConversations from '../../hooks/useGetConversations';
import useConversation from '../../zustand/useConversation';

function SearchInput() {
  const [search, setSearch] = useState('');
  const { isLoading, conversations } = useGetConversations();
  const { setSelectedConversation } = useConversation();

  function handleSubmit(e) {
    e.preventDefault();
    if (!search) return;

    if (search.length < 3) {
      return toast.error('Search term must be at least 3 characters long');
    }

    const conversation = conversations.find((conv) =>
      conv.fullName.toLowerCase().includes(search.toLowerCase()),
    );

    if (conversation) {
      setSelectedConversation(conversation);
      setSearch('');
    } else {
      toast.error('No such user found');
    }
  }

  return (
    <form className="flex items-center gap-2" onSubmit={handleSubmit}>
      <input
        type="text"
        name="search"
        id="search"
        placeholder="Search..."
        className="input input-bordered rounded-full"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />
      <button
        type="submit"
        className="btn btn-circle bg-sky-500 text-white"
        disabled={isLoading}
      >
        {isLoading ? (
          <div className="loading loading-spinner"></div>
        ) : (
          <IoSearchSharp className="h-6 w-6 outline-none" />
        )}
      </button>
    </form>
  );
}

export default SearchInput;
