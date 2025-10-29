import { DashboardLayout } from "@/components/dashboard-layout";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Construction } from "lucide-react";

export default function PlansPage() {
    return (
        <DashboardLayout>
            <div className="flex flex-col gap-2">
                <h1 className="font-headline text-3xl font-bold tracking-tight">Planos Pedagógicos</h1>
                <p className="text-muted-foreground">Criação e acompanhamento de planos educacionais.</p>
            </div>
            <Card className="mt-8">
                <CardHeader>
                    <CardTitle>Em Construção</CardTitle>
                    <CardDescription>Esta funcionalidade será implementada em breve.</CardDescription>
                </CardHeader>
                <CardContent className="flex flex-col items-center justify-center gap-4 py-16 text-muted-foreground">
                    <Construction className="h-16 w-16" />
                    <p>A seção para gerenciar PAEE, PEI e Planos Inclusivos está em desenvolvimento.</p>
                </CardContent>
            </Card>
        </DashboardLayout>
    )
}
