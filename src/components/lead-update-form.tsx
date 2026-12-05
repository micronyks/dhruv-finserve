"use client";

import { useState } from "react";
import Alert from "@mui/material/Alert";
import Button from "@mui/material/Button";
import MenuItem from "@mui/material/MenuItem";
import TextField from "@mui/material/TextField";
import SaveRounded from "@mui/icons-material/SaveRounded";
import CircularProgress from "@mui/material/CircularProgress";

const statuses = [["new", "New"], ["contacted", "Contacted"], ["consultation_scheduled", "Consultation Scheduled"], ["proposal_application", "Proposal / Application"], ["converted", "Converted"], ["not_interested", "Not Interested"], ["closed", "Closed"]];

export function LeadUpdateForm({ id, status }: { id: string; status: string }) {
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault(); setBusy(true); setMessage("");
    const data = Object.fromEntries(new FormData(event.currentTarget));
    const response = await fetch(`/api/admin/leads/${id}`, { method: "PATCH", headers: { "content-type": "application/json" }, body: JSON.stringify(data) });
    setBusy(false);
    if (response.ok) { setMessage("Saved"); window.location.reload(); }
    else setMessage("Could not save changes. Check your admin access and try again.");
  }

  return <form onSubmit={submit} className="workflow-form">
    <TextField id="status" name="status" aria-label="Enquiry status" select defaultValue={status} fullWidth>{statuses.map(([value, label]) => <MenuItem key={value} value={value}>{label}</MenuItem>)}</TextField>
    <TextField id="note" name="note" aria-label="Add internal note" multiline minRows={3} maxRows={7} slotProps={{ htmlInput: { maxLength: 2000 } }} placeholder="Add internal note" fullWidth/>
    <Button type="submit" variant="contained" color="primary" disabled={busy} startIcon={busy ? <CircularProgress size={16} color="inherit"/> : <SaveRounded/>}>{busy ? "Saving..." : "Save update"}</Button>
    {message && <Alert severity={message === "Saved" ? "success" : "error"} variant="outlined" role="status">{message}</Alert>}
  </form>;
}
