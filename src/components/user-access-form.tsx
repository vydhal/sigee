
"use client";

import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { toast } from "@/hooks/use-toast";
import { useRouter } from "next/navigation";
import { Eye, EyeOff } from "lucide-react";
import { useState } from "react";
import { useUserAccess } from "@/contexts/user-access-context";

const roles = [
    "Super Admin",
    "Gerente da Educação Especial Inclusiva",
    "Assessor financeiro",
    "Psicólogo",
    "Formador",
    "Coordenador de AEE",
    "Coordenador de Apoio Escolar",
    "Coordenador de Acessibilidade",
    "Coordenador de Orientação Parental",
    "Professor de AEE",
    "Professor de sala de aula regular",
    "Profissional de Apoio Escolar - mediador ou cuidador",
    "Gestor Escolar",
    "Secretário Escolar",
    "Técnico Pedagógico",
    "Família/Responsável"
];

const userAccessFormSchema = z.object({
  fullName: z.string().min(3, "O nome completo é obrigatório."),
  email: z.string().email("Forneça um email válido."),
  role: z.string().min(1, "O perfil de acesso é obrigatório."),
  password: z.string().min(6, "A senha deve ter no mínimo 6 caracteres."),
});

type UserAccessFormValues = z.infer<typeof userAccessFormSchema>;

export function UserAccessForm() {
  const router = useRouter();
  const { addUser } = useUserAccess();
  const [showPassword, setShowPassword] = useState(false);
  
  const form = useForm<UserAccessFormValues>({
    resolver: zodResolver(userAccessFormSchema),
    defaultValues: {
      fullName: "",
      email: "",
      role: "",
      password: "",
    },
  });

  async function onSubmit(data: UserAccessFormValues) {
    try {
      addUser({
        id: `USR${Math.floor(Math.random() * 1000)}`,
        name: data.fullName,
        email: data.email,
        role: data.role,
        status: "Ativo",
        avatar: `https://picsum.photos/seed/user${Math.floor(Math.random() * 100)}/40/40`,
      });
      toast({
        title: "Sucesso!",
        description: "Usuário criado com sucesso.",
        className: 'bg-accent text-accent-foreground border-accent'
      });
      router.push("/settings/access");
    } catch (error) {
      toast({
        variant: "destructive",
        title: "Erro",
        description: "Não foi possível criar o usuário.",
      });
    }
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
        <FormField
            control={form.control}
            name="fullName"
            render={({ field }) => (
                <FormItem>
                <FormLabel>Nome Completo</FormLabel>
                <FormControl>
                    <Input placeholder="Nome do usuário" {...field} />
                </FormControl>
                <FormMessage />
                </FormItem>
            )}
        />
        <FormField
            control={form.control}
            name="email"
            render={({ field }) => (
                <FormItem>
                <FormLabel>Email</FormLabel>
                <FormControl>
                    <Input type="email" placeholder="email@exemplo.com" {...field} />
                </FormControl>
                <FormMessage />
                </FormItem>
            )}
        />
        <FormField
            control={form.control}
            name="role"
            render={({ field }) => (
                <FormItem>
                <FormLabel>Perfil de Acesso</FormLabel>
                <Select onValueChange={field.onChange} defaultValue={field.value}>
                    <FormControl>
                    <SelectTrigger>
                        <SelectValue placeholder="Selecione um perfil" />
                    </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                        {roles.map(role => (
                            <SelectItem key={role} value={role}>{role}</SelectItem>
                        ))}
                    </SelectContent>
                </Select>
                <FormMessage />
                </FormItem>
            )}
        />
        <FormField
            control={form.control}
            name="password"
            render={({ field }) => (
                <FormItem>
                    <FormLabel>Senha</FormLabel>
                    <FormControl>
                        <div className="relative">
                            <Input 
                                type={showPassword ? "text" : "password"} 
                                placeholder="Defina uma senha inicial" 
                                {...field} 
                            />
                            <Button
                                type="button"
                                variant="ghost"
                                size="icon"
                                className="absolute right-1 top-1/2 -translate-y-1/2 h-7 w-7 text-muted-foreground"
                                onClick={() => setShowPassword(!showPassword)}
                            >
                                {showPassword ? <EyeOff /> : <Eye />}
                            </Button>
                        </div>
                    </FormControl>
                    <FormMessage />
                </FormItem>
            )}
        />
        <div className="flex justify-end pt-4">
          <Button type="submit">Criar Usuário</Button>
        </div>
      </form>
    </Form>
  );
}
