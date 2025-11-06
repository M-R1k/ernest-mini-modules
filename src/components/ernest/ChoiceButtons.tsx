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
            className={`w-full p-4 rounded-xl border border-border bg-card hover:bg-muted/50 transition-all duration-200 ${
              answered ? 'opacity-100' : 'hover:border-primary/50 hover:shadow-sm'
            } ${isCorrect ? 'ring-2 ring-success' : ''} ${
              isIncorrect ? 'ring-2 ring-error' : ''
            } focus:outline-none focus:ring-2 focus:ring-primary/50`}
          >
            <div className="flex flex-col items-center justify-center text-center gap-1 w-full">
              <span className="w-full text-foreground leading-relaxed">{option.label}</span>
              {answered && isSelected && (
                <span className={`inline-flex items-center justify-center w-5 h-5 rounded-full ${isCorrect ? 'bg-success/20 text-success' : 'bg-error/20 text-error'}`}>
                  {isCorrect ? <Check className="w-4 h-4" /> : <X className="w-4 h-4" />}
                </span>
              )}
            </div>
          </button>
        );
      })}
    </div>
  );
};
