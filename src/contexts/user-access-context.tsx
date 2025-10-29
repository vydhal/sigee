
"use client";

import React, { createContext, useContext, useState, ReactNode } from 'react';

type User = {
    id: string;
    name: string;
    email: string;
    role: string;
    status: "Ativo" | "Inativo" | "Pendente";
    avatar: string;
};

type UserAccessContextType = {
    users: User[];
    addUser: (user: User) => void;
};

const initialUsers: User[] = [
    {
        id: "USR001",
        name: "Carlos Mendes",
        email: "carlos.mendes@email.com",
        role: "Gerente da Educação Especial Inclusiva",
        status: "Ativo",
        avatar: "https://picsum.photos/seed/user1/40/40",
    },
    {
        id: "USR002",
        name: "Beatriz Almeida",
        email: "beatriz.almeida@email.com",
        role: "Psicólogo",
        status: "Ativo",
        avatar: "https://picsum.photos/seed/user2/40/40",
    },
    {
        id: "USR003",
        name: "Roberto Campos",
        email: "roberto.campos@email.com",
        role: "Professor de AEE",
        status: "Inativo",
        avatar: "https://picsum.photos/seed/user3/40/40",
    },
    {
        id: "USR004",
        name: "Fernanda Souza",
        email: "fernanda.souza@email.com",
        role: "Coordenador de Acessibilidade",
        status: "Ativo",
        avatar: "https://picsum.photos/seed/user4/40/40",
    },
    {
        id: "USR005",
        name: "Lucas Pereira",
        email: "lucas.pereira@email.com",
        role: "Família/Responsável",
        status: "Pendente",
        avatar: "https://picsum.photos/seed/user5/40/40",
    },
];

const UserAccessContext = createContext<UserAccessContextType | undefined>(undefined);

export const UserAccessProvider = ({ children }: { children: ReactNode }) => {
    const [users, setUsers] = useState<User[]>(initialUsers);

    const addUser = (user: User) => {
        setUsers(prevUsers => [user, ...prevUsers]);
    };

    return (
        <UserAccessContext.Provider value={{ users, addUser }}>
            {children}
        </UserAccessContext.Provider>
    );
};

export const useUserAccess = () => {
    const context = useContext(UserAccessContext);
    if (context === undefined) {
        throw new Error('useUserAccess must be used within a UserAccessProvider');
    }
    return context;
};

