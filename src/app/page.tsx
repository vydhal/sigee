import { DashboardLayout } from '@/components/dashboard-layout';
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  AreaChart,
  ArrowRight,
  FilePlus2,
  GraduationCap,
  Users,
} from "lucide-react"
import Link from 'next/link';

const kpiCards = [
    { title: "Estudantes Atendidos", value: "1,250", change: "+15.2%", icon: GraduationCap },
    { title: "Profissionais Ativos", value: "85", change: "+5", icon: Users },
    { title: "Planos em Andamento", value: "940", change: "-2.1%", icon: FilePlus2 },
    { title: "Relatórios Gerados", value: "320", change: "+8.9%", icon: AreaChart },
];

export default function Home() {
  return (
    <DashboardLayout>
        <div className="flex flex-col gap-8">
            <div className="flex flex-col gap-2">
                <h1 className="font-headline text-3xl font-bold tracking-tight">Dashboard</h1>
                <p className="text-muted-foreground">Visão geral do sistema EducaTech Inclusiva.</p>
            </div>

            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                {kpiCards.map((card) => (
                    <Card key={card.title}>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">{card.title}</CardTitle>
                            <card.icon className="h-4 w-4 text-muted-foreground" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">{card.value}</div>
                            <p className="text-xs text-muted-foreground">{card.change} desde o mês passado</p>
                        </CardContent>
                    </Card>
                ))}
            </div>

            <div className="grid gap-6 lg:grid-cols-2">
                <Card className="col-span-1 lg:col-span-1 flex flex-col bg-primary text-primary-foreground">
                    <CardHeader>
                        <CardTitle className="font-headline">Iniciar um Novo Processo</CardTitle>
                        <CardDescription className="text-primary-foreground/80">
                        Comece a criar uma nova proposição de caso para um estudante.
                        </CardDescription>
                    </CardHeader>
                    <CardContent className="flex-grow">
                        <p className="text-sm text-primary-foreground/90">
                        Utilize nossa ferramenta assistida por IA para gerar sugestões de ações e identificar as partes relevantes a serem envolvidas.
                        </p>
                    </CardContent>
                    <CardFooter>
                        <Link href="/proposals/new" passHref>
                            <Button variant="secondary">
                                Criar Proposição de Caso <ArrowRight className="ml-2 h-4 w-4" />
                            </Button>
                        </Link>
                    </CardFooter>
                </Card>
                
                <Card className="col-span-1 lg:col-span-1 flex flex-col">
                    <CardHeader>
                        <CardTitle className="font-headline">Acesso Rápido</CardTitle>
                        <CardDescription>
                        Navegue para as principais seções do sistema.
                        </CardDescription>
                    </CardHeader>
                    <CardContent className="flex-grow grid grid-cols-2 gap-4">
                        <Link href="/students" passHref><Button variant="outline" className="w-full justify-start">Ver Estudantes</Button></Link>
                        <Link href="/professionals" passHref><Button variant="outline" className="w-full justify-start">Ver Profissionais</Button></Link>
                        <Link href="/plans" passHref><Button variant="outline" className="w-full justify-start">Gerenciar Planos</Button></Link>
                        <Link href="/reports" passHref><Button variant="outline" className="w-full justify-start">Visualizar Relatórios</Button></Link>
                    </CardContent>
                    <CardFooter>
                       <p className="text-xs text-muted-foreground">Use o menu lateral para mais opções.</p>
                    </CardFooter>
                </Card>
            </div>
        </div>
    </DashboardLayout>
  );
}
