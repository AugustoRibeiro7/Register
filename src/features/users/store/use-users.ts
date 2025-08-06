import { create } from "zustand";

type Store = {
  selectedUsers: string[];
  setSelectedUsers: (idUsers: string[]) => void;
};

const useUsers = create<Store>()((set) => ({
  selectedUsers: [],
  setSelectedUsers: (idUsers) => set({ selectedUsers: idUsers }),
}));

export { useUsers };
