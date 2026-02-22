import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Checkbox } from '@/components/ui/checkbox';
import { Button } from '@/components/ui/button';

interface TargetUrlInputProps {
  value: string;
  onChange: (value: string) => void;
  openInNewTab: boolean;
  onOpenInNewTabChange: (checked: boolean) => void;
  onSaveUrl: () => void;
  error?: string | null;
}

export function TargetUrlInput({
  value,
  onChange,
  openInNewTab,
  onOpenInNewTabChange,
  onSaveUrl,
  error,
}: TargetUrlInputProps) {
  return (
    <div className="space-y-1.5">
      <label className="text-xs font-medium text-muted-foreground">
        Целевой URL:
      </label>
      <div className="flex gap-2">
        <Input
          type="url"
          placeholder="https://example.com или http://localhost:3000"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="flex-1"
        />
        <Button
          variant="outline"
          size="icon"
          onClick={onSaveUrl}
          title="Сохранить URL"
          className="shrink-0 w-9 h-9"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z" />
            <polyline points="17 21 17 13 7 13 7 21" />
            <polyline points="7 3 7 8 15 8" />
          </svg>
        </Button>
      </div>
      <div className="flex items-center space-x-2">
        <Checkbox
          id="openInNewTab"
          checked={openInNewTab}
          onCheckedChange={(checked) => onOpenInNewTabChange(checked as boolean)}
        />
        <Label htmlFor="openInNewTab" className="text-xs cursor-pointer">
          Открыть в новой вкладке
        </Label>
      </div>
      {error && (
        <p className="text-xs text-destructive">{error}</p>
      )}
    </div>
  );
}
