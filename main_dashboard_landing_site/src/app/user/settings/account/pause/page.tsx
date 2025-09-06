'use client';

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardTitle, CardHeader } from "@/components/ui/card";
import { motion } from 'framer-motion';
import {PauseCircle} from 'lucide-react';
import { DialogWrapper } from "@/components/ui/dialog-wrapper";
import {PageHeading} from "@/components/settings/page-heading"; // Import DialogWrapper
const PauseAccount = () => {
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [mobile, setMobile] = useState("");
  const [password, setPassword] = useState("");

  const handlePauseAccount = () => {
    // Logic to pause account
  };

  return (
    <motion.div className="mx-auto p-[25px]">

      <div className="mb-[10px]">
        <PageHeading
            required={true}
            req={false}
            path="/user/settings"
            title="Pause Account"
            icon={PauseCircle}
            description=""
            iconColor="text-red-500"
            mainTitleStyle="text-red-500 text-[30px] font-medium"
            backIconStyle="text-red-500"
        ></PageHeading>
      </div>
      <Card className="rounded-[16px] bg-white shadow-lg">
        <CardHeader>
          <CardTitle>Pause Your Account</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <p className="text-gray-700">Are you sure you want to pause your account? This will temporarily disable access to your account.</p>
          <Button onClick={() => setIsDialogOpen(true)} className="flex items-center bg-blue-600 text-white transition duration-200 hover:bg-blue-700">
            <PauseCircle className="mr-2" /> Pause Account
          </Button>
        </CardContent>
      </Card>

      <DialogWrapper open={isDialogOpen} onOpenChange={setIsDialogOpen} title="Verify Your Account">
        <p className="mb-4 text-gray-700">Please enter your mobile number and password to confirm.</p>
        <Input autoComplete="nope" value={mobile} onChange={(e) => setMobile(e.target.value)} placeholder="Mobile Number" className="mb-2 w-full rounded border p-2" />
        <Input autoComplete="nope" type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Password" className="mb-4 w-full rounded border p-2" />
        <div className="flex justify-end">
          <Button onClick={() => setIsDialogOpen(false)} className="mr-10 bg-gray-400 text-white transition duration-200 hover:bg-gray-500">Cancel</Button>
          <Button onClick={handlePauseAccount} className="bg-blue-600 text-white transition duration-200 hover:bg-blue-700">Confirm</Button>
        </div>
      </DialogWrapper>
    </motion.div>
  );
};

export default PauseAccount;
