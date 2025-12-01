import { create } from "zustand";
//addMessage: (message) => set((state) => ({  })) //SYNTAX
const useChatStore = create((set) => ({

    messages: [],
    pathHistory: ['start'],

    addMessage: (msg) => set((state) => ({ messages: [...state.messages, msg] })),

    setPathHistory: (path) => set((state) => ({ pathHistory: [...state.pathHistory, path] })),

    popPathHistory: () => set((state) => ({ pathHistory: state.pathHistory.slice(0, -1) }))

}));

export default useChatStore;