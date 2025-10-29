
'use client';

import React, { useState } from 'react';
import { ChatLayout } from '@/components/chat-layout';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { ArrowLeft, Send, Paperclip } from 'lucide-react';
import Link from 'next/link';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { cn } from '@/lib/utils';
import { DashboardLayout } from '@/components/dashboard-layout';


const initialChannels = [
    { id: 'geral', name: 'Canal Geral', unread: 2 },
    { id: 'aee-equipe', name: 'Equipe AEE', unread: 0 },
    { id: 'coordenacao', name: 'Coordenação', unread: 1 },
];

const initialUsers = [
    { id: 'user1', name: 'Mariana Lima', avatar: 'https://picsum.photos/seed/PROF001/40/40', online: true },
    { id: 'user2', name: 'João Pereira', avatar: 'https://picsum.photos/seed/PROF002/40/40', online: false },
    { id: 'user3', name: 'Sofia Costa', avatar: 'https://picsum.photos/seed/PROF003/40/40', online: true },
];

const initialMessages: { [key: string]: { author: { name: string; avatar: string }; content: string; time: string; isOwn: boolean }[] } = {
    geral: [
        {
            author: { name: 'Coordenação', avatar: 'https://picsum.photos/seed/coord/40/40' },
            content: 'Lembrete amigável: a reunião semanal de alinhamento será amanhã às 10h.',
            time: '10:30 AM',
            isOwn: false,
        },
        {
            author: { name: 'Mariana Lima', avatar: 'https://picsum.photos/seed/PROF001/40/40' },
            content: 'Entendido! Estarei lá.',
            time: '10:31 AM',
            isOwn: false,
        },
        {
            author: { name: 'Gerente', avatar: 'https://picsum.photos/seed/user/40/40' },
            content: 'Ótimo, obrigado a todos!',
            time: '10:32 AM',
            isOwn: true,
        },
    ],
    'aee-equipe': [
        {
            author: { name: 'Sofia Costa', avatar: 'https://picsum.photos/seed/PROF003/40/40' },
            content: 'Alguém tem sugestões de materiais para trabalhar a coordenação motora fina?',
            time: '02:15 PM',
            isOwn: false,
        },
    ],
    coordenacao: [
         {
            author: { name: 'Coordenação', avatar: 'https://picsum.photos/seed/coord/40/40' },
            content: 'Por favor, não esqueçam de submeter os relatórios até sexta-feira.',
            time: '09:00 AM',
            isOwn: false,
        },
    ]
};

export default function ChatPage() {
    const [selectedChat, setSelectedChat] = useState<{id: string, name: string}>(initialChannels[0]);
    const [messages, setMessages] = useState(initialMessages[selectedChat.id]);
    const [newMessage, setNewMessage] = useState('');

    const handleSelectChat = (chat: { id: string, name: string }) => {
        setSelectedChat(chat);
        setMessages(initialMessages[chat.id] || []);
    };

    const handleSendMessage = () => {
        if(newMessage.trim() === '') return;
        const newMsg = {
            author: { name: 'Gerente', avatar: 'https://picsum.photos/seed/user/40/40' },
            content: newMessage,
            time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
            isOwn: true,
        };
        // This is a temporary update, in a real scenario this would be handled with a backend
        setMessages([...messages, newMsg]);
        setNewMessage('');
    }

    return (
        <DashboardLayout>
             <div className="flex items-center gap-4 mb-6 h-14">
                <Link href="/communication" passHref className="md:hidden">
                    <Button variant="outline" size="icon" className="h-8 w-8">
                        <ArrowLeft className="h-4 w-4" />
                    </Button>
                </Link>
                <div className="flex-1">
                    <h1 className="font-headline text-3xl font-bold tracking-tight">Chat Interno</h1>
                    <p className="text-muted-foreground hidden md:block">Troca de mensagens entre equipes e profissionais.</p>
                </div>
            </div>

            <div className="h-[calc(100vh-12rem)] border rounded-lg overflow-hidden">
                <ChatLayout
                    channels={initialChannels}
                    users={initialUsers}
                    onSelectChat={handleSelectChat}
                    selectedChat={selectedChat}
                >
                    <div className="flex flex-col h-full">
                         <div className="flex items-center gap-3 p-4 border-b">
                            <Avatar>
                                <AvatarFallback>{selectedChat.name.charAt(0)}</AvatarFallback>
                            </Avatar>
                            <h2 className="text-lg font-semibold">{selectedChat.name}</h2>
                        </div>
                        <div className="flex-1 overflow-y-auto p-4 space-y-4">
                           {messages.map((msg, index) => (
                               <div key={index} className={cn("flex items-end gap-3", msg.isOwn && "flex-row-reverse")}>
                                   {!msg.isOwn && (
                                     <Avatar className="h-8 w-8">
                                         <AvatarImage src={msg.author.avatar} />
                                         <AvatarFallback>{msg.author.name.charAt(0)}</AvatarFallback>
                                     </Avatar>
                                   )}
                                   <div className={cn("max-w-xs md:max-w-md lg:max-w-lg p-3 rounded-lg", 
                                        msg.isOwn ? "bg-primary text-primary-foreground" : "bg-muted"
                                   )}>
                                        {!msg.isOwn && <p className="text-xs font-semibold mb-1">{msg.author.name}</p>}
                                        <p className="text-sm">{msg.content}</p>
                                        <p className={cn("text-xs mt-1", msg.isOwn ? "text-primary-foreground/70" : "text-muted-foreground/70", "text-right")}>{msg.time}</p>
                                   </div>
                               </div>
                           ))}
                        </div>
                         <div className="p-4 border-t bg-background">
                            <div className="relative">
                                <Input 
                                    placeholder="Digite uma mensagem..." 
                                    className="pr-24"
                                    value={newMessage}
                                    onChange={(e) => setNewMessage(e.target.value)}
                                    onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
                                />
                                <div className="absolute top-1/2 right-2 -translate-y-1/2 flex items-center gap-1">
                                    <Button variant="ghost" size="icon" className="h-8 w-8">
                                        <Paperclip className="h-4 w-4" />
                                    </Button>
                                    <Button size="sm" onClick={handleSendMessage}>
                                        <Send className="h-4 w-4" />
                                        <span className="sr-only">Enviar</span>
                                    </Button>
                                </div>
                            </div>
                        </div>
                    </div>
                </ChatLayout>
            </div>
        </DashboardLayout>
    )
}
