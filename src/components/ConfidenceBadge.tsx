import { Chip } from "@mui/material";

export default function ConfidenceBadge({ confidence }: { confidence: number }) {
  let color: "success" | "warning" | "error" = "error";

  if (confidence > 0.8) color = "success";
  else if (confidence > 0.5) color = "warning";

  return (
    <Chip
      label={`Confidence: ${(confidence * 100).toFixed(0)}%`}
      color={color}
      size="small"
    />
  );
}
