"use client";

import { useState } from "react";
import Alert from "@mui/material/Alert";
import Button from "@mui/material/Button";
import TextField from "@mui/material/TextField";
import ScheduleSendRounded from "@mui/icons-material/ScheduleSendRounded";
import CircularProgress from "@mui/material/CircularProgress";

export function FollowUpForm({ id }: { id: string }) {
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault(); setBusy(true); setMessage("");
    const data = Object.fromEntries(new FormData(event.currentTarget));
    const dueAt = new Date(String(data.dueAt));
    const response = await fetch(`/api/admin/leads/${id}`, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ dueAt: dueAt.toISOString(), note: data.note }) });
    setBusy(false);
    if (response.ok) { setMessage("Follow-up scheduled."); window.location.reload(); }
    else setMessage("Could not schedule follow-up. Choose a future time and retry.");
  }

  return <form onSubmit={submit} className="workflow-form follow-up-form">
    <TextField id="dueAt" name="dueAt" label="Date and time" type="datetime-local" required fullWidth slotProps={{ inputLabel: { shrink: true } }}/>
    <TextField id="followNote" name="note" aria-label="Note (optional)" slotProps={{ htmlInput: { maxLength: 500 } }} placeholder="Note (optional)" fullWidth/>
    <Button type="submit" variant="contained" color="primary" disabled={busy} startIcon={busy ? <CircularProgress size={16} color="inherit"/> : <ScheduleSendRounded/>}>{busy ? "Saving..." : "Schedule follow-up"}</Button>
    {message && <Alert severity={message === "Follow-up scheduled." ? "success" : "error"} variant="outlined" role="status">{message}</Alert>}
  </form>;
}
