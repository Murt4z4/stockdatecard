import React from "react";
import { Badge } from ".";
import { Check, AlertCircle } from "lucide-react";

export const ComponentPreview = () => {
  return (
    <div className="flex flex-col gap-6 p-8">
      <div>
        <p className="text-sm font-medium text-muted-foreground mb-3">Variants</p>
        <div className="flex flex-wrap items-center gap-2">
          <Badge>Default</Badge>
          <Badge variant="secondary">Secondary</Badge>
          <Badge variant="outline">Outline</Badge>
          <Badge variant="destructive">Destructive</Badge>
        </div>
      </div>

      <div>
        <p className="text-sm font-medium text-muted-foreground mb-3">With Icons</p>
        <div className="flex flex-wrap items-center gap-2">
          <Badge><Check /> Approved</Badge>
          <Badge variant="destructive"><AlertCircle /> Error</Badge>
          <Badge variant="secondary">v2.0.0</Badge>
          <Badge variant="outline">Beta</Badge>
        </div>
      </div>
    </div>);

};