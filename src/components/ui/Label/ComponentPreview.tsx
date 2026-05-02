import React from "react";
import { Label } from ".";

export const ComponentPreview = () => {
  return (
    <div className="flex flex-col gap-6 p-8">
      <div className="flex flex-col gap-2">
        <Label htmlFor="email">Email Address</Label>
        <input
          id="email"
          type="email"
          placeholder="you@example.com"
          className="h-8 w-64 rounded-lg border border-input bg-transparent px-2.5 text-sm outline-none" />
        
      </div>
      <div className="flex flex-col gap-2">
        <Label htmlFor="name">Full Name</Label>
        <input
          id="name"
          type="text"
          placeholder="John Doe"
          className="h-8 w-64 rounded-lg border border-input bg-transparent px-2.5 text-sm outline-none" />
        
      </div>
    </div>);

};