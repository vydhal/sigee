
"use client";

import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "@/hooks/use-toast";
import { useRouter } from "next/navigation";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { Camera, Trash2, Upload, User } from "lucide-react";
import React, { useRef, useState, useEffect } from "react";
import { Dialog, DialogContent, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "./ui/dialog";
import { Alert, AlertDescription, AlertTitle } from "./ui/alert";


const professionalFormSchema = z.object({
  fullName: z.string().min(3, "O nome completo é obrigatório."),
  email: z.string().email("Forneça um email válido."),
  phone: z.string().optional(),
  role: z.string().min(2, "A função é obrigatória."),
  specialty: z.string().optional(),
  status: z.string().min(1, "O status é obrigatório."),
  photo: z.any().optional(),
});

type ProfessionalFormValues = z.infer<typeof professionalFormSchema>;

export function ProfessionalForm() {
  const router = useRouter();
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [hasCameraPermission, setHasCameraPermission] = useState(false);
  const [isCameraOpen, setIsCameraOpen] = useState(false);

  useEffect(() => {
    if (isCameraOpen) {
      const getCameraPermission = async () => {
        try {
          const stream = await navigator.mediaDevices.getUserMedia({ video: true });
          setHasCameraPermission(true);

          if (videoRef.current) {
            videoRef.current.srcObject = stream;
          }
        } catch (error) {
          console.error('Error accessing camera:', error);
          setHasCameraPermission(false);
          toast({
            variant: 'destructive',
            title: 'Acesso à Câmera Negado',
            description: 'Por favor, habilite o acesso à câmera nas configurações do seu navegador.',
          });
          setIsCameraOpen(false);
        }
      };
      getCameraPermission();
    } else {
        if (videoRef.current && videoRef.current.srcObject) {
            const stream = videoRef.current.srcObject as MediaStream;
            stream.getTracks().forEach(track => track.stop());
            videoRef.current.srcObject = null;
        }
    }
  }, [isCameraOpen]);


  const form = useForm<ProfessionalFormValues>({
    resolver: zodResolver(professionalFormSchema),
    defaultValues: {
      phone: "",
      specialty: "",
    }
  });

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result as string);
        form.setValue("photo", file);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleTakePhoto = () => {
    if (videoRef.current) {
      const canvas = document.createElement('canvas');
      canvas.width = videoRef.current.videoWidth;
      canvas.height = videoRef.current.videoHeight;
      const context = canvas.getContext('2d');
      context?.drawImage(videoRef.current, 0, 0, canvas.width, canvas.height);
      const dataUrl = canvas.toDataURL('image/png');
      setImagePreview(dataUrl);
      form.setValue('photo', dataUrl);
      setIsCameraOpen(false);
    }
  }

  const removeImage = () => {
    setImagePreview(null);
    form.setValue("photo", null);
  }

  async function onSubmit(data: ProfessionalFormValues) {
    try {
      console.log(data);
      toast({
        title: "Sucesso!",
        description: "Profissional cadastrado com sucesso.",
        className: 'bg-accent text-accent-foreground border-accent'
      });
      router.push("/professionals");
    } catch (error) {
      toast({
        variant: "destructive",
        title: "Erro",
        description: "Não foi possível cadastrar o profissional.",
      });
    }
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="md:col-span-1 flex flex-col items-center gap-4">
                <Avatar className="w-32 h-32 text-muted-foreground">
                    <AvatarImage src={imagePreview || undefined} alt="Foto do Profissional" />
                    <AvatarFallback className="bg-muted">
                        <User className="w-16 h-16" />
                    </AvatarFallback>
                </Avatar>
                
                <div className="flex gap-2">
                    <Dialog open={isCameraOpen} onOpenChange={setIsCameraOpen}>
                        <DialogTrigger asChild>
                            <Button type="button" variant="outline" size="sm">
                                <Camera className="mr-2 h-4 w-4" />
                                Câmera
                            </Button>
                        </DialogTrigger>
                        <DialogContent className="sm:max-w-[625px]">
                            <DialogHeader>
                                <DialogTitle>Capturar Foto</DialogTitle>
                            </DialogHeader>
                            <div className="flex flex-col gap-4 items-center">
                                <video ref={videoRef} className="w-full aspect-video rounded-md bg-muted" autoPlay muted />
                                { !hasCameraPermission && (
                                    <Alert variant="destructive">
                                        <AlertTitle>Acesso à Câmera Necessário</AlertTitle>
                                        <AlertDescription>
                                        Por favor, permita o acesso à câmera para usar esta funcionalidade.
                                        </AlertDescription>
                                    </Alert>
                                )}
                            </div>
                            <DialogFooter>
                                <Button type="button" onClick={handleTakePhoto} disabled={!hasCameraPermission}>Tirar Foto</Button>
                            </DialogFooter>
                        </DialogContent>
                    </Dialog>

                    <Button type="button" variant="outline" size="sm" asChild>
                        <label htmlFor="photo-upload" className="cursor-pointer">
                            <Upload className="mr-2 h-4 w-4" />
                            Enviar
                            <input id="photo-upload" type="file" accept="image/*" className="sr-only" onChange={handleFileChange} />
                        </label>
                    </Button>
                    
                    {imagePreview && (
                        <Button type="button" variant="destructive" size="sm" onClick={removeImage}>
                            <Trash2 className="mr-2 h-4 w-4" />
                            Remover
                        </Button>
                    )}
                </div>
            </div>

            <div className="md:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-8">
                <div className="space-y-8">
                    <FormField
                        control={form.control}
                        name="fullName"
                        render={({ field }) => (
                            <FormItem>
                            <FormLabel>Nome Completo</FormLabel>
                            <FormControl>
                                <Input placeholder="Nome completo do profissional" {...field} />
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
                        name="phone"
                        render={({ field }) => (
                            <FormItem>
                            <FormLabel>Telefone (Opcional)</FormLabel>
                            <FormControl>
                                <Input placeholder="(00) 90000-0000" {...field} />
                            </FormControl>
                            <FormMessage />
                            </FormItem>
                        )}
                    />
                </div>

                <div className="space-y-8">
                    <FormField
                        control={form.control}
                        name="role"
                        render={({ field }) => (
                            <FormItem>
                            <FormLabel>Função / Cargo</FormLabel>
                            <FormControl>
                                <Input placeholder="Ex: Professor de AEE" {...field} />
                            </FormControl>
                            <FormMessage />
                            </FormItem>
                        )}
                    />
                    <FormField
                        control={form.control}
                        name="status"
                        render={({ field }) => (
                            <FormItem>
                            <FormLabel>Status</FormLabel>
                            <Select onValueChange={field.onChange} defaultValue={field.value}>
                                <FormControl>
                                <SelectTrigger>
                                    <SelectValue placeholder="Selecione o status" />
                                </SelectTrigger>
                                </FormControl>
                                <SelectContent>
                                    <SelectItem value="Ativo">Ativo</SelectItem>
                                    <SelectItem value="Inativo">Inativo</SelectItem>
                                </SelectContent>
                            </Select>
                            <FormMessage />
                            </FormItem>
                        )}
                    />
                    <FormField
                        control={form.control}
                        name="specialty"
                        render={({ field }) => (
                            <FormItem>
                            <FormLabel>Especialidade (Opcional)</FormLabel>
                            <FormControl>
                                <Textarea className="min-h-[108px]" placeholder="Descreva as especialidades do profissional" {...field} />
                            </FormControl>
                            <FormMessage />
                            </FormItem>
                        )}
                    />
                </div>
            </div>
        </div>

        <div className="flex justify-end pt-8">
          <Button type="submit">Cadastrar Profissional</Button>
        </div>
      </form>
    </Form>
  );
}
