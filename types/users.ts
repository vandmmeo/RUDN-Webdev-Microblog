export type User = {
  id: number;
  email: string;
  displayName: string;
  createdAt: string;
};

export type NewUser = Pick<User, "email" | "displayName">;
export type UserChanges = Partial<NewUser>;
export type Author = Pick<User, "id" | "displayName">;
