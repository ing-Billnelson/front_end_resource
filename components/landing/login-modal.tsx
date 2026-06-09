"use client";

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Eye, EyeOff, Mail, Lock, User, Building2, Phone, CheckCircle2, XCircle, AlertCircle, Loader2 } from 'lucide-react';
import Link from 'next/link';
import { useForm, useWatch } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { loginUser, registerUser } from '@/lib/api';
import { OrganizationsService } from '@/lib/services/OrganizationsService';
import { useAuthStore } from '@/lib/stores/auth.store';
import { toast } from 'sonner';

// ── Règles mot de passe alignées sur le backend ──────────────────────────────
const PWD_RULES = {
  length:  { label: '10 caractères minimum', test: (v: string) => v.length >= 10 },
  upper:   { label: 'Une lettre majuscule',  test: (v: string) => /[A-Z]/.test(v) },
  lower:   { label: 'Une lettre minuscule',  test: (v: string) => /[a-z]/.test(v) },
  digit:   { label: 'Un chiffre',            test: (v: string) => /\d/.test(v) },
  symbol:  { label: 'Un symbole (!@#$…)',    test: (v: string) => /[^A-Za-z0-9]/.test(v) },
};

const passwordSchema = z.string()
  .min(10, '10 caractères minimum')
  .regex(/[A-Z]/, 'Une majuscule requise')
  .regex(/[a-z]/, 'Une minuscule requise')
  .regex(/\d/, 'Un chiffre requis')
  .regex(/[^A-Za-z0-9]/, 'Un symbole requis');

const loginSchema = z.object({
  email: z.string().min(1, 'Email requis').email('Email invalide'),
  password: z.string().min(1, 'Mot de passe requis'),
});

const registerSchema = z.object({
  firstName: z.string().min(1, 'Prénom requis'),
  lastName: z.string().min(1, 'Nom requis'),
  username: z.string().optional(),
  email: z.string().min(1, 'Email requis').email('Email invalide'),
  phoneNumber: z.string().optional(),
  company: z.string().min(1, 'Entreprise requise'),
  password: passwordSchema,
  confirmPassword: z.string().min(1, 'Confirmation requise'),
}).refine(d => d.password === d.confirmPassword, {
  message: 'Les mots de passe ne correspondent pas',
  path: ['confirmPassword'],
});

type LoginForm = z.infer<typeof loginSchema>;
type RegisterForm = z.infer<typeof registerSchema>;

interface LoginModalProps {
  isOpen: boolean;
  onClose: () => void;
}

// ── Composant réutilisable pour les erreurs de champ ─────────────────────────
function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="flex items-center gap-1 text-xs text-red-600 mt-1">
      <AlertCircle className="h-3 w-3 flex-shrink-0" />
      {message}
    </p>
  );
}

// ── Indicateur visuel des règles de mot de passe ──────────────────────────────
function PasswordStrength({ value }: { value: string }) {
  if (!value) return null;
  const passed = Object.values(PWD_RULES).filter(r => r.test(value)).length;
  const colors = ['bg-red-400', 'bg-orange-400', 'bg-yellow-400', 'bg-lime-400', 'bg-green-500'];
  return (
    <div className="mt-2 space-y-2">
      <div className="flex gap-1">
        {Object.keys(PWD_RULES).map((key, i) => (
          <div key={key} className={`h-1 flex-1 rounded-full transition-all ${i < passed ? colors[passed - 1] : 'bg-gray-200'}`} />
        ))}
      </div>
      <ul className="space-y-1">
        {Object.entries(PWD_RULES).map(([key, rule]) => {
          const ok = rule.test(value);
          return (
            <li key={key} className={`flex items-center gap-1.5 text-xs transition-colors ${ok ? 'text-green-600' : 'text-gray-400'}`}>
              {ok ? <CheckCircle2 className="h-3 w-3" /> : <XCircle className="h-3 w-3" />}
              {rule.label}
            </li>
          );
        })}
      </ul>
    </div>
  );
}

// ── Champ mot de passe avec toggle visibilité ─────────────────────────────────
function PasswordInput({ id, placeholder, registration, error, showStrength = false, watchValue = '' }: {
  id: string;
  placeholder: string;
  registration: any;
  error?: string;
  showStrength?: boolean;
  watchValue?: string;
}) {
  const [show, setShow] = useState(false);
  return (
    <div>
      <div className="relative">
        <Lock className="absolute left-3 top-3 h-4 w-4 text-gray-400 pointer-events-none" />
        <Input
          id={id}
          type={show ? 'text' : 'password'}
          placeholder={placeholder}
          className={`pl-10 pr-10 ${error ? 'border-red-400 focus-visible:ring-red-300' : ''}`}
          {...registration}
        />
        <button
          type="button"
          tabIndex={-1}
          onClick={() => setShow(s => !s)}
          className="absolute right-3 top-3 text-gray-400 hover:text-gray-600"
        >
          {show ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
        </button>
      </div>
      <FieldError message={error} />
      {showStrength && <PasswordStrength value={watchValue} />}
    </div>
  );
}

// ── Modal principal ──────────────────────────────────────────────────────────
export function LoginModal({ isOpen, onClose }: LoginModalProps) {
  const router = useRouter();
  const { isAuthenticated } = useAuthStore();
  const [isLoading, setIsLoading] = useState(false);
  const [activeTab, setActiveTab] = useState('login');
  const [serverError, setServerError] = useState<string | null>(null);

  const loginForm = useForm<LoginForm>({
    resolver: zodResolver(loginSchema),
    mode: 'onBlur',
  });

  const registerForm = useForm<RegisterForm>({
    resolver: zodResolver(registerSchema),
    mode: 'onBlur',
  });

  const watchedPassword = useWatch({ control: registerForm.control, name: 'password', defaultValue: '' });

  const handleLogin = async (data: LoginForm) => {
    setServerError(null);
    setIsLoading(true);
    try {
      const user = await loginUser(data as any);
      if (user) {
        let hasOrg = false;
        try {
          const orgs = await OrganizationsService.getMyOrganizations();
          hasOrg = Array.isArray(orgs) && orgs.length > 0;
        } catch { hasOrg = false; }
        toast.success('Connexion réussie !');
        onClose();
        router.push(hasOrg ? '/dashboard' : '/onboarding');
      }
    } catch (error: any) {
      setServerError(error.message || 'Email ou mot de passe invalide.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleRegister = async (data: RegisterForm) => {
    setServerError(null);
    setIsLoading(true);
    try {
      const { confirmPassword, company, ...rest } = data;
      const session = await registerUser({
        ...rest,
        company,
        accountType: 'BUSINESS',
        businessType: 'RETAIL',
        onboardingData: { tradeName: company },
      });
      if (session?.accessToken || isAuthenticated) {
        toast.success('Compte créé ! Configurez votre organisation.');
        onClose();
        router.push('/onboarding');
      } else {
        toast.success('Inscription réussie ! Connectez-vous pour continuer.');
        setActiveTab('login');
        loginForm.reset({ email: data.email, password: '' });
      }
    } catch (error: any) {
      setServerError(error.message || "Erreur lors de la création du compte.");
    } finally {
      setIsLoading(false);
    }
  };

  const clearServerError = () => setServerError(null);

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md w-full mx-4 max-h-[90vh] overflow-y-auto bg-white rounded-xl shadow-xl border border-gray-200">
        <DialogHeader className="space-y-3 pb-2 border-b border-gray-100">
          <div className="flex items-center justify-center space-x-2">
            <div className="w-8 h-8 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-lg flex items-center justify-center">
              <Building2 className="h-5 w-5 text-white" />
            </div>
            <DialogTitle className="text-xl font-bold text-gray-900 tracking-tight">KSM</DialogTitle>
          </div>
          <p className="text-sm text-gray-500 text-center">Accédez à votre espace de gestion commerciale</p>
        </DialogHeader>

        {/* Erreur serveur globale */}
        {serverError && (
          <div className="flex items-start gap-2 bg-red-50 border border-red-200 rounded-lg px-3 py-2.5 text-sm text-red-700">
            <AlertCircle className="h-4 w-4 flex-shrink-0 mt-0.5" />
            <span>{serverError}</span>
          </div>
        )}

        <Tabs value={activeTab} onValueChange={(v) => { setActiveTab(v); clearServerError(); }} className="w-full mt-1">
          <TabsList className="grid w-full grid-cols-2 bg-gray-100 rounded-lg mb-2">
            <TabsTrigger value="login">Connexion</TabsTrigger>
            <TabsTrigger value="register">Inscription</TabsTrigger>
          </TabsList>

          {/* ── Connexion ── */}
          <TabsContent value="login" className="mt-4">
            <form onSubmit={loginForm.handleSubmit(handleLogin)} noValidate className="space-y-4">
              <div className="space-y-1">
                <Label htmlFor="email">Email</Label>
                <div className="relative">
                  <Mail className="absolute left-3 top-3 h-4 w-4 text-gray-400 pointer-events-none" />
                  <Input
                    id="email"
                    type="email"
                    placeholder="votre@email.com"
                    className={`pl-10 ${loginForm.formState.errors.email ? 'border-red-400 focus-visible:ring-red-300' : ''}`}
                    {...loginForm.register('email')}
                  />
                </div>
                <FieldError message={loginForm.formState.errors.email?.message} />
              </div>

              <div className="space-y-1">
                <Label htmlFor="login-password">Mot de passe</Label>
                <PasswordInput
                  id="login-password"
                  placeholder="Votre mot de passe"
                  registration={loginForm.register('password')}
                  error={loginForm.formState.errors.password?.message}
                />
              </div>

              <div className="flex items-center justify-end">
                <Link href="/forgot-password" onClick={onClose} className="text-sm text-blue-600 hover:underline font-medium">
                  Mot de passe oublié ?
                </Link>
              </div>

              <Button type="submit" className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold" disabled={isLoading}>
                {isLoading ? <><Loader2 className="h-4 w-4 mr-2 animate-spin" /> Connexion…</> : 'Se connecter'}
              </Button>
            </form>
          </TabsContent>

          {/* ── Inscription ── */}
          <TabsContent value="register" className="mt-4">
            <form onSubmit={registerForm.handleSubmit(handleRegister)} noValidate className="space-y-4">
              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <Label htmlFor="firstName">Prénom</Label>
                  <div className="relative">
                    <User className="absolute left-3 top-3 h-4 w-4 text-gray-400 pointer-events-none" />
                    <Input
                      id="firstName"
                      placeholder="Jean"
                      className={`pl-10 ${registerForm.formState.errors.firstName ? 'border-red-400 focus-visible:ring-red-300' : ''}`}
                      {...registerForm.register('firstName')}
                    />
                  </div>
                  <FieldError message={registerForm.formState.errors.firstName?.message} />
                </div>
                <div className="space-y-1">
                  <Label htmlFor="lastName">Nom</Label>
                  <Input
                    id="lastName"
                    placeholder="Dupont"
                    className={registerForm.formState.errors.lastName ? 'border-red-400 focus-visible:ring-red-300' : ''}
                    {...registerForm.register('lastName')}
                  />
                  <FieldError message={registerForm.formState.errors.lastName?.message} />
                </div>
              </div>

              <div className="space-y-1">
                <Label htmlFor="reg-email">Email</Label>
                <div className="relative">
                  <Mail className="absolute left-3 top-3 h-4 w-4 text-gray-400 pointer-events-none" />
                  <Input
                    id="reg-email"
                    type="email"
                    placeholder="votre@email.com"
                    className={`pl-10 ${registerForm.formState.errors.email ? 'border-red-400 focus-visible:ring-red-300' : ''}`}
                    {...registerForm.register('email')}
                  />
                </div>
                <FieldError message={registerForm.formState.errors.email?.message} />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <Label htmlFor="username">Identifiant</Label>
                  <Input id="username" placeholder="jean.dupont" {...registerForm.register('username')} />
                </div>
                <div className="space-y-1">
                  <Label htmlFor="phoneNumber">Téléphone</Label>
                  <div className="relative">
                    <Phone className="absolute left-3 top-3 h-4 w-4 text-gray-400 pointer-events-none" />
                    <Input id="phoneNumber" placeholder="+237 6XX…" className="pl-10" {...registerForm.register('phoneNumber')} />
                  </div>
                </div>
              </div>

              <div className="space-y-1">
                <Label htmlFor="company">Entreprise</Label>
                <div className="relative">
                  <Building2 className="absolute left-3 top-3 h-4 w-4 text-gray-400 pointer-events-none" />
                  <Input
                    id="company"
                    placeholder="Nom de votre entreprise"
                    className={`pl-10 ${registerForm.formState.errors.company ? 'border-red-400 focus-visible:ring-red-300' : ''}`}
                    {...registerForm.register('company')}
                  />
                </div>
                <FieldError message={registerForm.formState.errors.company?.message} />
              </div>

              <div className="space-y-1">
                <Label htmlFor="reg-password">Mot de passe</Label>
                <PasswordInput
                  id="reg-password"
                  placeholder="Choisissez un mot de passe fort"
                  registration={registerForm.register('password')}
                  error={registerForm.formState.errors.password?.message}
                  showStrength
                  watchValue={watchedPassword}
                />
              </div>

              <div className="space-y-1">
                <Label htmlFor="confirmPassword">Confirmer le mot de passe</Label>
                <PasswordInput
                  id="confirmPassword"
                  placeholder="Répétez le mot de passe"
                  registration={registerForm.register('confirmPassword')}
                  error={registerForm.formState.errors.confirmPassword?.message}
                />
              </div>

              <Button type="submit" className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold" disabled={isLoading}>
                {isLoading ? <><Loader2 className="h-4 w-4 mr-2 animate-spin" /> Création en cours…</> : 'Créer mon compte'}
              </Button>
            </form>
          </TabsContent>
        </Tabs>
      </DialogContent>
    </Dialog>
  );
}
