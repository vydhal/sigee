
import { DashboardLayout } from "@/components/dashboard-layout";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { PlusCircle, MoreHorizontal } from "lucide-react";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuTrigger, DropdownMenuSeparator } from "@/components/ui/dropdown-menu";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

const users = [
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

const roles = [
    "Gerente da Educação Especial Inclusiva",
    "Assessor financeiro",
    "Psicólogo",
    "Formador",
    "Coordenador de AEE",
    "Coordenador de Apoio Escolar",
    "Coordenador de Acessibilidade",
    "Coordenador de Orientação Parental",
    "Professor de AEE",
    "Professor de sala de aula regular",
    "Profissional de Apoio Escolar - mediador ou cuidador",
    "Gestor Escolar",
    "Secretário Escolar",
    "Técnico Pedagógico",
    "Família/Responsável"
];


export default function AccessManagementPage() {
    return (
        <DashboardLayout>
            <div className="flex items-center justify-between gap-2">
                <div>
                    <h1 className="font-headline text-3xl font-bold tracking-tight">Usuários e Acessos</h1>
                    <p className="text-muted-foreground">Gerencie usuários e suas permissões no sistema.</p>
                </div>
                <Link href="/settings/access/new" passHref>
                    <Button>
                        <PlusCircle className="mr-2 h-4 w-4" />
                        Criar Usuário
                    </Button>
                </Link>
            </div>
            <Card className="mt-8">
                <CardHeader>
                    <CardTitle>Lista de Usuários</CardTitle>
                    <CardDescription>Consulte e gerencie os usuários do sistema.</CardDescription>
                </CardHeader>
                <CardContent>
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Usuário</TableHead>
                                <TableHead className="hidden md:table-cell">Email</TableHead>
                                <TableHead>Perfil</TableHead>
                                <TableHead className="hidden sm:table-cell">Status</TableHead>
                                <TableHead>
                                    <span className="sr-only">Ações</span>
                                </TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {users.map((user) => (
                                <TableRow key={user.id}>
                                    <TableCell className="font-medium">
                                        <div className="flex items-center gap-3">
                                            <Avatar className="h-8 w-8">
                                                <AvatarImage src={user.avatar} alt={user.name} />
                                                <AvatarFallback>{user.name.charAt(0)}</AvatarFallback>
                                            </Avatar>
                                            <div className="flex flex-col">
                                                <span className="font-medium">{user.name}</span>
                                                <span className="block md:hidden text-xs text-muted-foreground">{user.email}</span>
                                            </div>
                                        </div>
                                    </TableCell>
                                    <TableCell className="hidden md:table-cell">{user.email}</TableCell>
                                    <TableCell>{user.role}</TableCell>
                                    <TableCell className="hidden sm:table-cell">
                                        <Badge variant={user.status === 'Ativo' ? 'default' : user.status === 'Pendente' ? 'outline' : 'secondary'}>{user.status}</Badge>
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
                                                <DropdownMenuItem>Editar Usuário</DropdownMenuItem>
                                                <DropdownMenuSeparator />
                                                <DropdownMenuLabel>Alterar Perfil para</DropdownMenuLabel>
                                                {roles.filter(r => r !== user.role).map(role => (
                                                    <DropdownMenuItem key={role}>{role}</DropdownMenuItem>
                                                ))}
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
