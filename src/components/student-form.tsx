
"use client";

import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Form, FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "@/hooks/use-toast";
import { useRouter } from "next/navigation";
import { Calendar } from "@/components/ui/calendar"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { CalendarIcon, Upload } from "lucide-react"
import { format } from "date-fns"
import { cn } from "@/lib/utils"


const studentFormSchema = z.object({
  fullName: z.string().min(3, "O nome completo é obrigatório."),
  socialName: z.string().optional(),
  birthDate: z.date({ required_error: "A data de nascimento é obrigatória." }),
  motherName: z.string().min(3, "O nome da mãe é obrigatório."),
  fatherName: z.string().optional(),
  address: z.string().min(5, "O endereço é obrigatório."),
  diagnosis: z.string().min(3, "O diagnóstico é obrigatório."),
  specialNeeds: z.string().optional(),
  interventionHistory: z.string().optional(),
  medicalReport: z.any().optional(),
  schoolGrade: z.string().min(1, "A série/ano é obrigatória."),
  schoolShift: z.string().min(1, "O turno é obrigatório."),
  schoolClass: z.string().min(1, "A turma é obrigatória."),
});

type StudentFormValues = z.infer<typeof studentFormSchema>;

export function StudentForm() {
  const router = useRouter();
  const form = useForm<StudentFormValues>({
    resolver: zodResolver(studentFormSchema),
    defaultValues: {
        socialName: "",
        fatherName: "",
        specialNeeds: "",
        interventionHistory: ""
    }
  });

  async function onSubmit(data: StudentFormValues) {
    try {
      // Aqui você faria a chamada para a sua API/ação de servidor
      console.log(data);
      toast({
        title: "Sucesso!",
        description: "Estudante cadastrado com sucesso.",
        className: 'bg-accent text-accent-foreground border-accent'
      });
      router.push("/students");
    } catch (error) {
      toast({
        variant: "destructive",
        title: "Erro",
        description: "Não foi possível cadastrar o estudante.",
      });
    }
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Coluna da Esquerda */}
            <div className="space-y-8">
                <FormField
                    control={form.control}
                    name="fullName"
                    render={({ field }) => (
                        <FormItem>
                        <FormLabel>Nome Completo</FormLabel>
                        <FormControl>
                            <Input placeholder="Nome completo do estudante" {...field} />
                        </FormControl>
                        <FormMessage />
                        </FormItem>
                    )}
                />
                <FormField
                    control={form.control}
                    name="socialName"
                    render={({ field }) => (
                        <FormItem>
                        <FormLabel>Nome Social (Opcional)</FormLabel>
                        <FormControl>
                            <Input placeholder="Nome social, se aplicável" {...field} />
                        </FormControl>
                        <FormMessage />
                        </FormItem>
                    )}
                />
                <FormField
                    control={form.control}
                    name="birthDate"
                    render={({ field }) => (
                        <FormItem className="flex flex-col">
                        <FormLabel>Data de Nascimento</FormLabel>
                        <Popover>
                            <PopoverTrigger asChild>
                            <FormControl>
                                <Button
                                variant={"outline"}
                                className={cn(
                                    "w-full pl-3 text-left font-normal",
                                    !field.value && "text-muted-foreground"
                                )}
                                >
                                {field.value ? (
                                    format(field.value, "dd/MM/yyyy")
                                ) : (
                                    <span>Selecione a data</span>
                                )}
                                <CalendarIcon className="ml-auto h-4 w-4 opacity-50" />
                                </Button>
                            </FormControl>
                            </PopoverTrigger>
                            <PopoverContent className="w-auto p-0" align="start">
                            <Calendar
                                mode="single"
                                selected={field.value}
                                onSelect={field.onChange}
                                disabled={(date) =>
                                date > new Date() || date < new Date("1900-01-01")
                                }
                                initialFocus
                            />
                            </PopoverContent>
                        </Popover>
                        <FormMessage />
                        </FormItem>
                    )}
                />
                <FormField
                    control={form.control}
                    name="motherName"
                    render={({ field }) => (
                        <FormItem>
                        <FormLabel>Nome da Mãe / Responsável</FormLabel>
                        <FormControl>
                            <Input placeholder="Nome completo da mãe" {...field} />
                        </FormControl>
                        <FormMessage />
                        </FormItem>
                    )}
                />
                <FormField
                    control={form.control}
                    name="fatherName"
                    render={({ field }) => (
                        <FormItem>
                        <FormLabel>Nome do Pai (Opcional)</FormLabel>
                        <FormControl>
                            <Input placeholder="Nome completo do pai" {...field} />
                        </FormControl>
                        <FormMessage />
                        </FormItem>
                    )}
                />
                <FormField
                    control={form.control}
                    name="address"
                    render={({ field }) => (
                        <FormItem>
                        <FormLabel>Endereço</FormLabel>
                        <FormControl>
                            <Textarea placeholder="Endereço completo do estudante" {...field} />
                        </FormControl>
                        <FormMessage />
                        </FormItem>
                    )}
                />
            </div>

            {/* Coluna da Direita */}
            <div className="space-y-8">
                 <FormField
                    control={form.control}
                    name="diagnosis"
                    render={({ field }) => (
                        <FormItem>
                        <FormLabel>Diagnóstico / Hipótese</FormLabel>
                        <FormControl>
                            <Textarea placeholder="Descreva o diagnóstico ou hipótese diagnóstica" {...field} />
                        </FormControl>
                        <FormMessage />
                        </FormItem>
                    )}
                />
                 <FormField
                    control={form.control}
                    name="specialNeeds"
                    render={({ field }) => (
                        <FormItem>
                        <FormLabel>Necessidades Específicas / Nível de Suporte (Opcional)</FormLabel>
                        <FormControl>
                            <Textarea placeholder="Descreva as necessidades de apoio (Ex: TEA Nível 1, DI, DV)" {...field} />
                        </FormControl>
                        <FormMessage />
                        </FormItem>
                    )}
                />
                <FormField
                    control={form.control}
                    name="interventionHistory"
                    render={({ field }) => (
                        <FormItem>
                        <FormLabel>Histórico de Atendimentos e Intervenções (Opcional)</FormLabel>
                        <FormControl>
                            <Textarea placeholder="Descreva os atendimentos educacionais e clínicos já realizados" {...field} />
                        </FormControl>
                        <FormMessage />
                        </FormItem>
                    )}
                />
                <FormField
                  control={form.control}
                  name="medicalReport"
                  render={({ field: { onChange, value, ...rest } }) => (
                    <FormItem>
                      <FormLabel>Laudo Médico (PDF)</FormLabel>
                      <FormControl>
                        <Input
                          type="file"
                          accept="application/pdf"
                          onChange={(e) => {
                            const file = e.target.files?.[0];
                            onChange(file);
                          }}
                          {...rest}
                        />
                      </FormControl>
                      <FormDescription>Anexe o laudo ou outros documentos relevantes em formato PDF.</FormDescription>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <div className="grid grid-cols-2 gap-4">
                    <FormField
                        control={form.control}
                        name="schoolGrade"
                        render={({ field }) => (
                            <FormItem>
                            <FormLabel>Série / Ano</FormLabel>
                            <FormControl>
                                <Input placeholder="Ex: 5º Ano" {...field} />
                            </FormControl>
                            <FormMessage />
                            </FormItem>
                        )}
                    />
                     <FormField
                        control={form.control}
                        name="schoolClass"
                        render={({ field }) => (
                            <FormItem>
                            <FormLabel>Turma</FormLabel>
                            <FormControl>
                                <Input placeholder="Ex: A" {...field} />
                            </FormControl>
                            <FormMessage />
                            </FormItem>
                        )}
                    />
                </div>
                 <FormField
                    control={form.control}
                    name="schoolShift"
                    render={({ field }) => (
                        <FormItem>
                        <FormLabel>Turno</FormLabel>
                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                            <FormControl>
                            <SelectTrigger>
                                <SelectValue placeholder="Selecione o turno" />
                            </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                                <SelectItem value="Matutino">Matutino</SelectItem>
                                <SelectItem value="Vespertino">Vespertino</SelectItem>
                                <SelectItem value="Noturno">Noturno</SelectItem>
                                <SelectItem value="Integral">Integral</SelectItem>
                            </SelectContent>
                        </Select>
                        <FormMessage />
                        </FormItem>
                    )}
                />
            </div>
        </div>

        <div className="flex justify-end pt-8">
          <Button type="submit">Cadastrar Estudante</Button>
        </div>
      </form>
    </Form>
  );
}

    