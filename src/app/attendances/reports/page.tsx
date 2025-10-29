import { DashboardLayout } from "@/components/dashboard-layout";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Construction } from "lucide-react";
import Link from "next/link";

export default function AttendanceReportsPage() {
    return (
        <DashboardLayout>
            <Link href="/attendances" passHref>
                <Button variant="outline" size="sm" className="mb-4">
                    <ArrowLeft className="mr-2 h-4 w-4" />
                    Voltar
                </Button>
            </Link>
            <div className="flex flex-col gap-2">
                <h1 className="font-headline text-3xl font-bold tracking-tight">Relatórios Individuais de Atendimento</h1>
                <p className="text-muted-foreground">Crie e consulte relatórios de atendimentos.</p>
            </div>
            <Card className="mt-8">
                <CardHeader>
                    <CardTitle>Em Construção</CardTitle>
                    <CardDescription>Esta funcionalidade será implementada em breve.</CardDescription>
                </CardHeader>
                <CardContent className="flex flex-col items-center justify-center gap-4 py-16 text-muted-foreground">
                    <Construction className="h-16 w-16" />
                    <p>A seção de relatórios de atendimento está em desenvolvimento.</p>
                </CardContent>
            </Card>
        </DashboardLayout>
    )
}
