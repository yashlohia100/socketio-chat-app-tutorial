import { create } from 'zustand';

/*
const selectedConversation = {
  _id: '66fd8b335c381153ce151006',
  fullName: 'Jack Doe',
  username: 'jackdoe',
  gender: 'male',
  profilePic: 'https://avatar.iran.liara.run/public/boy?username=jackdoe',
  createdAt: '2024-10-02T18:04:35.179Z',
  updatedAt: '2024-10-02T18:04:35.179Z',
};
*/

/*
const messagesResponse = {
  status: 'success',
  messages: [
    {
      _id: '6701e3ab34c7135962dff057',
      senderId: '6700ab196db7e0a094360b04',
      receiverId: '66fd53a28882f74ed1e5e7e0',
      message: 'hi',
      createdAt: '2024-10-06T01:11:07.130Z',
      updatedAt: '2024-10-06T01:11:07.130Z',
      __v: 0,
    },
    {
      _id: '6701e54a29680b61234638d8',
      senderId: '6700ab196db7e0a094360b04',
      receiverId: '66fd53a28882f74ed1e5e7e0',
      message: 'Its me yatin',
      createdAt: '2024-10-06T01:18:02.813Z',
      updatedAt: '2024-10-06T01:18:02.813Z',
      __v: 0,
    },
  ],
};
*/

const useConversation = create((set) => ({
  selectedConversation: null,
  setSelectedConversation: (selectedConversation) =>
    set({ selectedConversation }),
  messages: [],
  setMessages: (messages) => set({ messages }),
}));

export default useConversation;
