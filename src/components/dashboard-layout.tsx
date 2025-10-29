import Link from 'next/link';
import {
  SidebarProvider,
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarFooter,
  SidebarTrigger,
} from '@/components/ui/sidebar';
import {
  LayoutDashboard,
  FilePlus2,
  BookUser,
  GraduationCap,
  ClipboardList,
  AreaChart,
  Settings,
  ClipboardCheck,
  Megaphone,
} from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from './ui/dropdown-menu';

function Logo() {
  return (
    <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M16 3.5L4.5 9.75V22.25L16 28.5L27.5 22.25V9.75L16 3.5Z" fill="hsl(var(--sidebar-primary))"/>
      <path d="M16 13V28.5L4.5 22.25V9.75L16 13Z" fill="hsl(var(--sidebar-primary))" fillOpacity="0.5"/>
      <path d="M21 12.5L16 15.5L11 12.5L16 9.5L21 12.5Z" stroke="hsl(var(--sidebar-primary-foreground))" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  );
}

const navItems = [
  { href: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/proposals/new', label: 'Proposição de Caso', icon: FilePlus2 },
  { href: '/students', label: 'Estudantes', icon: GraduationCap },
  { href: '/professionals', label: 'Profissionais', icon: BookUser },
  { href: '/plans', label: 'Planos', icon: ClipboardList },
  { href: '/attendances', label: 'Atendimentos', icon: ClipboardCheck },
  { href: '/communication', label: 'Comunicação', icon: Megaphone },
  { href: '/reports', label: 'Relatórios', icon: AreaChart },
];

export function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <SidebarProvider>
        <Sidebar>
          <SidebarHeader>
            <div className="flex items-center gap-3">
              <Logo />
              <h1 className="font-headline text-lg font-semibold text-sidebar-foreground">SIGEE</h1>
            </div>
          </SidebarHeader>
          <SidebarContent>
            <SidebarMenu>
              {navItems.map((item) => (
                <SidebarMenuItem key={item.label}>
                  <SidebarMenuButton asChild tooltip={item.label}>
                    <Link href={item.href}>
                      <item.icon />
                      <span>{item.label}</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarContent>
          <SidebarFooter>
             <SidebarMenu>
                <SidebarMenuItem>
                  <SidebarMenuButton asChild tooltip="Configurações">
                     <Link href="/settings/access">
                      <Settings />
                      <span>Configurações</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
             </SidebarMenu>
            <div className="flex items-center gap-3 border-t border-sidebar-border pt-2">
              <Avatar className="h-9 w-9">
                <AvatarImage src="https://picsum.photos/seed/user/40/40" alt="Avatar do usuário" />
                <AvatarFallback>SA</AvatarFallback>
              </Avatar>
              <div className="flex flex-col">
                <span className="text-sm font-medium text-sidebar-foreground">Super Admin</span>
                <span className="text-xs text-sidebar-foreground/70">admin@sigee.com</span>
              </div>
            </div>
          </SidebarFooter>
        </Sidebar>
        <div className="flex-1 md:pl-[var(--sidebar-width-icon)] group-data-[state=expanded]:md:pl-[var(--sidebar-width)] transition-[padding-left] duration-200">
          <header className="sticky top-0 z-10 flex h-16 items-center justify-between border-b bg-background/80 px-4 backdrop-blur-sm sm:justify-end">
             <SidebarTrigger className="md:hidden" />
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" size="icon">
                    <Settings className="h-5 w-5" />
                    <span className="sr-only">Configurações</span>
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <DropdownMenuLabel>Configurações</DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem asChild><Link href="/settings/access">Usuários e Acessos</Link></DropdownMenuItem>
                  <DropdownMenuItem>Faturamento</DropdownMenuItem>
                  <DropdownMenuItem>Minha Conta</DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
          </header>
          <main className="p-4 sm:p-6 lg:p-8">{children}</main>
        </div>
    </SidebarProvider>
  );
}
