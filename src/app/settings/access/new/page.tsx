
import { DashboardLayout } from "@/components/dashboard-layout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { UserAccessForm } from "@/components/user-access-form";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function NewUserPage() {
  return (
    <DashboardLayout>
      <div className="max-w-2xl mx-auto">
        <Link href="/settings/access" passHref>
          <Button variant="outline" size="sm" className="mb-4">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Voltar para a Lista
          </Button>
        </Link>
        <div className="flex flex-col gap-8">
          <div>
            <h1 className="font-headline text-3xl font-bold tracking-tight">Criar Novo Usuário</h1>
            <p className="text-muted-foreground">Preencha os dados para criar um novo acesso ao sistema.</p>
          </div>
          <Card>
            <CardHeader>
              <CardTitle>Formulário de Criação</CardTitle>
              <CardDescription>Defina as informações e permissões do usuário.</CardDescription>
            </CardHeader>
            <CardContent>
                <UserAccessForm />
            </CardContent>
          </Card>
        </div>
      </div>
    </DashboardLayout>
  );
}
