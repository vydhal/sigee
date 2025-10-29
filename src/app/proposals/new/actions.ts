'use server';

import { generateCaseProposals, GenerateCaseProposalsInput, GenerateCaseProposalsOutput } from '@/ai/flows/generate-case-proposals';
import { z } from 'zod';

const formSchema = z.object({
  studentName: z.string().min(1, 'O nome do estudante é obrigatório.'),
  studentInfo: z.string().min(1, 'As informações do aluno são obrigatórias.'),
  schoolInfo: z.string().min(1, 'As informações da escola são obrigatórias.'),
  familyInfo: z.string().min(1, 'As informações da família são obrigatórias.'),
});

export type FormState = {
  message: string;
  data?: GenerateCaseProposalsOutput;
  errors?: {
    studentName?: string[];
    studentInfo?: string[];
    schoolInfo?: string[];
    familyInfo?: string[];
    _form?: string[];
  };
};

export async function handleGenerateProposal(
  prevState: FormState,
  formData: FormData
): Promise<FormState> {
  const rawFormData = {
    studentName: formData.get('studentName'),
    studentInfo: formData.get('studentInfo'),
    schoolInfo: formData.get('schoolInfo'),
    familyInfo: formData.get('familyInfo'),
  };

  const validatedFields = formSchema.safeParse(rawFormData);

  if (!validatedFields.success) {
    return {
      message: 'Erro de validação. Verifique os campos.',
      errors: validatedFields.error.flatten().fieldErrors,
    };
  }

  try {
    const input: GenerateCaseProposalsInput = {
      studentName: validatedFields.data.studentName,
      stakeholderInfo: {
        studentInfo: validatedFields.data.studentInfo,
        schoolInfo: validatedFields.data.schoolInfo,
        familyInfo: validatedFields.data.familyInfo,
      },
    };

    const result = await generateCaseProposals(input);

    return {
      message: 'Proposta gerada com sucesso!',
      data: result,
    };
  } catch (error) {
    console.error('Error generating case proposal:', error);
    return {
      message: 'Ocorreu um erro ao gerar a proposta. Tente novamente.',
      errors: {
        _form: ['Falha na comunicação com o serviço de IA.'],
      },
    };
  }
}
