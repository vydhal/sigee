
'use client';

import React from 'react';
import { cn } from "@/lib/utils";
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { Badge } from './ui/badge';

type Channel = {
    id: string;
    name: string;
    unread: number;
}

type User = {
    id: string;
    name: string;
    avatar: string;
    online: boolean;
}

interface ChatLayoutProps {
    channels: Channel[];
    users: User[];
    selectedChat: { id: string, name: string };
    onSelectChat: (chat: { id: string, name: string }) => void;
    children: React.ReactNode;
}

export function ChatLayout({ channels, users, selectedChat, onSelectChat, children }: ChatLayoutProps) {
    return (
        <div className="grid grid-cols-1 md:grid-cols-[280px_1fr] h-full">
            <div className="hidden md:flex flex-col border-r h-full overflow-y-auto">
                <div className="p-4 space-y-4">
                    <div>
                        <h3 className="text-xs font-semibold uppercase text-muted-foreground px-2 mb-2">Canais</h3>
                        <div className="space-y-1">
                            {channels.map(channel => (
                                <button
                                    key={channel.id}
                                    onClick={() => onSelectChat(channel)}
                                    className={cn(
                                        "flex justify-between items-center w-full text-left p-2 rounded-md text-sm",
                                        selectedChat.id === channel.id
                                            ? "bg-accent text-accent-foreground font-semibold"
                                            : "hover:bg-muted"
                                    )}
                                >
                                    <span className="truncate"># {channel.name}</span>
                                    {channel.unread > 0 && (
                                        <Badge className="h-5 w-5 flex items-center justify-center p-0">{channel.unread}</Badge>
                                    )}
                                </button>
                            ))}
                        </div>
                    </div>
                    <div>
                        <h3 className="text-xs font-semibold uppercase text-muted-foreground px-2 mb-2">Mensagens Diretas</h3>
                        <div className="space-y-1">
                            {users.map(user => (
                                <button
                                    key={user.id}
                                    onClick={() => onSelectChat(user)}
                                    className={cn(
                                        "flex items-center gap-3 w-full text-left p-2 rounded-md text-sm",
                                        selectedChat.id === user.id
                                            ? "bg-accent text-accent-foreground font-semibold"
                                            : "hover:bg-muted"
                                    )}
                                >
                                    <div className="relative">
                                        <Avatar className="h-8 w-8">
                                            <AvatarImage src={user.avatar} />
                                            <AvatarFallback>{user.name.charAt(0)}</AvatarFallback>
                                        </Avatar>
                                        {user.online && (
                                            <span className="absolute bottom-0 right-0 block h-2.5 w-2.5 rounded-full bg-green-500 border-2 border-background" />
                                        )}
                                    </div>
                                    <span className="flex-1 truncate">{user.name}</span>
                                </button>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
            <main className="flex flex-col h-full bg-background">
                {children}
            </main>
        </div>
    );
}
