import { DashboardLayout } from "@/components/dashboard-layout";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Construction } from "lucide-react";

export default function ProfessionalsPage() {
    return (
        <DashboardLayout>
            <div className="flex flex-col gap-2">
                <h1 className="font-headline text-3xl font-bold tracking-tight">Profissionais</h1>
                <p className="text-muted-foreground">Gerenciamento de profissionais da Educação Especial.</p>
            </div>
            <Card className="mt-8">
                <CardHeader>
                    <CardTitle>Em Construção</CardTitle>
                    <CardDescription>Esta funcionalidade será implementada em breve.</CardDescription>
                </CardHeader>
                <CardContent className="flex flex-col items-center justify-center gap-4 py-16 text-muted-foreground">
                    <Construction className="h-16 w-16" />
                    <p>A seção de cadastro e gerenciamento de profissionais está em desenvolvimento.</p>
                </CardContent>
            </Card>
        </DashboardLayout>
    )
}
