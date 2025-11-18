import { Module, Progress } from '@/types/ernest';
import { Check, Users, ShieldAlert, Lock, Shield, AlertTriangle, MessageCircle, Smartphone } from 'lucide-react';
import { Card } from '../ui';

interface ModuleMenuProps {
  modules: Module[];
  progress: Record<string, Progress>;
  overallProgress: number;
  onSelectModule: (module: Module) => void;
}

export const ModuleMenu = ({
  modules,
  progress,
  overallProgress,
  onSelectModule,
}: ModuleMenuProps) => {
  const getMotivationalMessage = () => {
    if (overallProgress === 100) return "Champion ! Tous les modules sont complétés !";
    if (overallProgress >= 80) return "🌟 Presque au sommet ! Encore un petit effort !";
    if (overallProgress >= 60) return "🚀 Vous êtes sur la bonne voie !";
    if (overallProgress >= 40) return "💪 Continuez, vous progressez bien !";
    if (overallProgress >= 20) return "✨ Excellent départ ! Continuez comme ça !";
    return "🎯 Commencez votre parcours cyber !";
  };

  return (
    <div className="min-h-screen bg-white p-6 pb-[80px]">
      <div className="max-w-3xl mx-auto space-y-6">
        {/* Header */}
        <div className="text-center space-y-2 pt-6">
          <h1 className="text-base font-['Work_Sans'] font-bold text-foreground">
            Les minis modules cyber
          </h1>
          <p className="text-sm text-muted-foreground" style={{ fontSize: '14px' }}>
            Sécurité intelligente à portée de main
          </p>
        </div>

        {/* Progress Overview with Blue Styling */}
        <Card className="p-6 bg-gradient-to-br from-primary/10 to-primary/5 border-primary/20 shadow-sm">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-primary mb-1">Votre progression</p>
                <p className="text-3xl font-bold text-primary">{overallProgress}%</p>
              </div>
              <div className="text-4xl">
                {overallProgress === 100 ? "🏆" : overallProgress >= 50 ? "⭐" : "🎯"}
              </div>
            </div>
            
            {/* Progress Bar */}
            <div className="space-y-2">
              <div className="w-full bg-white/80 rounded-full h-3 overflow-hidden shadow-inner">
                <div
                  className="bg-gradient-to-r from-primary to-primary-glow h-full transition-all duration-500 ease-out rounded-full"
                  style={{ width: `${overallProgress}%` }}
                />
              </div>
              <p className="text-sm font-medium text-primary/80 text-center">
                {getMotivationalMessage()}
              </p>
            </div>
          </div>
        </Card>

        {/* Modules Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {modules.map((module) => {
            const moduleProgress = progress[module.id];
            const isCompleted = moduleProgress?.completed || false;
            
            // Map module IDs to Lucide icons
            const getModuleIcon = (id: string) => {
              switch (id) {
                case 'cyberharcelement':
                case 'harcelement':
                  return <Users className="w-6 h-6 text-blue-500" />;
                case 'phishing_cible':
                  return <ShieldAlert className="w-6 h-6 text-orange-500" />;
                case 'fuite_de_donnees':
                case 'fuite_donnees':
                  return <AlertTriangle className="w-6 h-6 text-red-500" />;
                case 'mots_de_passe':
                case 'mdp':
                  return <Lock className="w-6 h-6 text-purple-500" />;
                case 'faux_conseiller':
                case 'faux_banque':
                  return <Smartphone className="w-6 h-6 text-green-500" />;
                default:
                  return <MessageCircle className="w-6 h-6 text-gray-500" />;
              }
            };

            // Get difficulty level color
            const getDifficultyColor = (level: string) => {
              switch (level.toLowerCase()) {
                case 'débutant':
                  return 'bg-green-100 text-green-800';
                case 'intermédiaire':
                  return 'bg-orange-100 text-orange-800';
                case 'avancé':
                  return 'bg-red-100 text-red-800';
                default:
                  return 'bg-gray-100 text-gray-800';
              }
            };

            return (
              <button
                key={module.id}
                onClick={() => onSelectModule(module)}
                className="group relative p-4 rounded-xl border border-border bg-card text-left transition-all hover:shadow-md hover:border-primary/30 hover:bg-card/80"
                aria-label={`${module.title} - ${module.duration} - ${module.level}`}
              >
                <div className="flex flex-col h-full">
                  <div className="flex items-start gap-3 mb-3">
                    <div className="flex-shrink-0 flex items-center justify-center w-10 h-10 rounded-lg bg-primary/10 text-primary">
                      {getModuleIcon(module.id)}
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="font-semibold text-lg text-foreground leading-tight">
                        {module.title}
                      </h3>
                    </div>
                    {isCompleted && (
                      <div className="w-5 h-5 rounded-full bg-green-100 flex items-center justify-center flex-shrink-0">
                        <Check className="w-3 h-3 text-green-600" />
                      </div>
                    )}
                  </div>
                  
                  <p className="text-sm text-muted-foreground mb-4 flex-grow">
                    {module.description}
                  </p>
                  
                  <div className="flex items-center justify-between mt-auto">
                    <span className="inline-flex items-center text-xs text-muted-foreground">
                      <svg className="w-3.5 h-3.5 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                      </svg>
                      {module.duration}
                    </span>
                    
                    <span className={`text-xs font-medium px-2.5 py-0.5 rounded-full ${getDifficultyColor(module.level)}`}>
                      {module.level}
                    </span>
                  </div>
                </div>
                
                {/* Hover effect */}
                <div className="absolute inset-0 rounded-xl border-2 border-transparent group-hover:border-primary/30 transition-all pointer-events-none" aria-hidden="true"></div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};
