import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Ruler } from "lucide-react";

const sizes = [
  { size: "S", chest: "36", length: "40", shoulder: "16.5" },
  { size: "M", chest: "38", length: "41", shoulder: "17" },
  { size: "L", chest: "40", length: "42", shoulder: "17.5" },
  { size: "XL", chest: "42", length: "43", shoulder: "18" },
  { size: "XXL", chest: "44", length: "44", shoulder: "18.5" },
];

const SizeGuide = () => (
  <div className="min-h-screen bg-background">
    <section className="bg-primary py-16 text-center text-primary-foreground">
      <h1 className="font-display text-4xl font-bold md:text-5xl">
        Size Guide
      </h1>
      <p className="mt-3 text-sm opacity-80 tracking-wide">
        Find your perfect fit
      </p>
    </section>

    <section className="max-w-3xl mx-auto max-w-3xl py-12">
      {/* Chart */}
      <div className="overflow-hidden rounded-lg border border-border">
        <Table>
          <TableHeader>
            <TableRow className="bg-primary/5">
              <TableHead className="font-display font-semibold">Size</TableHead>
              <TableHead className="font-display font-semibold">
                Chest (in)
              </TableHead>
              <TableHead className="font-display font-semibold">
                Length (in)
              </TableHead>
              <TableHead className="font-display font-semibold">
                Shoulder (in)
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {sizes.map((s) => (
              <TableRow key={s.size}>
                <TableCell className="font-semibold">{s.size}</TableCell>
                <TableCell>{s.chest}</TableCell>
                <TableCell>{s.length}</TableCell>
                <TableCell>{s.shoulder}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      {/* Tips */}
      <div className="mt-12 rounded-lg border border-border bg-card p-8">
        <div className="flex items-center gap-3 mb-6">
          <Ruler className="h-6 w-6 text-primary" />
          <h2 className="font-display text-2xl font-bold">How to Measure</h2>
        </div>
        <ul className="space-y-4 text-muted-foreground">
          <li className="flex gap-3">
            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-primary text-xs font-bold text-primary-foreground">
              1
            </span>
            <span>
              <strong className="text-foreground">Chest:</strong> Measure around
              the fullest part of your chest, keeping the tape level.
            </span>
          </li>
          <li className="flex gap-3">
            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-primary text-xs font-bold text-primary-foreground">
              2
            </span>
            <span>
              <strong className="text-foreground">Length:</strong> Measure from
              the top of your shoulder to your desired Panjabi length (usually
              below the knee).
            </span>
          </li>
          <li className="flex gap-3">
            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-primary text-xs font-bold text-primary-foreground">
              3
            </span>
            <span>
              <strong className="text-foreground">Shoulder:</strong> Measure
              from one shoulder edge to the other across the back.
            </span>
          </li>
        </ul>
        <p className="mt-6 text-sm text-muted-foreground">
          <strong className="text-foreground">Tip:</strong> If you're between
          sizes, we recommend going one size up for a more comfortable,
          traditional fit.
        </p>
      </div>
    </section>
  </div>
);

export default SizeGuide;
