
import { DashboardLayout } from "@/components/dashboard-layout";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { PlusCircle, MoreHorizontal } from "lucide-react";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";

const students = [
  {
    id: "ST001",
    name: "Ana Silva",
    class: "5º Ano A",
    shift: "Matutino",
    status: "Ativo",
  },
  {
    id: "ST002",
    name: "Bruno Costa",
    class: "3º Ano B",
    shift: "Vespertino",
    status: "Ativo",
  },
  {
    id: "ST003",
    name: "Carlos Dias",
    class: "7º Ano C",
    shift: "Matutino",
    status: "Inativo",
  },
  {
    id: "ST004",
    name: "Daniela Rocha",
    class: "9º Ano A",
    shift: "Matutino",
    status: "Ativo",
  },
];


export default function StudentsPage() {
    return (
        <DashboardLayout>
            <div className="flex items-center justify-between gap-2">
                <div>
                    <h1 className="font-headline text-3xl font-bold tracking-tight">Estudantes</h1>
                    <p className="text-muted-foreground">Gerenciamento de estudantes do público da Educação Especial.</p>
                </div>
                <Link href="/students/new" passHref>
                    <Button>
                        <PlusCircle className="mr-2 h-4 w-4" />
                        Adicionar Estudante
                    </Button>
                </Link>
            </div>
            <Card className="mt-8">
                <CardHeader>
                    <CardTitle>Lista de Estudantes</CardTitle>
                    <CardDescription>Consulte e gerencie os estudantes cadastrados.</CardDescription>
                </CardHeader>
                <CardContent>
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Nome</TableHead>
                                <TableHead>Turma</TableHead>
                                <TableHead>Turno</TableHead>
                                <TableHead>Status</TableHead>
                                <TableHead>
                                    <span className="sr-only">Ações</span>
                                </TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {students.map((student) => (
                                <TableRow key={student.id}>
                                    <TableCell className="font-medium">{student.name}</TableCell>
                                    <TableCell>{student.class}</TableCell>
                                    <TableCell>{student.shift}</TableCell>
                                    <TableCell>
                                        <Badge variant={student.status === 'Ativo' ? 'default' : 'secondary'}>{student.status}</Badge>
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
