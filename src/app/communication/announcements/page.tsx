
'use client';

import React, { useState } from 'react';
import { DashboardLayout } from "@/components/dashboard-layout";
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Send, MessageCircle, ThumbsUp, FileImage, BarChart3, Image as ImageIcon } from "lucide-react";
import Link from "next/link";
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Textarea } from '@/components/ui/textarea';
import { Separator } from '@/components/ui/separator';
import { useToast } from '@/hooks/use-toast';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import Image from 'next/image';

const initialAnnouncements = [
    {
        id: 1,
        author: {
            name: "Coordenação Pedagógica",
            avatar: "https://picsum.photos/seed/coord/40/40"
        },
        time: "2h atrás",
        content: "Lembrete: A formação sobre novas ferramentas de ensino inclusivo será nesta sexta-feira, às 14h, na sala de reuniões. A presença de todos os professores de AEE é fundamental. Contamos com vocês!",
        likes: 15,
        comments: 3,
        image: null,
    },
    {
        id: 2,
        author: {
            name: "Mariana Lima",
            role: "Psicopedagoga",
            avatar: "https://picsum.photos/seed/PROF001/40/40"
        },
        time: "1 dia atrás",
        content: "Pessoal, compartilhei um novo artigo sobre estratégias de manejo comportamental para estudantes com TEA no nosso repositório de materiais. Acredito que pode ser muito útil para os casos que estamos acompanhando. Quem já deu uma olhada?",
        likes: 22,
        comments: 8,
        image: null,
    },
    {
        id: 3,
        author: {
            name: "Secretaria",
            avatar: "https://picsum.photos/seed/secretaria/40/40"
        },
        time: "3 dias atrás",
        content: "Atenção: O prazo final para entrega dos relatórios de acompanhamento individual do primeiro semestre foi prorrogado para o dia 30. Por favor, certifiquem-se de que todos os documentos estejam atualizados no sistema até essa data.",
        likes: 8,
        comments: 1,
        image: "https://picsum.photos/seed/report/600/400",
    }
];

export default function AnnouncementsPage() {
    const { toast } = useToast();
    const [announcements, setAnnouncements] = useState(initialAnnouncements);
    const [newPostContent, setNewPostContent] = useState("");
    const [mediaPostContent, setMediaPostContent] = useState("");
    const [imagePreview, setImagePreview] = useState<string | null>(null);
    const [imageFile, setImageFile] = useState<File | null>(null);
    const [isMediaDialogOpen, setIsMediaDialogOpen] = useState(false);


    const handlePublish = () => {
        if (!newPostContent.trim()) {
            toast({
                variant: "destructive",
                title: "Conteúdo Vazio",
                description: "Você não pode criar uma publicação vazia.",
            });
            return;
        }

        const newPost = {
            id: announcements.length + 1,
            author: {
                name: "Gerente", 
                avatar: "https://picsum.photos/seed/user/40/40"
            },
            time: "agora mesmo",
            content: newPostContent,
            likes: 0,
            comments: 0,
            image: null,
        };

        setAnnouncements([newPost, ...announcements]);
        setNewPostContent("");
        toast({
            title: "Publicado!",
            description: "Seu aviso foi publicado no mural.",
            className: 'bg-accent text-accent-foreground border-accent'
        });
    };
    
    const handleMediaPublish = () => {
        if (!mediaPostContent.trim() && !imageFile) {
            toast({
                variant: "destructive",
                title: "Conteúdo Vazio",
                description: "Sua publicação precisa de um texto ou uma imagem.",
            });
            return;
        }

        const newPost = {
            id: announcements.length + 1,
            author: {
                name: "Gerente", 
                avatar: "https://picsum.photos/seed/user/40/40"
            },
            time: "agora mesmo",
            content: mediaPostContent,
            likes: 0,
            comments: 0,
            image: imagePreview,
        };

        setAnnouncements([newPost, ...announcements]);
        setMediaPostContent("");
        setImageFile(null);
        setImagePreview(null);
        setIsMediaDialogOpen(false);
        toast({
            title: "Publicado!",
            description: "Sua publicação com mídia foi enviada.",
            className: 'bg-accent text-accent-foreground border-accent'
        });
    }

    const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0];
        if (file) {
          const reader = new FileReader();
          reader.onloadend = () => {
            setImagePreview(reader.result as string);
            setImageFile(file);
          };
          reader.readAsDataURL(file);
        }
      };

    return (
        <DashboardLayout>
            <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-4">
                    <Link href="/communication" passHref>
                        <Button variant="outline" size="icon" className="h-8 w-8">
                            <ArrowLeft className="h-4 w-4" />
                        </Button>
                    </Link>
                    <div>
                        <h1 className="font-headline text-3xl font-bold tracking-tight">Mural de Avisos</h1>
                        <p className="text-muted-foreground">Comunicados e informes para toda a equipe.</p>
                    </div>
                </div>
            </div>

            <div className="max-w-4xl mx-auto space-y-6">
                {/* New Post Card */}
                <Card>
                    <CardHeader>
                        <CardTitle className="text-lg">Criar uma publicação</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="flex gap-4">
                            <Avatar>
                                <AvatarImage src="https://picsum.photos/seed/user/40/40" />
                                <AvatarFallback>GE</AvatarFallback>
                            </Avatar>
                            <div className="flex-1">
                                <Textarea 
                                    placeholder="No que você está pensando?" 
                                    className="w-full border-none focus-visible:ring-0 shadow-none text-base p-0"
                                    rows={3}
                                    value={newPostContent}
                                    onChange={(e) => setNewPostContent(e.target.value)}
                                />
                            </div>
                        </div>
                    </CardContent>
                    <CardFooter className="flex flex-col sm:flex-row items-center justify-between gap-4">
                        <div className="flex gap-2">
                            <Dialog open={isMediaDialogOpen} onOpenChange={setIsMediaDialogOpen}>
                                <DialogTrigger asChild>
                                    <Button variant="ghost" size="sm">
                                        <FileImage className="mr-2 h-4 w-4" />
                                        Mídia
                                    </Button>
                                </DialogTrigger>
                                <DialogContent>
                                    <DialogHeader>
                                        <DialogTitle>Criar publicação com mídia</DialogTitle>
                                        <DialogDescription>
                                            Adicione um texto e uma imagem à sua publicação.
                                        </DialogDescription>
                                    </DialogHeader>
                                    <div className="space-y-4">
                                        <Textarea 
                                            placeholder="Escreva sua mensagem..."
                                            value={mediaPostContent}
                                            onChange={(e) => setMediaPostContent(e.target.value)}
                                        />
                                        <Input type="file" accept="image/*" onChange={handleFileChange} />
                                        {imagePreview && (
                                            <div className="relative mt-2">
                                                <Image width={500} height={300} src={imagePreview} alt="Pré-visualização" className="rounded-md object-cover max-h-60 w-full" />
                                            </div>
                                        )}
                                    </div>
                                    <DialogFooter>
                                        <Button onClick={handleMediaPublish}>Publicar</Button>
                                    </DialogFooter>
                                </DialogContent>
                            </Dialog>
                            <Button variant="ghost" size="sm">
                                <BarChart3 className="mr-2 h-4 w-4" />
                                Enquete
                            </Button>
                        </div>
                        <Button onClick={handlePublish}>
                            <Send className="mr-2 h-4 w-4" />
                            Publicar
                        </Button>
                    </CardFooter>
                </Card>

                {/* Announcements Feed */}
                <div className="space-y-6">
                    {announcements.map((post) => (
                        <Card key={post.id}>
                            <CardHeader>
                                <div className="flex items-center gap-3">
                                    <Avatar>
                                        <AvatarImage src={post.author.avatar} alt={post.author.name} />
                                        <AvatarFallback>{post.author.name.charAt(0)}</AvatarFallback>
                                    </Avatar>
                                    <div>
                                        <p className="font-semibold">{post.author.name}</p>
                                        <p className="text-xs text-muted-foreground">{post.time}</p>
                                    </div>
                                </div>
                            </CardHeader>
                            <CardContent>
                                {post.content && <p className="text-card-foreground/90 whitespace-pre-wrap mb-4">{post.content}</p>}
                                {post.image && (
                                    <div className="relative aspect-video rounded-lg overflow-hidden border">
                                        <Image src={post.image} alt="Imagem da publicação" fill style={{objectFit: 'cover'}} />
                                    </div>
                                )}
                            </CardContent>
                            <CardFooter className="flex flex-col items-start gap-4">
                                <div className="flex gap-4 text-muted-foreground text-sm">
                                    <span>{post.likes} Curtidas</span>
                                    <span>{post.comments} Comentários</span>
                                </div>
                                <Separator />
                                <div className="flex w-full gap-2">
                                    <Button variant="ghost" size="sm" className="flex-1">
                                        <ThumbsUp className="mr-2 h-4 w-4" />
                                        Curtir
                                    </Button>
                                    <Button variant="ghost" size="sm" className="flex-1">
                                        <MessageCircle className="mr-2 h-4 w-4" />
                                        Comentar
                                    </Button>
                                </div>
                            </CardFooter>
                        </Card>
                    ))}
                </div>
            </div>

        </DashboardLayout>
    )

    