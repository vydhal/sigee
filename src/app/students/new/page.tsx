
import { DashboardLayout } from "@/components/dashboard-layout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { StudentForm } from "@/components/student-form";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function NewStudentPage() {
  return (
    <DashboardLayout>
      <div className="max-w-4xl mx-auto">
        <Link href="/students" passHref>
          <Button variant="outline" size="sm" className="mb-4">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Voltar para a Lista
          </Button>
        </Link>
        <div className="flex flex-col gap-8">
          <div>
            <h1 className="font-headline text-3xl font-bold tracking-tight">Novo Estudante</h1>
            <p className="text-muted-foreground">Preencha os dados para cadastrar um novo estudante.</p>
          </div>
          <Card>
            <CardHeader>
              <CardTitle>Formulário de Cadastro</CardTitle>
              <CardDescription>Forneça as informações detalhadas do estudante.</CardDescription>
            </CardHeader>
            <CardContent>
                <StudentForm />
            </CardContent>
          </Card>
        </div>
      </div>
    </DashboardLayout>
  );
}
