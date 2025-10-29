
import { DashboardLayout } from "@/components/dashboard-layout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Megaphone, MessageSquare, BookOpen, Bell } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

const features = [
  {
    title: "Mural de Avisos",
    description: "Comunicados e informes técnicos para toda a equipe.",
    icon: Megaphone,
    href: "/communication/announcements",
    status: "Disponível",
    enabled: true,
  },
  {
    title: "Chat Interno",
    description: "Troca de mensagens entre equipes, gestores e apoios.",
    icon: MessageSquare,
    href: "/communication/chat",
    status: "Disponível",
    enabled: true,
  },
  {
    title: "Materiais Pedagógicos",
    description: "Compartilhamento de boas práticas e materiais acessíveis.",
    icon: BookOpen,
    href: "/communication/materials",
    status: "Disponível",
    enabled: true,
  },
  {
    title: "Notificações",
    description: "Alertas sobre prazos de relatórios e replanejamentos.",
    icon: Bell,
    href: "/communication/notifications",
    status: "Disponível",
    enabled: true,
  },
];

export default function CommunicationPage() {
  return (
    <DashboardLayout>
      <div className="flex flex-col gap-8">
        <div>
          <h1 className="font-headline text-3xl font-bold tracking-tight">Comunicação e Colaboração</h1>
          <p className="text-muted-foreground">Ferramentas para integrar a equipe e compartilhar informações.</p>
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
