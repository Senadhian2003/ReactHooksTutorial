import { createContext } from "react";

export interface User{
    userName : string;
}

export const DashboardContext = createContext<User | undefined>(undefined);

