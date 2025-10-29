
"use client";

import { DashboardLayout } from "@/components/dashboard-layout";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, LineChart, Line } from 'recharts';
import { GraduationCap, Percent, BookCheck, Users2 } from "lucide-react";

const kpiData = [
    { title: "Estudantes Atendidos", value: "1.250", icon: GraduationCap, description: "Total de estudantes com planos ativos." },
    { title: "Frequência Média", value: "92%", icon: Percent, description: "Média de presença nos atendimentos." },
    { title: "Evolução dos Planos", value: "78%", icon: BookCheck, description: "Objetivos de planos AEE atingidos." },
    { title: "Apoios por Escola", value: "150", icon: Users2, description: "Profissionais de apoio alocados." },
]

const supportBySchoolData = [
  { name: 'Escola A', 'Apoios': 40 },
  { name: 'Escola B', 'Apoios': 30 },
  { name: 'Escola C', 'Apoios': 20 },
  { name: 'Escola D', 'Apoios': 27 },
  { name: 'Escola E', 'Apoios': 18 },
  { name: 'Escola F', 'Apoios': 23 },
  { name: 'Escola G', 'Apoios': 34 },
];

const planEvolutionData = [
  { name: 'Jan', 'Objetivos Cumpridos': 20, 'Objetivos Propostos': 30 },
  { name: 'Fev', 'Objetivos Cumpridos': 25, 'Objetivos Propostos': 35 },
  { name: 'Mar', 'Objetivos Cumpridos': 40, 'Objetivos Propostos': 50 },
  { name: 'Abr', 'Objetivos Cumpridos': 45, 'Objetivos Propostos': 55 },
  { name: 'Mai', 'Objetivos Cumpridos': 60, 'Objetivos Propostos': 70 },
  { name: 'Jun', 'Objetivos Cumpridos': 78, 'Objetivos Propostos': 90 },
];

export default function ReportsPage() {
    return (
        <DashboardLayout>
            <div className="flex flex-col gap-8">
                <div className="flex flex-col gap-2">
                    <h1 className="font-headline text-3xl font-bold tracking-tight">Relatórios e Indicadores</h1>
                    <p className="text-muted-foreground">Análise de dados e monitoramento de desempenho.</p>
                </div>

                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                    {kpiData.map((kpi) => (
                        <Card key={kpi.title}>
                            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                                <CardTitle className="text-sm font-medium">{kpi.title}</CardTitle>
                                <kpi.icon className="h-4 w-4 text-muted-foreground" />
                            </CardHeader>
                            <CardContent>
                                <div className="text-2xl font-bold">{kpi.value}</div>
                                <p className="text-xs text-muted-foreground">{kpi.description}</p>
                            </CardContent>
                        </Card>
                    ))}
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    <Card>
                        <CardHeader>
                            <CardTitle>Quantitativo de Apoios por Escola</CardTitle>
                            <CardDescription>Distribuição de profissionais de apoio (mediadores/cuidadores) por unidade escolar.</CardDescription>
                        </CardHeader>
                        <CardContent>
                            <ResponsiveContainer width="100%" height={300}>
                                <BarChart data={supportBySchoolData}>
                                    <CartesianGrid strokeDasharray="3 3" />
                                    <XAxis dataKey="name" fontSize={12} tickLine={false} axisLine={false} />
                                    <YAxis fontSize={12} tickLine={false} axisLine={false} />
                                    <Tooltip />
                                    <Legend />
                                    <Bar dataKey="Apoios" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} />
                                </BarChart>
                            </ResponsiveContainer>
                        </CardContent>
                    </Card>
                    <Card>
                        <CardHeader>
                            <CardTitle>Evolução dos Objetivos (Planos AEE)</CardTitle>
                            <CardDescription>Acompanhamento mensal de objetivos propostos versus objetivos cumpridos.</CardDescription>
                        </CardHeader>
                        <CardContent>
                            <ResponsiveContainer width="100%" height={300}>
                                <LineChart data={planEvolutionData}>
                                    <CartesianGrid strokeDasharray="3 3" />
                                    <XAxis dataKey="name" fontSize={12} tickLine={false} axisLine={false} />
                                    <YAxis fontSize={12} tickLine={false} axisLine={false} />
                                    <Tooltip />
                                    <Legend />
                                    <Line type="monotone" dataKey="Objetivos Propostos" stroke="hsl(var(--muted-foreground))" strokeWidth={2} />
                                    <Line type="monotone" dataKey="Objetivos Cumpridos" stroke="hsl(var(--primary))" strokeWidth={2} />
                                </LineChart>
                            </ResponsiveContainer>
                        </CardContent>
                    </Card>
                </div>

            </div>
        </DashboardLayout>
    )
}
