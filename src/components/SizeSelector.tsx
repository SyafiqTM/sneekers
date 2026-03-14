import { motion } from "framer-motion";

interface SizeSelectorProps {
  sizes: number[];
  selected: number | null;
  onSelect: (size: number) => void;
}

export default function SizeSelector({ sizes, selected, onSelect }: SizeSelectorProps) {
  return (
    <div className="grid grid-cols-4 gap-2">
      {sizes.map((size) => (
        <motion.button
          key={size}
          whileTap={{ scale: 0.95 }}
          onClick={() => onSelect(size)}
          className={`py-3 text-sm font-bold transition-all border-2 ${
            selected === size
              ? "border-primary bg-primary text-primary-foreground"
              : "border-border bg-background text-foreground hover:border-foreground"
          }`}
        >
          EU {size}
        </motion.button>
      ))}
    </div>
  );
}
