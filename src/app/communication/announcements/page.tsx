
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
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';

type PollOption = {
    id: string;
    text: string;
    votes: number;
};

type Poll = {
    question: string;
    options: PollOption[];
    totalVotes: number;
};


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
        poll: null,
    },
    {
        id: 2,
        author: {
            name: "Mariana Lima",
            role: "Psicopedagoga",
            avatar: "https://picsum.photos/seed/PROF001/40/40"
        },
        time: "1 dia atrás",
        content: "Pessoal, qual a opinião de vocês sobre a nova plataforma de relatórios? Estou coletando feedbacks.",
        likes: 22,
        comments: 8,
        image: null,
        poll: {
            question: "O que você achou da nova plataforma de relatórios?",
            options: [
                { id: "opt1", text: "Excelente, muito intuitiva", votes: 12 },
                { id: "opt2", text: "Boa, mas precisa de melhorias", votes: 8 },
                { id: "opt3", text: "Regular, difícil de usar", votes: 2 },
            ],
            totalVotes: 22,
        }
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
        poll: null,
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
    
    // Poll state
    const [isPollDialogOpen, setIsPollDialogOpen] = useState(false);
    const [pollPostContent, setPollPostContent] = useState("");
    const [pollQuestion, setPollQuestion] = useState("");
    const [pollOptions, setPollOptions] = useState([{ text: "" }, { text: "" }]);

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
            poll: null,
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
            poll: null,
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

      const handlePollOptionChange = (index: number, value: string) => {
        const newOptions = [...pollOptions];
        newOptions[index].text = value;
        setPollOptions(newOptions);
      };
    
      const addPollOption = () => {
        if (pollOptions.length < 5) { // Limit number of options
          setPollOptions([...pollOptions, { text: "" }]);
        }
      };
    
      const handlePollPublish = () => {
        if (!pollQuestion.trim()) {
            toast({ variant: "destructive", title: "Pergunta Faltando", description: "A enquete precisa de uma pergunta." });
            return;
        }
        const validOptions = pollOptions.filter(opt => opt.text.trim() !== "");
        if (validOptions.length < 2) {
            toast({ variant: "destructive", title: "Opções Insuficientes", description: "A enquete precisa de pelo menos duas opções." });
            return;
        }

        const newPost = {
            id: announcements.length + 1,
            author: { name: "Gerente", avatar: "https://picsum.photos/seed/user/40/40" },
            time: "agora mesmo",
            content: pollPostContent,
            likes: 0,
            comments: 0,
            image: null,
            poll: {
                question: pollQuestion,
                options: validOptions.map((opt, i) => ({ id: `opt${i}`, text: opt.text, votes: 0 })),
                totalVotes: 0,
            },
        };

        setAnnouncements([newPost, ...announcements]);
        // Reset state
        setPollPostContent("");
        setPollQuestion("");
        setPollOptions([{ text: "" }, { text: "" }]);
        setIsPollDialogOpen(false);
        toast({ title: "Enquete Publicada!", description: "Sua enquete está ativa no mural.", className: 'bg-accent text-accent-foreground border-accent' });
      };

      const handleVote = (postId: number, selectedOptionId: string) => {
        setAnnouncements(announcements.map(post => {
            if (post.id === postId && post.poll) {
                // In a real app, you'd check if the user has already voted.
                // For this prototype, we'll just increment the votes.
                const newOptions = post.poll.options.map(opt => 
                    opt.id === selectedOptionId ? { ...opt, votes: opt.votes + 1 } : opt
                );
                const newTotalVotes = post.poll.totalVotes + 1;
                return { ...post, poll: { ...post.poll, options: newOptions, totalVotes: newTotalVotes } };
            }
            return post;
        }));
      };

      const handleLike = (postId: number) => {
        setAnnouncements(announcements.map(post => 
            post.id === postId ? { ...post, likes: post.likes + 1 } : post
        ));
      };
    
      const handleComment = (postId: number) => {
        setAnnouncements(announcements.map(post => 
            post.id === postId ? { ...post, comments: post.comments + 1 } : post
        ));
        toast({
            title: "Comentário adicionado!",
            description: "Sua contagem de comentários foi atualizada.",
        });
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
                            <Dialog open={isPollDialogOpen} onOpenChange={setIsPollDialogOpen}>
                                <DialogTrigger asChild>
                                    <Button variant="ghost" size="sm">
                                        <BarChart3 className="mr-2 h-4 w-4" />
                                        Enquete
                                    </Button>
                                </DialogTrigger>
                                <DialogContent>
                                    <DialogHeader>
                                        <DialogTitle>Criar Enquete</DialogTitle>
                                        <DialogDescription>Adicione um texto, uma pergunta e opções para sua enquete.</DialogDescription>
                                    </DialogHeader>
                                    <div className="space-y-4">
                                        <Textarea placeholder="Escreva sua mensagem (opcional)..." value={pollPostContent} onChange={(e) => setPollPostContent(e.target.value)} />
                                        <Input placeholder="Qual é a sua pergunta?" value={pollQuestion} onChange={(e) => setPollQuestion(e.target.value)} className="font-semibold" />
                                        <div className="space-y-2">
                                            {pollOptions.map((opt, index) => (
                                                <Input
                                                    key={index}
                                                    placeholder={`Opção ${index + 1}`}
                                                    value={opt.text}
                                                    onChange={(e) => handlePollOptionChange(index, e.target.value)}
                                                />
                                            ))}
                                        </div>
                                        {pollOptions.length < 5 && (
                                            <Button variant="outline" size="sm" onClick={addPollOption} className="w-full">Adicionar Opção</Button>
                                        )}
                                    </div>
                                    <DialogFooter>
                                        <Button onClick={handlePollPublish}>Publicar Enquete</Button>
                                    </DialogFooter>
                                </DialogContent>
                            </Dialog>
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
                                    <div className="relative aspect-video rounded-lg overflow-hidden border mb-4">
                                        <Image src={post.image} alt="Imagem da publicação" fill style={{objectFit: 'cover'}} />
                                    </div>
                                )}
                                {post.poll && (
                                    <div className="space-y-3">
                                        <p className="font-semibold">{post.poll.question}</p>
                                        <RadioGroup onValueChange={(value) => handleVote(post.id, value)}>
                                            {post.poll.options.map((option) => {
                                                const percentage = post.poll.totalVotes > 0 ? (option.votes / post.poll.totalVotes) * 100 : 0;
                                                return (
                                                    <div key={option.id}>
                                                        <div className="relative flex items-center space-x-2 border rounded-md p-3 hover:bg-muted/50 cursor-pointer">
                                                            <RadioGroupItem value={option.id} id={`${post.id}-${option.id}`} />
                                                            <Label htmlFor={`${post.id}-${option.id}`} className="flex-1 cursor-pointer">{option.text}</Label>
                                                            <span className="text-xs text-muted-foreground">{option.votes}</span>
                                                            <div 
                                                                className="absolute top-0 left-0 h-full bg-primary/10 rounded-md -z-10"
                                                                style={{ width: `${percentage}%` }}
                                                            />
                                                        </div>
                                                    </div>
                                                )
                                            })}
                                        </RadioGroup>
                                        <p className="text-xs text-muted-foreground pt-2">{post.poll.totalVotes} votos</p>
                                    </div>
                                )}
                            </CardContent>
                            <CardFooter className="flex flex-col items-start gap-4">
                                <div className="flex gap-4 text-muted-foreground text-sm">
                                    <span>{post.likes} {post.likes === 1 ? 'Curtida' : 'Curtidas'}</span>
                                    <span>{post.comments} {post.comments === 1 ? 'Comentário' : 'Comentários'}</span>
                                </div>
                                <Separator />
                                <div className="flex w-full gap-2">
                                    <Button variant="ghost" size="sm" className="flex-1" onClick={() => handleLike(post.id)}>
                                        <ThumbsUp className="mr-2 h-4 w-4" />
                                        Curtir
                                    </Button>
                                    <Button variant="ghost" size="sm" className="flex-1" onClick={() => handleComment(post.id)}>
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

}
