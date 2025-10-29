
import { DashboardLayout } from "@/components/dashboard-layout";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { PlusCircle, MoreHorizontal } from "lucide-react";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";

const professionals = [
  {
    id: "PROF001",
    name: "Mariana Lima",
    role: "Psicopedagoga",
    email: "mariana.lima@email.com",
    status: "Ativo",
  },
  {
    id: "PROF002",
    name: "João Pereira",
    role: "Fonoaudiólogo",
    email: "joao.pereira@email.com",
    status: "Ativo",
  },
  {
    id: "PROF003",
    name: "Sofia Costa",
    role: "Professor de AEE",
    email: "sofia.costa@email.com",
    status: "Inativo",
  },
  {
    id: "PROF004",
    name: "Ricardo Alves",
    role: "Terapeuta Ocupacional",
    email: "ricardo.alves@email.com",
    status: "Ativo",
  },
];


export default function ProfessionalsPage() {
    return (
        <DashboardLayout>
            <div className="flex items-center justify-between gap-2">
                <div>
                    <h1 className="font-headline text-3xl font-bold tracking-tight">Profissionais</h1>
                    <p className="text-muted-foreground">Gerenciamento de profissionais da Educação Especial.</p>
                </div>
                <Link href="/professionals/new" passHref>
                    <Button>
                        <PlusCircle className="mr-2 h-4 w-4" />
                        Adicionar Profissional
                    </Button>
                </Link>
            </div>
            <Card className="mt-8">
                <CardHeader>
                    <CardTitle>Lista de Profissionais</CardTitle>
                    <CardDescription>Consulte e gerencie os profissionais cadastrados.</CardDescription>
                </CardHeader>
                <CardContent>
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Nome</TableHead>
                                <TableHead>Função</TableHead>
                                <TableHead>Email</TableHead>
                                <TableHead>Status</TableHead>
                                <TableHead>
                                    <span className="sr-only">Ações</span>
                                </TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {professionals.map((prof) => (
                                <TableRow key={prof.id}>
                                    <TableCell className="font-medium">{prof.name}</TableCell>
                                    <TableCell>{prof.role}</TableCell>
                                    <TableCell>{prof.email}</TableCell>
                                    <TableCell>
                                        <Badge variant={prof.status === 'Ativo' ? 'default' : 'secondary'}>{prof.status}</Badge>
                                    </TableCell>
                                    <TableCell>
                                        <DropdownMenu>
                                            <DropdownMenuTrigger asChild>
                                                <Button aria-haspopup="true" size="icon" variant="ghost">
                                                    <MoreHorizontal className="h-4 w-4" />
                                                    <span className="sr-only">Toggle menu</span>
                                                </Button>
                                            </DropdownMenuTrigger>
                                            <DropdownMenuContent align="end">
                                                <DropdownMenuLabel>Ações</DropdownMenuLabel>
                                                <DropdownMenuItem>Editar</DropdownMenuItem>
                                                <DropdownMenuItem>Visualizar</DropdownMenuItem>
                                            </DropdownMenuContent>
                                        </DropdownMenu>
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </CardContent>
            </Card>
        </DashboardLayout>
    )
}
