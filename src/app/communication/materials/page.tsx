
'use client';

import React, { useState } from 'react';
import { DashboardLayout } from "@/components/dashboard-layout";
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Download, ExternalLink, Search, FileText, Book, FolderArchive, PlusCircle, Upload } from "lucide-react";
import Link from "next/link";
import { Input } from '@/components/ui/input';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { toast } from '@/hooks/use-toast';
import { Textarea } from '@/components/ui/textarea';

type ResourceItem = {
    title: string;
    description: string;
    type: string;
    category: string;
    action: "download" | "link";
    url: string;
};

const initialDigitalLibraryItems: ResourceItem[] = [
    {
        title: "Modelo de Plano de Aula Inclusivo",
        description: "Template editável para criar planos de aula baseados nos princípios do DUA.",
        type: "Documento Word",
        category: "Modelos",
        action: "download",
        url: "#"
    },
    {
        title: "Guia de Adaptação Curricular para TEA",
        description: "Orientações e estratégias práticas para adaptar o currículo para estudantes no espectro autista.",
        type: "PDF",
        category: "Orientações",
        action: "download",
        url: "#"
    },
    {
        title: "Plataforma de Jogos Educativos Acessíveis",
        description: "Link para uma plataforma externa com jogos digitais para diversas necessidades.",
        type: "Ferramenta Externa",
        category: "Tecnologia",
        action: "link",
        url: "https://www.google.com"
    }
];

const initialOfficialReportsItems: ResourceItem[] = [
    {
        title: "Relatórios de Acompanhamento - Ana Silva",
        description: "Histórico completo dos relatórios de AEE da estudante Ana Silva.",
        type: "Pasta",
        category: "Estudante",
        action: "link",
        url: "#"
    },
    {
        title: "Relatórios - Escola Municipal Sol Nascente",
        description: "Compilado de relatórios de todos os estudantes atendidos na escola.",
        type: "Pasta",
        category: "Escola",
        action: "link",
        url: "#"
    }
];

const initialDigitalFormsItems: ResourceItem[] = [
    {
        title: "Formulário de Plano AEE",
        description: "Modelo padrão para preenchimento do Plano de Atendimento Educacional Especializado.",
        type: "Formulário Online",
        category: "Planos",
        action: "link",
        url: "/plans/new"
    },
    {
        title: "Solicitação de Profissional de Apoio",
        description: "Formulário para gestores escolares solicitarem mediadores ou cuidadores.",
        type: "Formulário Online",
        category: "Solicitações",
        action: "link",
        url: "#"
    },
    {
        title: "Termo de Ciência da Família",
        description: "Modelo de termo para ciência e concordância da família sobre os atendimentos.",
        type: "Documento Word",
        category: "Documentos",
        action: "download",
        url: "#"
    }
];


const ResourceCard = ({ item }: { item: ResourceItem }) => {
    return (
        <Card className="flex flex-col">
            <CardHeader>
                <CardTitle className="text-lg">{item.title}</CardTitle>
                <CardDescription>{item.description}</CardDescription>
            </CardHeader>
            <CardContent className="flex-grow">
                <Badge variant="secondary">{item.category}</Badge>
            </CardContent>
            <CardFooter>
                <Button asChild className="w-full">
                    <a href={item.url} target={item.action === 'link' ? '_blank' : '_self'} rel="noopener noreferrer">
                        {item.action === 'download' ? <Download className="mr-2 h-4 w-4" /> : <ExternalLink className="mr-2 h-4 w-4" />}
                        {item.action === 'download' ? 'Baixar' : 'Acessar'}
                    </a>
                </Button>
            </CardFooter>
        </Card>
    );
}

export default function MaterialsPage() {
    const [searchTerm, setSearchTerm] = useState('');
    const [isDialogOpen, setIsDialogOpen] = useState(false);
    
    const [libraryItems, setLibraryItems] = useState(initialDigitalLibraryItems);
    const [reportItems, setReportItems] = useState(initialOfficialReportsItems);
    const [formItems, setFormItems] = useState(initialDigitalFormsItems);

    const [newMaterial, setNewMaterial] = useState({
        title: '',
        description: '',
        category: '',
        section: 'library',
        action: 'download' as 'download' | 'link',
        url: '',
        type: '',
        file: null as File | null,
    });

    const handleAddMaterial = () => {
        const isDownloadAndNoFile = newMaterial.action === 'download' && !newMaterial.file;
        const isLinkAndNoUrl = newMaterial.action === 'link' && !newMaterial.url;

        if (!newMaterial.title || !newMaterial.description || !newMaterial.category || isDownloadAndNoFile || isLinkAndNoUrl) {
            toast({
                variant: 'destructive',
                title: 'Campos Incompletos',
                description: 'Por favor, preencha todos os campos obrigatórios.'
            });
            return;
        }

        const materialToAdd: ResourceItem = {
            title: newMaterial.title,
            description: newMaterial.description,
            category: newMaterial.category,
            action: newMaterial.action,
            url: newMaterial.action === 'link' ? newMaterial.url : URL.createObjectURL(newMaterial.file!),
            type: newMaterial.type,
        };

        if (newMaterial.section === 'library') {
            setLibraryItems(prev => [materialToAdd, ...prev]);
        } else if (newMaterial.section === 'reports') {
            setReportItems(prev => [materialToAdd, ...prev]);
        } else if (newMaterial.section === 'forms') {
            setFormItems(prev => [materialToAdd, ...prev]);
        }
        
        toast({
            title: 'Material Adicionado!',
            description: `"${newMaterial.title}" foi adicionado com sucesso.`,
            className: 'bg-accent text-accent-foreground border-accent'
        });
        
        // Reset form and close dialog
        setNewMaterial({ title: '', description: '', category: '', section: 'library', action: 'download', url: '', type: '', file: null });
        setIsDialogOpen(false);
    }
    
    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0] || null;
        setNewMaterial({ ...newMaterial, file, url: file ? file.name : '' });
    };

    // TODO: Implement search logic
    const filteredLibrary = libraryItems;
    const filteredReports = reportItems;
    const filteredForms = formItems;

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
                        <h1 className="font-headline text-3xl font-bold tracking-tight">Materiais Pedagógicos</h1>
                        <p className="text-muted-foreground">Compartilhamento de boas práticas e materiais acessíveis.</p>
                    </div>
                </div>
                 <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
                    <DialogTrigger asChild>
                        <Button>
                            <PlusCircle className="mr-2 h-4 w-4" />
                            Cadastrar Material
                        </Button>
                    </DialogTrigger>
                    <DialogContent className="sm:max-w-[425px]">
                        <DialogHeader>
                            <DialogTitle>Cadastrar Novo Material</DialogTitle>
                            <DialogDescription>
                                Preencha as informações para adicionar um novo recurso ao repositório.
                            </DialogDescription>
                        </DialogHeader>
                        <div className="grid gap-4 py-4">
                            <div className="grid grid-cols-4 items-center gap-4">
                                <Label htmlFor="title" className="text-right">Título</Label>
                                <Input id="title" value={newMaterial.title} onChange={(e) => setNewMaterial({...newMaterial, title: e.target.value})} className="col-span-3" />
                            </div>
                            <div className="grid grid-cols-4 items-center gap-4">
                                <Label htmlFor="description" className="text-right">Descrição</Label>
                                <Textarea id="description" value={newMaterial.description} onChange={(e) => setNewMaterial({...newMaterial, description: e.target.value})} className="col-span-3" />
                            </div>
                            <div className="grid grid-cols-4 items-center gap-4">
                                <Label htmlFor="section" className="text-right">Seção</Label>
                                <Select value={newMaterial.section} onValueChange={(value) => setNewMaterial({...newMaterial, section: value})}>
                                    <SelectTrigger className="col-span-3">
                                        <SelectValue placeholder="Selecione a seção" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="library">Biblioteca Digital</SelectItem>
                                        <SelectItem value="reports">Repositório de Relatórios</SelectItem>
                                        <SelectItem value="forms">Formulários Digitais</SelectItem>
                                    </SelectContent>
                                </Select>
                            </div>
                             <div className="grid grid-cols-4 items-center gap-4">
                                <Label htmlFor="category" className="text-right">Categoria</Label>
                                <Input id="category" value={newMaterial.category} onChange={(e) => setNewMaterial({...newMaterial, category: e.target.value})} className="col-span-3" />
                            </div>
                             <div className="grid grid-cols-4 items-center gap-4">
                                <Label htmlFor="type" className="text-right">Tipo</Label>
                                <Input id="type" placeholder="Ex: PDF, Documento Word" value={newMaterial.type} onChange={(e) => setNewMaterial({...newMaterial, type: e.target.value})} className="col-span-3" />
                            </div>
                            <div className="grid grid-cols-4 items-center gap-4">
                                <Label htmlFor="action" className="text-right">Ação</Label>
                                <Select value={newMaterial.action} onValueChange={(value: 'download' | 'link') => setNewMaterial({...newMaterial, action: value})}>
                                    <SelectTrigger className="col-span-3">
                                        <SelectValue placeholder="Selecione a ação" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="download">Download</SelectItem>
                                        <SelectItem value="link">Link Externo</SelectItem>
                                    </SelectContent>
                                </Select>
                            </div>
                            {newMaterial.action === 'download' ? (
                                <div className="grid grid-cols-4 items-center gap-4">
                                    <Label htmlFor="file-upload" className="text-right">Arquivo</Label>
                                    <div className="col-span-3">
                                        <Input id="file-upload" type="file" onChange={handleFileChange} className="pt-2 text-xs" />
                                        {newMaterial.file && <p className="text-xs text-muted-foreground mt-1">{newMaterial.file.name}</p>}
                                    </div>
                                </div>
                            ) : (
                                <div className="grid grid-cols-4 items-center gap-4">
                                    <Label htmlFor="url" className="text-right">URL</Label>
                                    <Input id="url" placeholder="Link para o site" value={newMaterial.url} onChange={(e) => setNewMaterial({...newMaterial, url: e.target.value})} className="col-span-3" />
                                </div>
                            )}
                        </div>
                        <DialogFooter>
                            <Button onClick={handleAddMaterial}>Salvar Material</Button>
                        </DialogFooter>
                    </DialogContent>
                </Dialog>
            </div>
            
            <div className="space-y-6">
                <div className="relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                    <Input
                        placeholder="Buscar materiais, relatórios, formulários..."
                        className="pl-10"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>

                <Tabs defaultValue="library" className="w-full">
                    <TabsList className="grid w-full grid-cols-3">
                        <TabsTrigger value="library"><Book className="mr-2 h-4 w-4" />Biblioteca Digital</TabsTrigger>
                        <TabsTrigger value="reports"><FolderArchive className="mr-2 h-4 w-4" />Repositório de Relatórios</TabsTrigger>
                        <TabsTrigger value="forms"><FileText className="mr-2 h-4 w-4" />Formulários Digitais</TabsTrigger>
                    </TabsList>
                    
                    <TabsContent value="library" className="mt-6">
                        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                            {filteredLibrary.map((item, index) => <ResourceCard key={`lib-${index}`} item={item} />)}
                        </div>
                    </TabsContent>

                    <TabsContent value="reports" className="mt-6">
                         <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                            {filteredReports.map((item, index) => <ResourceCard key={`rep-${index}`} item={item} />)}
                        </div>
                    </TabsContent>
                    
                    <TabsContent value="forms" className="mt-6">
                         <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                            {filteredForms.map((item, index) => <ResourceCard key={`form-${index}`} item={item} />)}
                        </div>
                    </TabsContent>
                </Tabs>
            </div>

        </DashboardLayout>
    )
}
