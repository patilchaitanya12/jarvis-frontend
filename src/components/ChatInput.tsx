import { TextField } from "@mui/material";

interface Props {
  value: string;
  onChange: (v: string) => void;
  onSend: () => void;
}

export default function ChatInput({ value, onChange, onSend }: Props) {
  return (
    <TextField
      fullWidth
      variant="outlined"
      label="Ask JARVIS..."
      value={value}
      onChange={(e) => onChange(e.target.value)}
      onKeyDown={(e) => e.key === "Enter" && onSend()}
    />
  );
}
