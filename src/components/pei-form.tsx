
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

const peiFormSchema = z.object({
  specificObjectives: z.string().min(1, "Os objetivos específicos são obrigatórios."),
  strategiesAndResources: z.string().min(1, "As estratégias e recursos são obrigatórios."),
  plannedAdaptations: z.string().min(1, "As adaptações previstas são obrigatórias."),
  evaluationAndReplanning: z.string().min(1, "A avaliação e replanejamento são obrigatórios."),
  complementaryDocs: z.any().optional(),
});

type PeiFormValues = z.infer<typeof peiFormSchema>;

export function PeiForm() {
  const router = useRouter();
  const form = useForm<PeiFormValues>({
    resolver: zodResolver(peiFormSchema),
    defaultValues: {},
  });

  async function onSubmit(data: PeiFormValues) {
    try {
      console.log(data);
      toast({
        title: "Sucesso!",
        description: "Plano PEI salvo com sucesso.",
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
            <AccordionTrigger className="text-lg font-semibold">Planejamento e Execução</AccordionTrigger>
            <AccordionContent className="space-y-4 pt-4">
              <FormField
                control={form.control}
                name="specificObjectives"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Objetivos específicos</FormLabel>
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
                name="plannedAdaptations"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Adaptações previstas</FormLabel>
                    <FormControl><Textarea rows={4} {...field} /></FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </AccordionContent>
          </AccordionItem>

          <AccordionItem value="item-2">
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
          <Button type="submit">Salvar Plano (PEI)</Button>
        </div>
      </form>
    </Form>
  );
}
