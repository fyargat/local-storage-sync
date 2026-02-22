import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Card, CardContent } from '@/components/ui/card';

interface SavedUrlsListProps {
  savedUrls: string[];
  onSelectUrl: (url: string) => void;
  onDeleteUrl: (index: number) => void;
}

export function SavedUrlsList({
  savedUrls,
  onSelectUrl,
  onDeleteUrl,
}: SavedUrlsListProps) {
  const [isOpen, setIsOpen] = useState(false);

  if (savedUrls.length === 0) {
    return null;
  }

  return (
    <div className="space-y-1.5">
      <div className="flex items-center justify-between">
        <span className="text-xs font-medium text-muted-foreground">
          Сохранённые URL:
        </span>
        <Button
          variant="link"
          size="sm"
          onClick={() => setIsOpen(!isOpen)}
          className="h-auto p-0 text-xs"
        >
          {isOpen ? 'Скрыть' : 'Показать'}
        </Button>
      </div>
      {isOpen && (
        <Card>
          <CardContent className="p-0">
            <ScrollArea className="h-[150px]">
              <div className="divide-y">
                {savedUrls.map((url, index) => (
                  <div
                    key={`${url}-${index}`}
                    className="flex items-center px-3 py-2.5 hover:bg-accent transition-colors gap-2"
                  >
                    <button
                      onClick={() => onSelectUrl(url)}
                      className="flex-1 text-sm text-left break-all hover:underline"
                    >
                      {url}
                    </button>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => onDeleteUrl(index)}
                      className="shrink-0 w-6 h-6"
                      title="Удалить"
                    >
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="14"
                        height="14"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="M18 6 6 18" />
                        <path d="m6 6 12 12" />
                      </svg>
                    </Button>
                  </div>
                ))}
              </div>
            </ScrollArea>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
