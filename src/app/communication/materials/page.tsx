
'use client';

import React, { useState } from 'react';
import { DashboardLayout } from "@/components/dashboard-layout";
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Download, ExternalLink, Search, FileText, Book, FolderArchive, FileSymlink } from "lucide-react";
import Link from "next/link";
import { Input } from '@/components/ui/input';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';

const digitalLibraryItems = [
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

const officialReportsItems = [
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

const digitalFormsItems = [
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


const ResourceCard = ({ item }: { item: typeof digitalLibraryItems[0] }) => {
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

    // TODO: Implement search logic
    const filteredLibrary = digitalLibraryItems;
    const filteredReports = officialReportsItems;
    const filteredForms = digitalFormsItems;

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
