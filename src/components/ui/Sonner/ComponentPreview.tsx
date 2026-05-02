import React from "react";
import { Toaster } from ".";
import { toast } from "sonner";

export const ComponentPreview = () => {
  return (
    <div className="p-8 flex flex-col gap-3">
      <Toaster />
      <div className="flex flex-wrap gap-2">
        <button
          onClick={() => toast("Event has been created")}
          className="inline-flex h-8 items-center justify-center rounded-lg border border-input bg-background px-3 text-sm font-medium hover:bg-muted">
          
          Default
        </button>
        <button
          onClick={() => toast.success("Event created successfully")}
          className="inline-flex h-8 items-center justify-center rounded-lg border border-input bg-background px-3 text-sm font-medium hover:bg-muted">
          
          Success
        </button>
        <button
          onClick={() => toast.error("Something went wrong")}
          className="inline-flex h-8 items-center justify-center rounded-lg border border-input bg-background px-3 text-sm font-medium hover:bg-muted">
          
          Error
        </button>
        <button
          onClick={() => toast.info("Meeting tomorrow at 9am")}
          className="inline-flex h-8 items-center justify-center rounded-lg border border-input bg-background px-3 text-sm font-medium hover:bg-muted">
          
          Info
        </button>
        <button
          onClick={() => toast.warning("Disk space running low")}
          className="inline-flex h-8 items-center justify-center rounded-lg border border-input bg-background px-3 text-sm font-medium hover:bg-muted">
          
          Warning
        </button>
      </div>
    </div>);

};