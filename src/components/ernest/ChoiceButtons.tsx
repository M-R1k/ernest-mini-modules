import { Option } from '@/types/ernest';
import { Check, X } from 'lucide-react';

interface ChoiceButtonsProps {
  options: Option[];
  selectedOption: string | null;
  showFeedback: boolean;
  onSelect: (optionId: string) => void;
  disabled?: boolean;
}

export const ChoiceButtons = ({
  options,
  selectedOption,
  showFeedback,
  onSelect,
  disabled = false,
}: ChoiceButtonsProps) => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 w-full animate-fade-in">
      {options.map((option) => {
        const isSelected = selectedOption === option.id;
        const answered = showFeedback;
        const isCorrect = option.correct && answered && isSelected;
        const isIncorrect = !option.correct && answered && isSelected;

        return (
          <button
            key={option.id}
            onClick={() => onSelect(option.id)}
            disabled={disabled || showFeedback}
            aria-label={option.label}
            className={`group relative w-full p-4 rounded-xl transition-all duration-300 transform ${
              !answered && 'active:translate-y-1 hover:-translate-y-0.5'
            } ${
              isCorrect 
                ? 'bg-gradient-to-br from-success/90 to-success/70 shadow-lg shadow-success/20 ring-2 ring-success/30' 
                : isIncorrect 
                  ? 'bg-gradient-to-br from-error/90 to-error/70 shadow-lg shadow-error/20 ring-2 ring-error/30'
                  : 'bg-gradient-to-br from-card to-muted/80 shadow-md hover:shadow-lg border border-border/50 hover:border-primary/30 hover:shadow-primary/10'
            } ${!answered ? 'hover:shadow-xl' : ''} ${
              disabled ? 'opacity-70 cursor-not-allowed' : 'cursor-pointer'
            } focus:outline-none focus:ring-2 focus:ring-primary/50 focus:ring-offset-2 focus:ring-offset-background`}
          >
            {/* Effet de brillance au survol */}
            {!answered && !disabled && (
              <div className="absolute inset-0 rounded-xl bg-gradient-to-br from-white/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
            )}
            
            {/* Contenu du bouton */}
            <div className="relative z-10 flex flex-col items-center justify-center text-center gap-2 w-full">
              <span className={`w-full leading-relaxed font-medium ${
                isCorrect || isIncorrect ? 'text-white' : 'text-foreground'
              }`}>
                {option.label}
              </span>
              {answered && isSelected && (
                <span className={`inline-flex items-center justify-center w-6 h-6 rounded-full ${
                  isCorrect 
                    ? 'bg-white/20 text-white' 
                    : 'bg-white/20 text-white'
                }`}>
                  {isCorrect ? (
                    <Check className="w-4 h-4" strokeWidth={3} />
                  ) : (
                    <X className="w-4 h-4" strokeWidth={3} />
                  )}
                </span>
              )}
            </div>
          </button>
        );
      })}
    </div>
  );
};
