
"use client";

import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Form, FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "@/hooks/use-toast";
import { useRouter } from "next/navigation";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "./ui/accordion";

const duaFormSchema = z.object({
  classProfile: z.string().min(1, "O perfil da turma é obrigatório."),
  learningObjectives: z.string().min(1, "Os objetivos de aprendizagem são obrigatórios."),
  pedagogicalStrategies: z.string().min(1, "As estratégias pedagógicas são obrigatórias."),
  flexibilizationsAndSupports: z.string().min(1, "As flexibilizações e suportes são obrigatórios."),
  evaluationProcess: z.string().min(1, "O processo de avaliação é obrigatório."),
  attachments: z.any().optional(),
});

type DuaFormValues = z.infer<typeof duaFormSchema>;

export function DuaForm() {
  const router = useRouter();
  const form = useForm<DuaFormValues>({
    resolver: zodResolver(duaFormSchema),
    defaultValues: {},
  });

  async function onSubmit(data: DuaFormValues) {
    try {
      console.log(data);
      toast({
        title: "Sucesso!",
        description: "Plano Inclusivo (DUA) salvo com sucesso.",
        className: 'bg-accent text-accent-foreground border-accent'
      });
      router.push("/plans");
    } catch (error) {
      toast({
        variant: "destructive",
        title: "Erro",
        description: "Não foi possível salvar o plano.",
      });
    }
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
        <Accordion type="multiple" className="w-full space-y-4" defaultValue={['item-1']}>
          <AccordionItem value="item-1">
            <AccordionTrigger className="text-lg font-semibold">Análise e Planejamento</AccordionTrigger>
            <AccordionContent className="space-y-4 pt-4">
              <FormField
                control={form.control}
                name="classProfile"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Perfil da turma</FormLabel>
                    <FormControl><Textarea rows={4} placeholder="Identificação dos diversos perfis de aprendizagem na turma..." {...field} /></FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="learningObjectives"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Objetivos de aprendizagem personalizados</FormLabel>
                    <FormControl><Textarea rows={4} placeholder="Definição clara das metas, considerando diferentes formas de acesso..." {...field} /></FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </AccordionContent>
          </AccordionItem>

          <AccordionItem value="item-2">
            <AccordionTrigger className="text-lg font-semibold">Execução e Recursos</AccordionTrigger>
            <AccordionContent className="space-y-4 pt-4">
              <FormField
                control={form.control}
                name="pedagogicalStrategies"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Estratégias pedagógicas e recursos diversificados</FormLabel>
                    <FormControl><Textarea rows={4} placeholder="Descrição das abordagens utilizadas para atender à variabilidade dos alunos..." {...field} /></FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="flexibilizationsAndSupports"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Flexibilizações e suportes planejados</FormLabel>
                    <FormControl><Textarea rows={4} placeholder="Adaptações curriculares, tecnológicas e organizacionais..." {...field} /></FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </AccordionContent>
          </AccordionItem>
          
          <AccordionItem value="item-3">
            <AccordionTrigger className="text-lg font-semibold">Avaliação e Anexos</AccordionTrigger>
            <AccordionContent className="space-y-4 pt-4">
              <FormField
                control={form.control}
                name="evaluationProcess"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Processos de avaliação e replanejamento contínuo</FormLabel>
                    <FormControl><Textarea rows={4} placeholder="Múltiplas formas de demonstrar aprendizagem e revisão constante das práticas..." {...field} /></FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="attachments"
                render={({ field: { onChange, value, ...rest } }) => (
                  <FormItem>
                    <FormLabel>Anexos e evidências complementares</FormLabel>
                    <FormControl>
                      <Input
                        type="file"
                        multiple
                        onChange={(e) => {
                          onChange(e.target.files);
                        }}
                        {...rest}
                      />
                    </FormControl>
                    <FormDescription>Anexe avaliações, relatórios, produções dos estudantes, etc.</FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </AccordionContent>
          </AccordionItem>
        </Accordion>

        <div className="flex justify-end pt-8">
          <Button type="submit">Salvar Plano (DUA)</Button>
        </div>
      </form>
    </Form>
  );
}
