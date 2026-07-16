'use client';

import { useState } from 'react';
import { ImageIcon } from 'lucide-react';
import { ImageStyleDialog } from '@/components/image-style-dialog';
import { mockImageStyleItems } from '@/lib/mock-data';

export function ImageStyleDialogDemo() {
  const [selectedStyle, setSelectedStyle] = useState('');

  const selectedItem = mockImageStyleItems.find(
    (item) => item.name === selectedStyle
  );

  return (
    <div className="flex flex-col items-center gap-8">
      <ImageStyleDialog
        items={mockImageStyleItems}
        onSubmit={setSelectedStyle}
        createStyleHref="/create-style"
      >
        <button
          type="button"
          className="inline-flex items-center gap-2 rounded-2xl bg-neutral-100 px-4 py-2 text-sm font-medium text-neutral-700 transition-colors hover:bg-neutral-200 dark:bg-neutral-800 dark:text-neutral-200 dark:hover:bg-neutral-700"
        >
          {selectedItem?.imageUrl ? (
            <span className="size-5 shrink-0 overflow-hidden rounded-[2px] bg-neutral-200">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={selectedItem.imageUrl}
                alt={selectedItem.name}
                className="size-5 object-cover"
              />
            </span>
          ) : (
            <ImageIcon className="size-4" />
          )}
          <span className="max-w-[180px] truncate">
            {selectedStyle || 'Select image style'}
          </span>
        </button>
      </ImageStyleDialog>

      {selectedStyle && (
        <p className="text-sm text-muted-foreground">
          Selected: <span className="font-medium text-foreground">{selectedStyle}</span>
        </p>
      )}
    </div>
  );
}
