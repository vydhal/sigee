
"use client";

import { useState } from 'react';
import { DashboardLayout } from "@/components/dashboard-layout";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowLeft, Clock, PlusCircle } from "lucide-react";
import Link from 'next/link';
import { Badge } from '@/components/ui/badge';
import { format } from 'date-fns';
import { ptBR } from 'date-fns/locale';

const mockAppointments = {
    "2024-07-25": [
        { time: "09:00", student: "Ana Silva", type: "PAEE" },
        { time: "10:00", student: "Bruno Costa", type: "PEI" },
        { time: "11:00", student: "Carlos Dias", type: "Acompanhamento" },
    ],
    "2024-07-29": [
        { time: "14:00", student: "Daniela Rocha", type: "PAEE" },
        { time: "15:00", student: "Eduardo Lima", type: "Visita Técnica" },
    ]
};

export default function SchedulePage() {
    const [date, setDate] = useState<Date | undefined>(new Date());

    const selectedDateString = date ? format(date, 'yyyy-MM-dd') : '';
    const appointmentsForSelectedDay = mockAppointments[selectedDateString as keyof typeof mockAppointments] || [];

    return (
        <DashboardLayout>
            <div className="flex flex-col gap-8">
                <div className="flex items-center justify-between gap-4">
                    <div className="flex items-center gap-4">
                        <Link href="/attendances" passHref>
                            <Button variant="outline" size="icon">
                                <ArrowLeft className="h-4 w-4" />
                            </Button>
                        </Link>
                        <div>
                            <h1 className="font-headline text-3xl font-bold tracking-tight">Agenda de Atendimentos</h1>
                            <p className="text-muted-foreground">Visualize e gerencie os atendimentos.</p>
                        </div>
                    </div>
                    <Button>
                        <PlusCircle className="mr-2 h-4 w-4" />
                        Agendar Atendimento
                    </Button>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    <Card className="lg:col-span-1 h-fit">
                        <CardContent className="p-2">
                             <Calendar
                                mode="single"
                                selected={date}
                                onSelect={setDate}
                                className="w-full"
                                locale={ptBR}
                            />
                        </CardContent>
                    </Card>

                    <Card className="lg:col-span-2">
                        <CardHeader>
                            <CardTitle>
                                Atendimentos para {date ? format(date, "dd 'de' MMMM 'de' yyyy", { locale: ptBR }) : 'Nenhuma data selecionada'}
                            </CardTitle>
                            <CardDescription>
                                {appointmentsForSelectedDay.length > 0 
                                    ? `Você tem ${appointmentsForSelectedDay.length} atendimento(s) agendado(s) para hoje.`
                                    : "Nenhum atendimento agendado para esta data."
                                }
                            </CardDescription>
                        </CardHeader>
                        <CardContent>
                            <div className="space-y-4">
                                {appointmentsForSelectedDay.length > 0 ? (
                                    appointmentsForSelectedDay.map((apt, index) => (
                                        <div key={index} className="flex items-center gap-4 rounded-md border p-4">
                                            <div className="flex items-center gap-2 text-muted-foreground">
                                                <Clock className="h-5 w-5" />
                                                <span className="font-mono text-lg">{apt.time}</span>
                                            </div>
                                            <div className="flex-grow">
                                                <p className="font-semibold">{apt.student}</p>
                                                <p className="text-sm text-muted-foreground">Atendimento Individual</p>
                                            </div>
                                            <Badge variant="secondary">{apt.type}</Badge>
                                        </div>
                                    ))
                                ) : (
                                    <div className="text-center text-muted-foreground py-12">
                                        <p>Selecione uma data no calendário para ver os agendamentos.</p>
                                    </div>
                                )}
                            </div>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </DashboardLayout>
    )
}
