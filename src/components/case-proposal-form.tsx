"use client";

import { useFormState, useFormStatus } from 'react-dom';
import { handleGenerateProposal, FormState } from '@/app/proposals/new/actions';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Sparkles, Loader, Terminal, Lightbulb, Users } from 'lucide-react';
import { useEffect, useRef } from 'react';
import { useToast } from '@/hooks/use-toast';

const studentQuestions = [
    "O aluno gosta da escola?",
    "Tem amigos? Tem um colega predileto?",
    "Quais as atividades que ele gosta mais de fazer?",
    "Para ele, que tarefas são mais difíceis? Por quê?",
    "O aluno é capaz de expressar suas necessidades, desejos e interesses? De que maneira?",
    "O aluno costuma pedir ajuda aos professores? Por quê? Qual é a opinião do aluno sobre seus professores?",
    "Por que ele acha importante vir à escola e estudar nela?",
    "Está satisfeito com os apoios (material pedagógico especializado, equipamentos, informática acessível, intérprete, outros atendimentos) que dispõe no momento? Desejaria ter outros? Quais?",
];

const schoolQuestions = [
    "O aluno participa de todas as atividades e interage em todos os espaços da escola? Como? Se não participa, por quê?",
    "Das atividades propostas para a turma, quais ele realiza com facilidade e quais ele não realiza ou realiza com dificuldades? Por quê?",
    "Como é a participação do aluno nas atividades propostas à sua turma?",
    "Quais são as necessidades específicas do aluno, decorrentes da deficiência? Quais são as barreiras impostas pelo ambiente escolar?",
    "Que tipo de atendimento educacional e/ou clínico o aluno já recebe e quais são os profissionais envolvidos?",
    "O que os professores pensam sobre interesses e expectativas do aluno em relação à sua formação escolar?",
    "Como é esse aluno do ponto de vista social, afetivo, cognitivo, motor, familiar e outros?",
    "Qual a avaliação que o professor de sala de aula faz sobre o desempenho escolar desse aluno?",
    "Quais as preocupações apontadas pelo professor de sala de aula e quais os apoios que ele sugere para o aluno?",
    "Como a comunidade escolar percebe a interação do aluno com seus colegas de turma?",
    "Quais as expectativas escolares do professor em relação a esse aluno?",
    "Quais são as principais habilidades e potencialidades do aluno, segundo os professores?",
    "Qual é o motivo que levou o professor de sala de aula solicitar os serviços do AEE para esse aluno?",
    "A escola dispõe de recursos de acessibilidade para o aluno? Quais os recursos humanos e materiais necessários?",
    "Quem avaliou os recursos utilizados por esse aluno? Eles atendem às suas necessidades?", 
    "Como é o envolvimento afetivo, social da turma com o aluno?",
    "Qual é a opinião da escola sobre seu desenvolvimento escolar?",
];

const familyQuestions = [
    "Qual é a opinião da família sobre a vida escolar do aluno?",
    "A família se envolve com a escola? Participa de reuniões, de comemorações entre outras atividades da escola?",
    "Tem consciência dos direitos de seu filho à educação inclusiva? Exige a garantia de seus direitos?",
    "A família identifica habilidades, necessidades e dificuldades na vida pessoal e escolar do aluno? Quais?",
    "Quais as expectativas da família com relação ao desenvolvimento e escolarização de seu filho?",
];

const initialState: FormState = { message: '' };

function QuestionHelper({ title, questions }: { title: string; questions: string[] }) {
    return (
        <Accordion type="single" collapsible className="w-full mb-2">
            <AccordionItem value="item-1">
                <AccordionTrigger className="text-sm text-muted-foreground hover:no-underline">Ver perguntas de apoio</AccordionTrigger>
                <AccordionContent>
                    <ul className="list-disc space-y-2 pl-5 text-sm text-muted-foreground">
                        {questions.map((q, i) => <li key={i}>{q}</li>)}
                    </ul>
                </AccordionContent>
            </AccordionItem>
        </Accordion>
    )
}

function SubmitButton() {
    const { pending } = useFormStatus();
    return (
        <Button type="submit" disabled={pending} className="w-full sm:w-auto">
            {pending ? (
                <>
                    <Loader className="mr-2 h-4 w-4 animate-spin" />
                    Gerando...
                </>
            ) : (
                <>
                    <Sparkles className="mr-2 h-4 w-4" />
                    Gerar Proposta com IA
                </>
            )}
        </Button>
    );
}

export function CaseProposalForm() {
    const [state, formAction] = useFormState(handleGenerateProposal, initialState);
    const { toast } = useToast();
    const formRef = useRef<HTMLFormElement>(null);
    const resultRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (state.message && state.errors) {
            toast({
                variant: 'destructive',
                title: 'Erro na Submissão',
                description: state.message,
            });
        } else if (state.message && state.data) {
             toast({
                variant: 'default',
                title: 'Sucesso',
                description: state.message,
                className: 'bg-accent text-accent-foreground border-accent'
            });
            formRef.current?.reset();
            setTimeout(() => {
                resultRef.current?.scrollIntoView({ behavior: 'smooth' });
            }, 100);
        }
    }, [state, toast]);

    return (
        <form ref={formRef} action={formAction} className="space-y-8">
            <div className="space-y-2">
                <Label htmlFor="studentName" className="font-semibold text-base">Nome do Estudante</Label>
                <Input id="studentName" name="studentName" placeholder="Nome completo do estudante" />
                {state.errors?.studentName && <p className="text-sm font-medium text-destructive">{state.errors.studentName[0]}</p>}
            </div>

            <div className="space-y-2">
                <Label htmlFor="studentInfo" className="font-semibold text-base">Informações do Aluno</Label>
                <QuestionHelper title="Perguntas de apoio (aluno)" questions={studentQuestions} />
                <Textarea id="studentInfo" name="studentInfo" placeholder="Descreva aqui as informações sobre o aluno..." rows={8} />
                {state.errors?.studentInfo && <p className="text-sm font-medium text-destructive">{state.errors.studentInfo[0]}</p>}
            </div>

            <div className="space-y-2">
                <Label htmlFor="schoolInfo" className="font-semibold text-base">Informações da Escola</Label>
                <QuestionHelper title="Perguntas de apoio (escola)" questions={schoolQuestions} />
                <Textarea id="schoolInfo" name="schoolInfo" placeholder="Descreva aqui as informações sobre a escola..." rows={8} />
                {state.errors?.schoolInfo && <p className="text-sm font-medium text-destructive">{state.errors.schoolInfo[0]}</p>}
            </div>

            <div className="space-y-2">
                <Label htmlFor="familyInfo" className="font-semibold text-base">Informações da Família</Label>
                <QuestionHelper title="Perguntas de apoio (família)" questions={familyQuestions} />
                <Textarea id="familyInfo" name="familyInfo" placeholder="Descreva aqui as informações sobre a família..." rows={8} />
                {state.errors?.familyInfo && <p className="text-sm font-medium text-destructive">{state.errors.familyInfo[0]}</p>}
            </div>
            
            <div className="flex justify-end">
                <SubmitButton />
            </div>

            {state.errors?._form && (
                <Alert variant="destructive">
                    <Terminal className="h-4 w-4" />
                    <AlertTitle>Ocorreu um erro!</AlertTitle>
                    <AlertDescription>{state.errors._form[0]}</AlertDescription>
                </Alert>
            )}

            {state.data && (
                <div ref={resultRef} className="space-y-6 rounded-lg border bg-card p-6 shadow-sm">
                    <h2 className="font-headline text-2xl font-semibold">Proposta Gerada por IA</h2>
                    <div className="space-y-4">
                        <div>
                            <h3 className="flex items-center gap-2 font-semibold text-lg"><Lightbulb className="text-primary"/> Ações Sugeridas</h3>
                            <p className="mt-1 text-card-foreground/90 whitespace-pre-wrap">{state.data.suggestedActions}</p>
                        </div>
                        <div>
                            <h3 className="flex items-center gap-2 font-semibold text-lg"><Users className="text-primary"/> Partes Relevantes</h3>
                            <p className="mt-1 text-card-foreground/90 whitespace-pre-wrap">{state.data.relevantParties}</p>
                        </div>
                    </div>
                </div>
            )}
        </form>
    );
}
