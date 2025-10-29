import { DashboardLayout } from "@/components/dashboard-layout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { CalendarClock, UserCheck, FileText, Building, Activity } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

const features = [
  {
    title: "Agenda de Atendimentos",
    description: "Visualize e gerencie a agenda de atendimentos semanais e mensais.",
    icon: CalendarClock,
    href: "/attendances/schedule",
    status: "Disponível",
    enabled: true,
  },
  {
    title: "Registro de Frequência",
    description: "Marque a presença dos estudantes nos atendimentos agendados.",
    icon: UserCheck,
    href: "/attendances/frequency",
    status: "Disponível",
    enabled: true,
  },
  {
    title: "Relatórios Individuais",
    description: "Crie e consulte relatórios de atendimentos individuais.",
    icon: FileText,
    href: "/attendances/reports",
    status: "Disponível",
    enabled: true,
  },
  {
    title: "Visitas Técnicas",
    description: "Registre visitas técnicas e observações em sala de aula.",
    icon: Building,
    href: "/attendances/visits",
    status: "Disponível",
    enabled: true,
  },
  {
    title: "Acompanhamento de Apoio",
    description: "Preencha a ficha de acompanhamento do apoio escolar.",
    icon: Activity,
    href: "/attendances/follow-up",
    status: "Disponível",
    enabled: true,
  }
];

export default function AttendancesPage() {
  return (
    <DashboardLayout>
      <div className="flex flex-col gap-8">
        <div>
          <h1 className="font-headline text-3xl font-bold tracking-tight">Rotina e Registro de Atividades</h1>
          <p className="text-muted-foreground">Ferramentas para o acompanhamento diário dos estudantes.</p>
        </div>
        
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {features.map((feature) => (
            <Card key={feature.title} className={cn("flex flex-col", !feature.enabled && "bg-muted/50")}>
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div className="flex flex-col gap-1">
                     <CardTitle className="font-headline text-xl">{feature.title}</CardTitle>
                     <CardDescription>{feature.description}</CardDescription>
                  </div>
                  <feature.icon className="h-8 w-8 text-muted-foreground" />
                </div>
              </CardHeader>
              <CardContent className="flex-grow" />
              <CardFooter className="flex justify-between items-center">
                 <span className={cn(
                    "text-xs font-semibold",
                    feature.enabled ? "text-primary" : "text-muted-foreground"
                 )}>{feature.status}</span>
                <Button variant="outline" size="sm" asChild disabled={!feature.enabled}>
                  <Link href={feature.href}>
                    Acessar <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>

      </div>
    </DashboardLayout>
  );
}
