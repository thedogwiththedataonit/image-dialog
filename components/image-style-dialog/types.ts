export interface ImageStyleItem {
  /** Unique identifier for the style */
  id?: string;
  /** Display name shown in the list */
  name: string;
  /** Short description shown below the name */
  description: string;
  /** Primary thumbnail used when `images` is not provided */
  imageUrl: string;
  /** Up to 4 preview images shown in the right panel grid */
  images?: string[];
}

export interface ImageStyleDialogProps {
  /** Trigger element that opens the dialog */
  children: React.ReactNode;
  /** List of image styles to browse and select */
  items: ImageStyleItem[];
  /** Called with the selected style name when a user picks an item */
  onSubmit: (name: string) => void;
  /** Optional href for the "Create new style" link in the empty search state */
  createStyleHref?: string;
}
