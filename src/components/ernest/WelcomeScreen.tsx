import { Button } from '../ui';
import { ArrowRight } from 'lucide-react';

interface WelcomeScreenProps {
  onStart: () => void;
}

export const WelcomeScreen = ({ onStart }: WelcomeScreenProps) => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0EA5E9] via-[#06B6D4] to-[#0EA5E9] text-white flex items-center justify-center p-6 relative overflow-hidden">
      {/* Geometric pattern background - similar to reference image */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-0 left-0 w-64 h-64 bg-white/10 rounded-[40%] blur-3xl"></div>
        <div className="absolute top-20 right-10 w-96 h-96 bg-white/10 rounded-[40%] blur-3xl"></div>
        <div className="absolute bottom-0 right-0 w-80 h-80 bg-white/10 rounded-[40%] blur-3xl"></div>
        <div className="absolute bottom-20 left-20 w-72 h-72 bg-white/10 rounded-[40%] blur-3xl"></div>
      </div>

      <div className="max-w-2xl w-full text-center space-y-8 relative z-10 animate-fade-in">
        {/* Ernest Logo */}
        <div className="inline-flex items-center gap-2 bg-foreground text-background px-5 py-2.5 rounded-lg font-bold text-xl border-2 border-white shadow-lg">
          Ernest
        </div>
        
        {/* Title */}
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
          Sécurité Intelligente à Portée de Main !
        </h1>
        
        {/* Description */}
        <p className="text-base md:text-lg text-white/95 max-w-xl mx-auto leading-relaxed">
          De La Protection De Base À La Défense Avancée, Ernest Vous Aide À Rester En Sécurité.
        </p>

        {/* CTA Button */}
        <div className="pt-4">
          <Button
            onClick={onStart}
            size="lg"
            className="bg-white text-foreground hover:bg-white/95 font-semibold text-base md:text-lg px-8 py-6 h-auto rounded-2xl shadow-lg hover:shadow-xl transition-all hover:scale-[1.02] group"
          >
            <span>Commencer</span>
            <ArrowRight className="ml-2 h-5 w-5 inline-block transition-transform group-hover:translate-x-1" />
          </Button>
        </div>

        {/* Info */}
        <div className="pt-6 text-sm text-white/85">
          <p>5 modules interactifs · 4-6 min chacun</p>
        </div>
      </div>
    </div>
  );
};
