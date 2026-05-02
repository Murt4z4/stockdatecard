import React from "react";
import { Tabs, TabsList, TabsTrigger, TabsContent } from ".";

export const ComponentPreview = () => {
  return (
    <div className="p-8 max-w-md">
      <Tabs defaultValue="account">
        <TabsList>
          <TabsTrigger value="account">Account</TabsTrigger>
          <TabsTrigger value="password">Password</TabsTrigger>
          <TabsTrigger value="settings">Settings</TabsTrigger>
        </TabsList>
        <TabsContent value="account">
          <div className="rounded-xl border p-4 mt-2">
            <h3 className="text-base font-medium">Account</h3>
            <p className="text-sm text-muted-foreground mt-1">Make changes to your account here.</p>
          </div>
        </TabsContent>
        <TabsContent value="password">
          <div className="rounded-xl border p-4 mt-2">
            <h3 className="text-base font-medium">Password</h3>
            <p className="text-sm text-muted-foreground mt-1">Change your password here.</p>
          </div>
        </TabsContent>
        <TabsContent value="settings">
          <div className="rounded-xl border p-4 mt-2">
            <h3 className="text-base font-medium">Settings</h3>
            <p className="text-sm text-muted-foreground mt-1">Manage your settings here.</p>
          </div>
        </TabsContent>
      </Tabs>
    </div>);

};