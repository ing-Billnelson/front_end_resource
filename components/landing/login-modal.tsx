"use client";

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Checkbox } from '@/components/ui/checkbox';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Eye, EyeOff, Mail, Lock, User, Building2, Phone, CheckCircle2, XCircle, AlertCircle, Loader2, ArrowLeft, ChevronRight } from 'lucide-react';
import Link from 'next/link';
import { useForm, useWatch, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { completeLoginWithContext, discoverLoginContexts, probeLoginMfa, registerUser, type LoginOrgOption, isEmailVerificationRequired, type MfaChallenge } from '@/lib/api';
import { MfaLoginStep } from '@/components/landing/mfa-login-step';
import { useAuthStore } from '@/lib/stores/auth.store';
import { toast } from 'sonner';
import { RegisterSuccessSummary } from '@/components/landing/register-success-summary';
import { EmailVerificationStep } from '@/components/landing/email-verification-step';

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
  company: z.string().optional(),
  organizationCode: z.string().optional(),
  accountType: z.enum(['BUSINESS', 'PROSPECT'], {
    required_error: 'Choisissez un type de compte',
  }),
  businessType: z.enum(['RETAIL', 'WHOLESALE', 'SERVICES', 'MANUFACTURING', 'IMPORT_EXPORT'], {
    required_error: "Choisissez votre secteur d'activité",
  }),
  acceptTerms: z
    .boolean({ required_error: 'Indiquez si vous acceptez les conditions d\'utilisation' })
    .refine((v) => v === true, 'Vous devez accepter les conditions d\'utilisation'),
  acceptPrivacy: z
    .boolean({ required_error: 'Indiquez si vous acceptez la politique de confidentialité' })
    .refine((v) => v === true, 'Vous devez accepter la politique de confidentialité'),
  acceptMarketing: z.enum(['yes', 'no'], {
    required_error: 'Indiquez votre choix pour les communications marketing',
  }),
  password: passwordSchema,
  confirmPassword: z.string().min(1, 'Confirmation requise'),
}).refine(d => d.password === d.confirmPassword, {
  message: 'Les mots de passe ne correspondent pas',
  path: ['confirmPassword'],
}).refine(d => Boolean(d.company?.trim() || d.organizationCode?.trim()), {
  message: 'Indiquez le nom de votre entreprise ou un code organisation',
  path: ['company'],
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
  const [loginStep, setLoginStep] = useState<'credentials' | 'mfa' | 'organization'>('credentials');
  const [mfaChallenge, setMfaChallenge] = useState<MfaChallenge | null>(null);
  const [selectionToken, setSelectionToken] = useState<string | null>(null);
  const [orgOptions, setOrgOptions] = useState<LoginOrgOption[]>([]);
  const [pendingEmail, setPendingEmail] = useState('');
  const [registerStep, setRegisterStep] = useState<'form' | 'verify-email' | 'success'>('form');
  const [registerResult, setRegisterResult] = useState<Record<string, any> | null>(null);
  const [pendingRegisterCredentials, setPendingRegisterCredentials] = useState<{ email: string; password: string } | null>(null);

  const loginForm = useForm<LoginForm>({
    resolver: zodResolver(loginSchema),
    mode: 'onBlur',
  });

  const registerForm = useForm<RegisterForm>({
    resolver: zodResolver(registerSchema),
    mode: 'onBlur',
    defaultValues: {
      acceptTerms: undefined,
      acceptPrivacy: undefined,
    },
  });

  const watchedPassword = useWatch({ control: registerForm.control, name: 'password', defaultValue: '' });

  const resetLoginFlow = () => {
    setLoginStep('credentials');
    setMfaChallenge(null);
    setSelectionToken(null);
    setOrgOptions([]);
    setPendingEmail('');
    setServerError(null);
  };

  const finishLogin = (organizationId?: string | null) => {
    toast.success('Connexion réussie !');
    onClose();
    resetLoginFlow();
    router.push(organizationId ? '/dashboard' : '/onboarding');
  };

  const handleLogin = async (data: LoginForm) => {
    setServerError(null);
    setIsLoading(true);
    try {
      const mfa = await probeLoginMfa(data.email, data.password);
      if (mfa) {
        setMfaChallenge(mfa);
        setPendingEmail(data.email);
        setLoginStep('mfa');
        return;
      }

      const discovered = await discoverLoginContexts(data as any);
      if (discovered.options.length > 1) {
        setSelectionToken(discovered.selectionToken);
        setOrgOptions(discovered.options);
        setPendingEmail(data.email);
        setLoginStep('organization');
        return;
      }
      await completeLoginWithContext(discovered.selectionToken, discovered.options[0], data.email);
      const { organizationId } = useAuthStore.getState();
      finishLogin(organizationId);
    } catch (error: any) {
      if (error.message === 'ORG_SELECTION_REQUIRED') {
        setServerError('Choisissez une organisation pour continuer.');
      } else {
        setServerError(error.message || 'Email ou mot de passe invalide.');
      }
    } finally {
      setIsLoading(false);
    }
  };

  const handleMfaSuccess = async () => {
    const { organizationId } = useAuthStore.getState();
    finishLogin(organizationId);
  };

  const handleSelectOrganization = async (option: LoginOrgOption) => {
    if (!selectionToken) return;
    setServerError(null);
    setIsLoading(true);
    try {
      await completeLoginWithContext(selectionToken, option, pendingEmail);
      const { organizationId } = useAuthStore.getState();
      finishLogin(organizationId);
    } catch (error: any) {
      setServerError(error.message || 'Impossible de se connecter à cette organisation.');
    } finally {
      setIsLoading(false);
    }
  };

  const resetRegisterFlow = () => {
    setRegisterStep('form');
    setRegisterResult(null);
    setPendingRegisterCredentials(null);
    registerForm.reset({
      acceptTerms: undefined,
      acceptPrivacy: undefined,
    });
  };

  const handleClose = () => {
    resetLoginFlow();
    resetRegisterFlow();
    onClose();
  };

  const handleRegister = async (data: RegisterForm) => {
    setServerError(null);
    setIsLoading(true);
    try {
      const { confirmPassword, company, acceptMarketing, ...rest } = data;
      const session = await registerUser({
        ...rest,
        company: company ?? '',
        organizationCode: rest.organizationCode,
        acceptMarketing: acceptMarketing === 'yes',
        onboardingData: { tradeName: company ?? rest.organizationCode },
      });

      if (isEmailVerificationRequired(session)) {
        setPendingRegisterCredentials({ email: data.email, password: data.password });
        setRegisterResult(session);
        setRegisterStep('verify-email');
        toast.success('Compte créé — vérifiez votre email pour continuer.');
        return;
      }

      setRegisterResult(session);
      setRegisterStep('success');

      if (session?.accessToken || isAuthenticated) {
        toast.success('Compte créé !');
      } else {
        toast.success('Inscription réussie ! Connectez-vous pour continuer.');
      }
    } catch (error: any) {
      setServerError(error.message || "Erreur lors de la création du compte.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleEmailVerified = (organizationId?: string | null) => {
    toast.success('Email vérifié — bienvenue !');
    resetRegisterFlow();
    resetLoginFlow();
    onClose();
    router.push(organizationId ? '/dashboard' : '/onboarding');
  };

  const handleEmailVerifiedOrgSelection = (
    selectionToken: string,
    options: LoginOrgOption[],
    email: string,
  ) => {
    setSelectionToken(selectionToken);
    setOrgOptions(options);
    setPendingEmail(email);
    setRegisterStep('form');
    setPendingRegisterCredentials(null);
    setRegisterResult(null);
    setActiveTab('login');
    setLoginStep('organization');
  };

  const handleContinueAfterRegister = () => {
    const hasToken = Boolean(registerResult?.accessToken || registerResult?.sessionToken || isAuthenticated);
    const email = registerResult?.email as string | undefined;
    resetRegisterFlow();
    resetLoginFlow();
    onClose();
    if (hasToken) {
      router.push('/onboarding');
    } else {
      setActiveTab('login');
      if (email) loginForm.reset({ email, password: '' });
    }
  };

  const clearServerError = () => setServerError(null);

  return (
    <Dialog open={isOpen} onOpenChange={handleClose}>
      <DialogContent className="sm:max-w-md w-full mx-4 max-h-[90vh] overflow-y-auto bg-white rounded-xl shadow-xl border border-gray-200">
        <DialogHeader className="space-y-3 pb-2 border-b border-gray-100">
          <div className="flex items-center justify-between">
            <button
              type="button"
              onClick={handleClose}
              className="text-xs text-gray-500 hover:text-gray-800 flex items-center gap-1 transition-colors"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Accueil
            </button>
            {loginStep === 'organization' && (
              <button
                type="button"
                onClick={resetLoginFlow}
                className="text-xs text-blue-600 hover:underline font-medium"
              >
                Retour
              </button>
            )}
            {loginStep === 'mfa' && (
              <button
                type="button"
                onClick={resetLoginFlow}
                className="text-xs text-blue-600 hover:underline font-medium"
              >
                Retour
              </button>
            )}
          </div>
          <div className="flex items-center justify-center space-x-2">
            <div className="w-8 h-8 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-lg flex items-center justify-center">
              <Building2 className="h-5 w-5 text-white" />
            </div>
            <DialogTitle className="text-xl font-bold text-gray-900 tracking-tight">KSM</DialogTitle>
          </div>
          <p className="text-sm text-gray-500 text-center">
            {loginStep === 'organization'
              ? 'Choisissez l\'organisation à laquelle vous connecter'
              : 'Accédez à votre espace de gestion commerciale'}
          </p>
        </DialogHeader>

        {/* Erreur serveur globale */}
        {serverError && (
          <div className="flex items-start gap-2 bg-red-50 border border-red-200 rounded-lg px-3 py-2.5 text-sm text-red-700">
            <AlertCircle className="h-4 w-4 flex-shrink-0 mt-0.5" />
            <span>{serverError}</span>
          </div>
        )}

        <Tabs value={activeTab} onValueChange={(v) => { setActiveTab(v); clearServerError(); resetLoginFlow(); resetRegisterFlow(); }} className="w-full mt-1">
          <TabsList className="grid w-full grid-cols-2 bg-gray-100 rounded-lg mb-2">
            <TabsTrigger value="login">Connexion</TabsTrigger>
            <TabsTrigger value="register">Inscription</TabsTrigger>
          </TabsList>

          {/* ── Connexion ── */}
          <TabsContent value="login" className="mt-4">
            {loginStep === 'mfa' && mfaChallenge ? (
              <MfaLoginStep
                challenge={mfaChallenge}
                email={pendingEmail}
                onSuccess={handleMfaSuccess}
                onBack={resetLoginFlow}
              />
            ) : loginStep === 'organization' ? (
              <div className="space-y-3">
                <p className="text-sm text-gray-600">
                  Votre compte est rattaché à plusieurs organisations. Sélectionnez celle que vous souhaitez utiliser.
                </p>
                <div className="space-y-2 max-h-64 overflow-y-auto">
                  {orgOptions.map((option) => (
                    <button
                      key={`${option.contextId}-${option.organizationId ?? 'default'}`}
                      type="button"
                      disabled={isLoading}
                      onClick={() => handleSelectOrganization(option)}
                      className="w-full flex items-center justify-between rounded-lg border border-gray-200 px-4 py-3 text-left hover:border-blue-400 hover:bg-blue-50 transition-colors disabled:opacity-60"
                    >
                      <div>
                        <p className="font-medium text-gray-900">{option.label}</p>
                        {option.subtitle && (
                          <p className="text-xs text-gray-500 mt-0.5">{option.subtitle}</p>
                        )}
                      </div>
                      {isLoading
                        ? <Loader2 className="h-4 w-4 animate-spin text-blue-600" />
                        : <ChevronRight className="h-4 w-4 text-gray-400" />}
                    </button>
                  ))}
                </div>
              </div>
            ) : (
            <form onSubmit={loginForm.handleSubmit(handleLogin)} noValidate className="space-y-4">
              <div className="space-y-1">
                <Label htmlFor="email">Email <span className="text-red-500">*</span></Label>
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
                <Label htmlFor="login-password">Mot de passe <span className="text-red-500">*</span></Label>
                <PasswordInput
                  id="login-password"
                  placeholder="Votre mot de passe"
                  registration={loginForm.register('password')}
                  error={loginForm.formState.errors.password?.message}
                />
              </div>

              <div className="flex items-center justify-end">
                <Link href="/forgot-password" onClick={handleClose} className="text-sm text-blue-600 hover:underline font-medium">
                  Mot de passe oublié ?
                </Link>
              </div>

              <Button type="submit" className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold" disabled={isLoading}>
                {isLoading ? <><Loader2 className="h-4 w-4 mr-2 animate-spin" /> Connexion…</> : 'Se connecter'}
              </Button>
            </form>
            )}
          </TabsContent>

          {/* ── Inscription ── */}
          <TabsContent value="register" className="mt-4">
            {registerStep === 'verify-email' && pendingRegisterCredentials ? (
              <EmailVerificationStep
                email={pendingRegisterCredentials.email}
                password={pendingRegisterCredentials.password}
                onVerified={handleEmailVerified}
                onBack={resetRegisterFlow}
                onOrgSelectionRequired={handleEmailVerifiedOrgSelection}
              />
            ) : registerStep === 'success' && registerResult ? (
              <div className="space-y-4">
                <RegisterSuccessSummary data={registerResult} />
                <Button
                  type="button"
                  className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold"
                  onClick={handleContinueAfterRegister}
                >
                  Continuer
                </Button>
                <button
                  type="button"
                  onClick={resetRegisterFlow}
                  className="w-full text-xs text-gray-500 hover:text-gray-800"
                >
                  Retour au formulaire
                </button>
              </div>
            ) : (
            <form onSubmit={registerForm.handleSubmit(handleRegister)} noValidate className="space-y-4">
              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <Label htmlFor="firstName">Prénom <span className="text-red-500">*</span></Label>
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
                  <Label htmlFor="lastName">Nom <span className="text-red-500">*</span></Label>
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
                <Label htmlFor="reg-email">Email <span className="text-red-500">*</span></Label>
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
                <Label htmlFor="organizationCode">Code organisation (optionnel)</Label>
                <Input
                  id="organizationCode"
                  placeholder="Ex: COMOPS-DLA"
                  {...registerForm.register('organizationCode')}
                />
                <p className="text-xs text-gray-500">
                  Si votre organisation vous a fourni un code, saisissez-le pour rejoindre son espace.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <Label>Type de compte <span className="text-red-500">*</span></Label>
                  <Controller
                    control={registerForm.control}
                    name="accountType"
                    render={({ field }) => (
                      <Select onValueChange={field.onChange} value={field.value ?? ''}>
                        <SelectTrigger className={registerForm.formState.errors.accountType ? 'border-red-400' : ''}>
                          <SelectValue placeholder="Choisir…" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="BUSINESS">Entreprise / Professionnel</SelectItem>
                          <SelectItem value="PROSPECT">Prospect / Essai</SelectItem>
                        </SelectContent>
                      </Select>
                    )}
                  />
                  <FieldError message={registerForm.formState.errors.accountType?.message} />
                </div>
                <div className="space-y-1">
                  <Label>Secteur d&apos;activité <span className="text-red-500">*</span></Label>
                  <Controller
                    control={registerForm.control}
                    name="businessType"
                    render={({ field }) => (
                      <Select onValueChange={field.onChange} value={field.value ?? ''}>
                        <SelectTrigger className={registerForm.formState.errors.businessType ? 'border-red-400' : ''}>
                          <SelectValue placeholder="Choisir…" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="RETAIL">Commerce / Détail</SelectItem>
                          <SelectItem value="WHOLESALE">Gros / Distribution</SelectItem>
                          <SelectItem value="SERVICES">Services</SelectItem>
                          <SelectItem value="MANUFACTURING">Production / Industrie</SelectItem>
                          <SelectItem value="IMPORT_EXPORT">Import / Export</SelectItem>
                        </SelectContent>
                      </Select>
                    )}
                  />
                  <FieldError message={registerForm.formState.errors.businessType?.message} />
                </div>
              </div>

              <div className="space-y-1">
                <Label htmlFor="reg-password">Mot de passe <span className="text-red-500">*</span></Label>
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
                <Label htmlFor="confirmPassword">Confirmer le mot de passe <span className="text-red-500">*</span></Label>
                <PasswordInput
                  id="confirmPassword"
                  placeholder="Répétez le mot de passe"
                  registration={registerForm.register('confirmPassword')}
                  error={registerForm.formState.errors.confirmPassword?.message}
                />
              </div>

              <div className="space-y-3 rounded-lg border border-gray-200 bg-gray-50 p-3">
                <p className="text-xs font-medium text-gray-700">Consentements <span className="text-red-500">*</span></p>

                <Controller
                  control={registerForm.control}
                  name="acceptTerms"
                  render={({ field }) => (
                    <div className="space-y-1">
                      <div className="flex items-start gap-2">
                        <Checkbox
                          id="acceptTerms"
                          checked={field.value === true}
                          onCheckedChange={(v) => field.onChange(v === true)}
                        />
                        <Label htmlFor="acceptTerms" className="text-xs leading-relaxed font-normal cursor-pointer">
                          J&apos;accepte les{' '}
                          <Link href="/legal/conditions-utilisation" className="text-blue-600 hover:underline" onClick={handleClose}>
                            conditions d&apos;utilisation
                          </Link>
                        </Label>
                      </div>
                      <FieldError message={registerForm.formState.errors.acceptTerms?.message} />
                    </div>
                  )}
                />

                <Controller
                  control={registerForm.control}
                  name="acceptPrivacy"
                  render={({ field }) => (
                    <div className="space-y-1">
                      <div className="flex items-start gap-2">
                        <Checkbox
                          id="acceptPrivacy"
                          checked={field.value === true}
                          onCheckedChange={(v) => field.onChange(v === true)}
                        />
                        <Label htmlFor="acceptPrivacy" className="text-xs leading-relaxed font-normal cursor-pointer">
                          J&apos;accepte la{' '}
                          <Link href="/legal/politique-confidentialite" className="text-blue-600 hover:underline" onClick={handleClose}>
                            politique de confidentialité
                          </Link>
                        </Label>
                      </div>
                      <FieldError message={registerForm.formState.errors.acceptPrivacy?.message} />
                    </div>
                  )}
                />

                <div className="space-y-2">
                  <Label className="text-xs">Communications marketing <span className="text-red-500">*</span></Label>
                  <Controller
                    control={registerForm.control}
                    name="acceptMarketing"
                    render={({ field }) => (
                      <RadioGroup
                        value={field.value}
                        onValueChange={field.onChange}
                        className="flex gap-4"
                      >
                        <div className="flex items-center gap-2">
                          <RadioGroupItem value="yes" id="marketing-yes" />
                          <Label htmlFor="marketing-yes" className="text-xs font-normal cursor-pointer">Oui</Label>
                        </div>
                        <div className="flex items-center gap-2">
                          <RadioGroupItem value="no" id="marketing-no" />
                          <Label htmlFor="marketing-no" className="text-xs font-normal cursor-pointer">Non</Label>
                        </div>
                      </RadioGroup>
                    )}
                  />
                  <FieldError message={registerForm.formState.errors.acceptMarketing?.message} />
                </div>
              </div>

              <Button type="submit" className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold" disabled={isLoading}>
                {isLoading ? <><Loader2 className="h-4 w-4 mr-2 animate-spin" /> Création en cours…</> : 'Créer mon compte'}
              </Button>
            </form>
            )}
          </TabsContent>
        </Tabs>
      </DialogContent>
    </Dialog>
  );
}
