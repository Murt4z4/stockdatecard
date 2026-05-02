import React from "react";
import { Avatar, AvatarImage, AvatarFallback, AvatarGroup, AvatarGroupCount, AvatarBadge } from ".";

export const ComponentPreview = () => {
  return (
    <div className="flex flex-col gap-8 p-8">
      <div>
        <p className="text-sm font-medium text-muted-foreground mb-3">Sizes</p>
        <div className="flex items-center gap-3">
          <Avatar size="sm"><AvatarFallback>SM</AvatarFallback></Avatar>
          <Avatar><AvatarImage src="https://github.com/shadcn.png" alt="@shadcn" /></Avatar>
          <Avatar size="lg"><AvatarImage src="https://github.com/shadcn.png" alt="@shadcn" /></Avatar>
        </div>
      </div>

      <div>
        <p className="text-sm font-medium text-muted-foreground mb-3">With Badge</p>
        <Avatar>
          <AvatarImage src="https://github.com/shadcn.png" alt="@shadcn" />
          <AvatarBadge />
        </Avatar>
      </div>

      <div>
        <p className="text-sm font-medium text-muted-foreground mb-3">Group</p>
        <AvatarGroup>
          <Avatar><AvatarImage src="https://github.com/shadcn.png" alt="User 1" /></Avatar>
          <Avatar><AvatarFallback>AB</AvatarFallback></Avatar>
          <Avatar><AvatarFallback>CD</AvatarFallback></Avatar>
          <AvatarGroupCount>+3</AvatarGroupCount>
        </AvatarGroup>
      </div>
    </div>);

};