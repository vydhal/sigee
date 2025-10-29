
import { DashboardLayout } from "@/components/dashboard-layout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowLeft, FileText, File, BookOpen } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { PaeeForm } from "@/components/paee-form";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { PeiForm } from "@/components/pei-form";
import { DuaForm } from "@/components/dua-form";

export default function NewPlanPage() {
  return (
    <DashboardLayout>
      <div className="max-w-5xl mx-auto">
        <Link href="/plans" passHref>
          <Button variant="outline" size="sm" className="mb-4">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Voltar para a Lista de Planos
          </Button>
        </Link>
        <div className="flex flex-col gap-8">
          <div>
            <h1 className="font-headline text-3xl font-bold tracking-tight">Criar Novo Plano Pedagógico</h1>
            <p className="text-muted-foreground">Selecione o tipo de plano e preencha as informações.</p>
          </div>
          
          <Tabs defaultValue="paee" className="w-full">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="paee">
                <FileText className="mr-2"/>PAEE
              </TabsTrigger>
              <TabsTrigger value="pei">
                <File className="mr-2"/>PEI
              </TabsTrigger>
              <TabsTrigger value="inclusivo">
                <BookOpen className="mr-2"/>Plano Inclusivo
              </TabsTrigger>
            </TabsList>

            <TabsContent value="paee">
              <Card>
                <CardHeader>
                  <CardTitle>Plano de Atendimento Educacional Especializado (PAEE)</CardTitle>
                  <CardDescription>Preencha todos os campos para detalhar o plano.</CardDescription>
                </CardHeader>
                <CardContent>
                  <PaeeForm />
                </CardContent>
              </Card>
            </TabsContent>
            
            <TabsContent value="pei">
               <Card>
                <CardHeader>
                  <CardTitle>Plano de Ensino Individualizado (PEI)</CardTitle>
                  <CardDescription>Preencha todos os campos para detalhar o plano.</CardDescription>
                </CardHeader>
                <CardContent>
                  <PeiForm />
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="inclusivo">
              <Card>
                <CardHeader>
                  <CardTitle>Plano Inclusivo (Desenho Universal da Aprendizagem - DUA)</CardTitle>
                  <CardDescription>Preencha todos os campos para detalhar o plano.</CardDescription>
                </CardHeader>
                <CardContent>
                  <DuaForm />
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>

        </div>
      </div>
    </DashboardLayout>
  );
}
