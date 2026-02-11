import { Box, Paper, Typography } from "@mui/material";
import ConfidenceBadge from "./ConfidenceBadge";

interface Props {
  text: string;
  confidence?: number;
  source?: string;
  isBot?: boolean;
}

export default function ChatMessage({
  text,
  confidence,
  source,
  isBot,
}: Props) {
  return (
    <Box display="flex" justifyContent={isBot ? "flex-start" : "flex-end"} my={1}>
      <Paper sx={{ p: 2, maxWidth: "70%" }}>
        <Typography>{text}</Typography>

        {isBot && confidence !== undefined && (
          <Box mt={1} display="flex" gap={1}>
            <ConfidenceBadge confidence={confidence} />
            <Typography variant="caption">Source: {source}</Typography>
          </Box>
        )}
      </Paper>
    </Box>
  );
}
