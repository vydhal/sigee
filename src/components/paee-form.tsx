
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

const paeeFormSchema = z.object({
  caseDescription: z.string().min(1, "A descrição do caso é obrigatória."),
  caseFollowUp: z.string().min(1, "O acompanhamento é obrigatório."),
  caseDifficulties: z.string().min(1, "As dificuldades são obrigatórias."),
  objectives: z.string().min(1, "Os objetivos são obrigatórios."),
  serviceOrganization: z.string().min(1, "A organização do atendimento é obrigatória."),
  orientedProfessionals: z.string().min(1, "Os profissionais orientados são obrigatórios."),
  materialSelection: z.string().min(1, "A seleção de material é obrigatória."),
  strategiesAndResources: z.string().min(1, "As estratégias e recursos são obrigatórios."),
  schedule: z.string().min(1, "O cronograma é obrigatório."),
  evaluationAndReplanning: z.string().min(1, "A avaliação e replanejamento são obrigatórios."),
  complementaryDocs: z.any().optional(),
});

type PaeeFormValues = z.infer<typeof paeeFormSchema>;

export function PaeeForm() {
  const router = useRouter();
  const form = useForm<PaeeFormValues>({
    resolver: zodResolver(paeeFormSchema),
    defaultValues: {},
  });

  async function onSubmit(data: PaeeFormValues) {
    try {
      console.log(data);
      toast({
        title: "Sucesso!",
        description: "Plano PAEE salvo com sucesso.",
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
            <AccordionTrigger className="text-lg font-semibold">Estudo de Caso</AccordionTrigger>
            <AccordionContent className="space-y-4 pt-4">
              <FormField
                control={form.control}
                name="caseDescription"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Descrição do caso</FormLabel>
                    <FormControl><Textarea rows={4} {...field} /></FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="caseFollowUp"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Acompanhamento do caso ao longo do período</FormLabel>
                    <FormControl><Textarea rows={4} {...field} /></FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="caseDifficulties"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Dificuldades encontradas no estudo de caso</FormLabel>
                    <FormControl><Textarea rows={4} {...field} /></FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </AccordionContent>
          </AccordionItem>

          <AccordionItem value="item-2">
            <AccordionTrigger className="text-lg font-semibold">Planejamento</AccordionTrigger>
            <AccordionContent className="space-y-4 pt-4">
              <FormField
                control={form.control}
                name="objectives"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Objetivos</FormLabel>
                    <FormControl><Textarea rows={4} {...field} /></FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="serviceOrganization"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Organização do atendimento</FormLabel>
                    <FormControl><Textarea rows={4} {...field} /></FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="orientedProfessionals"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Profissionais orientados durante o PAEE</FormLabel>
                    <FormControl><Textarea rows={4} {...field} /></FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </AccordionContent>
          </AccordionItem>

          <AccordionItem value="item-3">
            <AccordionTrigger className="text-lg font-semibold">Execução e Recursos</AccordionTrigger>
            <AccordionContent className="space-y-4 pt-4">
              <FormField
                control={form.control}
                name="materialSelection"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Seleção e adequação de material</FormLabel>
                    <FormControl><Textarea rows={4} {...field} /></FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="strategiesAndResources"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Estratégias e recursos utilizados</FormLabel>
                    <FormControl><Textarea rows={4} {...field} /></FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="schedule"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Cronograma de atendimento</FormLabel>
                    <FormControl><Textarea rows={4} {...field} /></FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </AccordionContent>
          </AccordionItem>

          <AccordionItem value="item-4">
            <AccordionTrigger className="text-lg font-semibold">Avaliação e Documentos</AccordionTrigger>
            <AccordionContent className="space-y-4 pt-4">
              <FormField
                control={form.control}
                name="evaluationAndReplanning"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Avaliação e replanejamento</FormLabel>
                    <FormControl><Textarea rows={4} {...field} /></FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="complementaryDocs"
                render={({ field: { onChange, value, ...rest } }) => (
                  <FormItem>
                    <FormLabel>Documentos Complementares</FormLabel>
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
                    <FormDescription>Anexe avaliações, relatórios, etc.</FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </AccordionContent>
          </AccordionItem>
        </Accordion>

        <div className="flex justify-end pt-8">
          <Button type="submit">Salvar Plano (PAEE)</Button>
        </div>
      </form>
    </Form>
  );
}
