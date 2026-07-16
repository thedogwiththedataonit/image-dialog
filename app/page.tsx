import { ImageStyleDialogDemo } from '@/components/demo/image-style-dialog-demo';

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-6 px-6 py-16">
      <div className="max-w-xl text-center">
        <h1 className="text-3xl font-semibold tracking-tight">
          Image Style Dialog
        </h1>
        <p className="mt-3 text-muted-foreground">
          A portable, animated style picker. Click the button below to open the
          dialog and browse mock image styles.
        </p>
      </div>

      <ImageStyleDialogDemo />

      <section className="mt-8 max-w-2xl rounded-xl border border-border bg-card p-6 text-left text-sm">
        <h2 className="font-semibold">Quick usage</h2>
        <pre className="mt-3 overflow-x-auto rounded-lg bg-neutral-950 p-4 text-xs text-neutral-100">
{`import { ImageStyleDialog } from '@/components/image-style-dialog';
import { mockImageStyleItems } from '@/lib/mock-data';

<ImageStyleDialog
  items={mockImageStyleItems}
  onSubmit={(name) => console.log(name)}
  createStyleHref="/your-create-page"
>
  <button type="button">Select style</button>
</ImageStyleDialog>`}
        </pre>
      </section>
    </main>
  );
}
