import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowRight, CheckCircle, GraduationCap, Users, Bot } from "lucide-react";
import Link from "next/link";
import Image from "next/image";

function Logo() {
  return (
    <svg width="48" height="48" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M16 3.5L4.5 9.75V22.25L16 28.5L27.5 22.25V9.75L16 3.5Z" fill="hsl(var(--primary))"/>
      <path d="M16 13V28.5L4.5 22.25V9.75L16 13Z" fill="hsl(var(--primary))" fillOpacity="0.5"/>
      <path d="M21 12.5L16 15.5L11 12.5L16 9.5L21 12.5Z" stroke="hsl(var(--primary-foreground))" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  );
}

const features = [
    {
        icon: GraduationCap,
        title: "Gestão de Estudantes",
        description: "Centralize informações, diagnósticos e planos de desenvolvimento individuais.",
    },
    {
        icon: Users,
        title: "Equipe Multidisciplinar",
        description: "Gerencie profissionais, suas especialidades e alocações nas escolas.",
    },
    {
        icon: Bot,
        title: "IA como Aliada",
        description: "Utilize inteligência artificial para auxiliar na criação de proposições de caso.",
    }
]

export default function LandingPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <header className="px-4 lg:px-6 h-16 flex items-center border-b">
        <Link href="/" className="flex items-center justify-center gap-2">
          <Logo />
          <span className="text-xl font-bold font-headline">SIGEE</span>
        </Link>
        <nav className="ml-auto flex gap-4 sm:gap-6">
          <Link className="text-sm font-medium hover:underline underline-offset-4" href="#features">
            Funcionalidades
          </Link>
          <Link className="text-sm font-medium hover:underline underline-offset-4" href="#contact">
            Contato
          </Link>
          <Button asChild>
            <Link href="/dashboard">Acessar o Sistema</Link>
          </Button>
        </nav>
      </header>
      <main className="flex-1">
        <section className="w-full py-12 md:py-24 lg:py-32 xl:py-48 bg-background">
          <div className="container px-4 md:px-6">
            <div className="grid gap-6 lg:grid-cols-[1fr_400px] lg:gap-12 xl:grid-cols-[1fr_600px]">
              <div className="flex flex-col justify-center space-y-4">
                <div className="space-y-2">
                  <h1 className="text-3xl font-bold font-headline tracking-tighter sm:text-5xl xl:text-6xl/none">
                    SIGEE: Transformando a Gestão da Educação Especial
                  </h1>
                  <p className="max-w-[600px] text-muted-foreground md:text-xl">
                    O Sistema Integrado de Gestão da Educação Especial (SIGEE) centraliza, otimiza e humaniza o acompanhamento de estudantes, unindo tecnologia e pedagogia.
                  </p>
                </div>
                <div className="flex flex-col gap-2 min-[400px]:flex-row">
                  <Button asChild size="lg">
                    <Link href="/dashboard">
                      Acessar o Dashboard
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                  </Button>
                </div>
              </div>
              <Image
                src="https://picsum.photos/seed/landing/600/400"
                width="600"
                height="400"
                alt="Hero"
                data-ai-hint="teamwork education"
                className="mx-auto aspect-video overflow-hidden rounded-xl object-cover sm:w-full lg:order-last"
              />
            </div>
          </div>
        </section>
        <section id="features" className="w-full py-12 md:py-24 lg:py-32 bg-muted">
          <div className="container px-4 md:px-6">
            <div className="flex flex-col items-center justify-center space-y-4 text-center">
              <div className="space-y-2">
                <div className="inline-block rounded-lg bg-secondary px-3 py-1 text-sm">Principais Funcionalidades</div>
                <h2 className="text-3xl font-bold font-headline tracking-tighter sm:text-5xl">Uma Plataforma Completa</h2>
                <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                  Desde o cadastro do estudante até a geração de relatórios e colaboração em tempo real, o SIGEE oferece as ferramentas que sua equipe precisa.
                </p>
              </div>
            </div>
            <div className="mx-auto grid max-w-5xl items-start gap-8 sm:grid-cols-2 md:gap-12 lg:grid-cols-3 mt-12">
              {features.map((feature) => (
                <div key={feature.title} className="grid gap-1">
                    <div className="flex items-center gap-2">
                        <feature.icon className="h-6 w-6 text-primary" />
                        <h3 className="text-lg font-bold">{feature.title}</h3>
                    </div>
                  <p className="text-sm text-muted-foreground">{feature.description}</p>
                </div>
              ))}
            </div>
             <div className="mx-auto mt-12 max-w-4xl">
                 <Card>
                    <CardHeader>
                        <CardTitle>E muito mais...</CardTitle>
                    </CardHeader>
                    <CardContent className="grid grid-cols-2 gap-4">
                        <div className="flex items-center gap-2 text-sm"><CheckCircle className="h-4 w-4 text-green-500" /> Planos Pedagógicos (PAEE, PEI)</div>
                        <div className="flex items-center gap-2 text-sm"><CheckCircle className="h-4 w-4 text-green-500" /> Agenda de Atendimentos</div>
                        <div className="flex items-center gap-2 text-sm"><CheckCircle className="h-4 w-4 text-green-500" /> Comunicação (Chat e Mural)</div>
                        <div className="flex items-center gap-2 text-sm"><CheckCircle className="h-4 w-4 text-green-500" /> Relatórios e Indicadores</div>
                        <div className="flex items-center gap-2 text-sm"><CheckCircle className="h-4 w-4 text-green-500" /> Repositório de Materiais</div>
                        <div className="flex items-center gap-2 text-sm"><CheckCircle className="h-4 w-4 text-green-500" /> Controle de Acessos</div>
                    </CardContent>
                 </Card>
             </div>
          </div>
        </section>
        <section id="contact" className="w-full py-12 md:py-24 lg:py-32 border-t">
            <div className="container grid items-center justify-center gap-4 px-4 text-center md:px-6">
                <div className="space-y-3">
                <h2 className="text-3xl font-bold font-headline tracking-tighter md:text-4xl/tight">Pronto para transformar sua gestão?</h2>
                <p className="mx-auto max-w-[600px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                    Entre em contato para uma demonstração ou para saber mais sobre como o SIGEE pode se adaptar às suas necessidades.
                </p>
                </div>
                <div className="mx-auto w-full max-w-sm space-y-2">
                    <Button type="submit" size="lg">Entre em Contato</Button>
                </div>
            </div>
        </section>
      </main>
      <footer className="flex flex-col gap-2 sm:flex-row py-6 w-full shrink-0 items-center px-4 md:px-6 border-t">
        <p className="text-xs text-muted-foreground">&copy; 2024 SIGEE. Todos os direitos reservados.</p>
        <nav className="sm:ml-auto flex gap-4 sm:gap-6">
          <Link className="text-xs hover:underline underline-offset-4" href="#">
            Termos de Serviço
          </Link>
          <Link className="text-xs hover:underline underline-offset-4" href="#">
            Política de Privacidade
          </Link>
        </nav>
      </footer>
    </div>
  );
}
