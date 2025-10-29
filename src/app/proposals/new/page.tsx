import { DashboardLayout } from "@/components/dashboard-layout";
import { CaseProposalForm } from "@/components/case-proposal-form";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export default function NewCaseProposalPage() {
  return (
    <DashboardLayout>
      <div className="flex flex-col gap-8 max-w-4xl mx-auto">
        <div>
          <h1 className="font-headline text-3xl font-bold tracking-tight">Proposição de Caso</h1>
          <p className="text-muted-foreground">Preencha as informações para gerar uma proposta de caso com IA.</p>
        </div>
        <Card>
          <CardHeader>
            <CardTitle>Roteiro para Proposição de Caso</CardTitle>
            <CardDescription>Forneça o máximo de detalhes possível em cada seção. Use as perguntas de apoio como guia.</CardDescription>
          </CardHeader>
          <CardContent>
            <CaseProposalForm />
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
}
