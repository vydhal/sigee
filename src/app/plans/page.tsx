
import { DashboardLayout } from "@/components/dashboard-layout";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { PlusCircle, MoreHorizontal } from "lucide-react";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";

const plans = [
  {
    id: "PLAN001",
    title: "Plano de AEE para Ana Silva",
    student: "Ana Silva",
    type: "PAEE",
    status: "Em Andamento",
    createdAt: "10/05/2024",
  },
  {
    id: "PLAN002",
    title: "PEI de Bruno Costa",
    student: "Bruno Costa",
    type: "PEI",
    status: "Em Andamento",
    createdAt: "02/04/2024",
  },
  {
    id: "PLAN003",
    title: "Plano Inclusivo para Daniela Rocha",
    student: "Daniela Rocha",
    type: "Plano Inclusivo",
    status: "Concluído",
    createdAt: "15/03/2024",
  },
  {
    id: "PLAN004",
    title: "Revisão do PAEE de Ana Silva",
    student: "Ana Silva",
    type: "PAEE",
    status: "Em Revisão",
    createdAt: "20/06/2024",
  },
];

export default function PlansPage() {
    return (
        <DashboardLayout>
            <div className="flex items-center justify-between gap-2">
                <div>
                    <h1 className="font-headline text-3xl font-bold tracking-tight">Planos Pedagógicos</h1>
                    <p className="text-muted-foreground">Criação e acompanhamento de planos educacionais.</p>
                </div>
                {/* <Link href="/plans/new" passHref> */}
                    <Button disabled>
                        <PlusCircle className="mr-2 h-4 w-4" />
                        Criar Novo Plano
                    </Button>
                {/* </Link> */}
            </div>
            <Card className="mt-8">
                <CardHeader>
                    <CardTitle>Lista de Planos</CardTitle>
                    <CardDescription>Consulte e gerencie os planos pedagógicos dos estudantes.</CardDescription>
                </CardHeader>
                <CardContent>
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Título do Plano</TableHead>
                                <TableHead>Estudante</TableHead>
                                <TableHead>Tipo</TableHead>
                                <TableHead>Status</TableHead>
                                <TableHead className="hidden md:table-cell">Data de Criação</TableHead>
                                <TableHead>
                                    <span className="sr-only">Ações</span>
                                </TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {plans.map((plan) => (
                                <TableRow key={plan.id}>
                                    <TableCell className="font-medium">{plan.title}</TableCell>
                                    <TableCell>{plan.student}</TableCell>
                                    <TableCell>
                                      <Badge variant="secondary">{plan.type}</Badge>
                                    </TableCell>
                                    <TableCell>
                                        <Badge variant={
                                            plan.status === 'Em Andamento' ? 'default' :
                                            plan.status === 'Concluído' ? 'outline' :
                                            'secondary'
                                        }>{plan.status}</Badge>
                                    </TableCell>
                                    <TableCell className="hidden md:table-cell">{plan.createdAt}</TableCell>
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
                                                <DropdownMenuItem>Duplicar</DropdownMenuItem>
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
