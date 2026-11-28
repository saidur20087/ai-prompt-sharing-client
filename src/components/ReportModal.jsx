"use client";

import { useState } from "react";
import { Modal, Spinner } from "@/components/ui/kit";
import { REPORT_REASONS } from "@/lib/constants";
import { api } from "@/lib/api";
import { notify } from "@/lib/notify";

export default function ReportModal({ open, onClose, promptId }) {
  const [reason, setReason] = useState(REPORT_REASONS[0]);
  const [description, setDescription] = useState("");
  const [busy, setBusy] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    setBusy(true);
    try {
      await api("/reports", { method: "POST", auth: true, body: { promptId, reason, description } });
      notify.success("Report submitted. Thank you!");
      setDescription("");
      onClose();
    } catch (err) {
      notify.error(err.message);
    } finally {
      setBusy(false);
    }
  };

  return (
    <Modal open={open} onClose={onClose} title="Report this prompt">
      <form onSubmit={submit} className="space-y-4">
        <div>
          <label className="label" htmlFor="reason">Reason</label>
          <select id="reason" className="input" value={reason} onChange={(e) => setReason(e.target.value)}>
            {REPORT_REASONS.map((r) => <option key={r}>{r}</option>)}
          </select>
        </div>
        <div>
          <label className="label" htmlFor="desc">Description (optional)</label>
          <textarea id="desc" className="input min-h-24" maxLength={500} value={description} onChange={(e) => setDescription(e.target.value)} placeholder="Tell us what is wrong..." />
        </div>
        <div className="flex justify-end gap-2">
          <button type="button" className="btn-ghost" onClick={onClose}>Cancel</button>
          <button type="submit" className="btn-primary" disabled={busy}>{busy && <Spinner size={14} className="text-white" />} Submit report</button>
        </div>
      </form>
    </Modal>
  );
}
