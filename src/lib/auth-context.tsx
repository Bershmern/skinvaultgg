import type { User } from "@supabase/supabase-js";
import { createContext, useContext } from "react";

// The signed-in visitor: undefined while the session is still loading, null when signed out.
export const AuthUserContext = createContext<User | null | undefined>(undefined);

export function useAuthUser() {
  return useContext(AuthUserContext);
}
