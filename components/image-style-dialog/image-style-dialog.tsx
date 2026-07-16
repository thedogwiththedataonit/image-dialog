'use client';

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '@/lib/utils';
import { Input } from '@/components/ui/input';
import { PlusCircleIcon, Search } from 'lucide-react';
import type { ImageStyleDialogProps } from './types';

export function ImageStyleDialog({
  children,
  items,
  onSubmit,
  createStyleHref,
}: ImageStyleDialogProps) {
  const [open, setOpen] = useState(false);
  const [hoveredIndex, setHoveredIndex] = useState(0);
  const [searchQuery, setSearchQuery] = useState('');

  const filteredItems = items.filter((item) =>
    item.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const adjustedHoveredIndex =
    filteredItems.length > 0
      ? Math.min(hoveredIndex, filteredItems.length - 1)
      : 0;

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>{children}</DialogTrigger>
      <DialogContent className="w-[1000px] max-w-[calc(100vw-2rem)] p-0 overflow-hidden border-none h-[670px] rounded-2xl">
        <DialogHeader className="sr-only">
          <DialogTitle>Select a style</DialogTitle>
        </DialogHeader>
        <AnimatePresence mode="wait">
          <motion.div
            key="main-dialog"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="flex h-auto gap-0 p-0"
          >
            <div className="w-1/3 pr-0 relative h-[660px]">
              <div className="sticky top-0 bg-background z-10 px-1 py-2 pb-0 border-none">
                <div className="relative w-full">
                  <Search className="z-10 absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-foreground/80" />
                  <Input
                    type="text"
                    placeholder="Search styles..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-10 w-full bg-background/50 backdrop-blur-xs border-none shadow-none h-12 text-md"
                  />
                </div>
              </div>

              <div className="overflow-y-auto h-[600px] p-2 pr-0 pt-2">
                {filteredItems.length === 0 ? (
                  <div className="text-center py-8 flex flex-col gap-2 items-center text-muted-foreground">
                    <p>No styles found matching &quot;{searchQuery}&quot;</p>
                    {createStyleHref && (
                      <Link
                        href={createStyleHref}
                        className="bg-transparent transition-all duration-300 py-2 px-3 flex items-center justify-center h-auto gap-1 border-none text-neutral-500 hover:bg-neutral-100 dark:hover:bg-neutral-700 font-medium text-sm rounded-lg whitespace-nowrap"
                      >
                        <PlusCircleIcon className="size-4 shrink-0" />
                        Create new style
                      </Link>
                    )}
                  </div>
                ) : (
                  filteredItems.map((item, index) => (
                    <motion.div
                      onClick={() => {
                        onSubmit(item.name);
                        setOpen(false);
                      }}
                      onMouseEnter={() => setHoveredIndex(index)}
                      key={item.name}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{
                        duration: 0.3,
                        delay: index * 0.08,
                      }}
                      className={cn(
                        'mb-0 p-4 rounded-lg transition-all cursor-pointer hover:bg-foreground/5',
                        adjustedHoveredIndex === index && 'bg-foreground/5'
                      )}
                    >
                      <div className="flex items-center justify-between mb-1">
                        <div className="flex items-center gap-2">
                          <h3 className="text-md font-semibold tracking">
                            {item.name}
                          </h3>
                        </div>
                      </div>
                      <p className="text-xs text-muted-foreground tracking-tight line-clamp-1">
                        {item.description}
                      </p>
                    </motion.div>
                  ))
                )}
              </div>
            </div>

            <div className="w-2/3 flex items-center justify-center bg-neutral-800 rounded-r-lg overflow-hidden relative p-2">
              <div className="grid grid-cols-2 gap-2 w-full">
                <AnimatePresence mode="wait">
                  {(() => {
                    const hoveredItem =
                      filteredItems[adjustedHoveredIndex] || filteredItems[0];

                    let displayImages: string[] = [];

                    if (hoveredItem?.images && hoveredItem.images.length > 0) {
                      displayImages = hoveredItem.images.slice(0, 4);
                    } else if (hoveredItem?.imageUrl) {
                      displayImages = [hoveredItem.imageUrl];
                    }

                    while (
                      displayImages.length < 4 &&
                      displayImages.length > 0
                    ) {
                      displayImages.push(
                        displayImages[displayImages.length - 1]
                      );
                    }

                    return displayImages.map((imageUrl, index) => (
                      <motion.div
                        key={`${hoveredItem?.name}-${index}`}
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.9 }}
                        transition={{ duration: 0.15, delay: index * 0.05 }}
                        className="relative rounded-lg overflow-hidden bg-black/10 aspect-square w-full min-h-[260px]"
                      >
                        {imageUrl && (
                          <Image
                            src={imageUrl}
                            alt={`${hoveredItem?.name} preview ${index + 1}`}
                            fill
                            className="object-cover"
                          />
                        )}
                      </motion.div>
                    ));
                  })()}
                </AnimatePresence>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </DialogContent>
    </Dialog>
  );
}
