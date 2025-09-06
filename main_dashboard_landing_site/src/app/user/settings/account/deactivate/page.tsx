'use client';

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { DialogWrapper } from "@/components/ui/dialog-wrapper";
import { motion } from 'framer-motion';
import {PageHeading} from "@/components/settings/page-heading";
import { ShieldOff } from 'lucide-react';
import settings from "@/scss/settings.module.scss";
import cards from "@/scss/cards.module.scss";
const DeactivateAccount = () => {
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [mobile, setMobile] = useState("");
  const [password, setPassword] = useState("");

  const handleDeactivateAccount = () => {
    // Logic for deactivating the account after verification
    setIsDialogOpen(false);
  };

  return (
    <motion.div className={settings.accountSettings}>
      <div className={settings.pageHeading}>
        <PageHeading
            required={true}
            req={false}
            path="/user/settings"
            title="Deactivate Account"
            icon={ShieldOff}
            description=""
            iconColor={settings.iconColorRed}
            mainTitleStyle={`text-red-500 ${settings.mainTitleStyle}`}
            backIconStyle={settings.iconColorRed}
        ></PageHeading>
      </div>
      <div className={`${cards.cardContainer} md:grid-cols-2 xl:grid-cols-2 gap-[30px]`}>
        <Card className={cards.cardBlock}>
          <CardHeader>
            <CardTitle className={cards.cardHeader}>Deactivate Your Account</CardTitle>
          </CardHeader>
          <CardContent className={cards.cardContent}>
            <div className={`px-[24px] space-y-[15px]`}>
              <p className="text-gray-700">Are you sure you want to deactivate your account? This action cannot be
                undone.</p>
              <Button onClick={() => setIsDialogOpen(true)}
                      className="flex items-center bg-red-600 text-white transition duration-200 hover:bg-red-700">
                Deactivate Account
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>

      <DialogWrapper open={isDialogOpen} onOpenChange={setIsDialogOpen} title="Verify Your Account">
        <p className="mb-4 text-gray-700">Please enter your mobile number and password to confirm.</p>
        <Input autoComplete="nope" value={mobile} onChange={(e) => setMobile(e.target.value)} placeholder="Mobile Number" className="mb-2 w-full rounded border p-2" />
        <Input autoComplete="nope" type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Password" className="mb-4 w-full rounded border p-2" />
        <div className="flex justify-end">
          <Button onClick={() => setIsDialogOpen(false)} className="mr-10 bg-gray-400 text-white transition duration-200 hover:bg-gray-500">Cancel</Button>
          <Button onClick={handleDeactivateAccount} className="bg-yellow-600 text-white transition duration-200 hover:bg-yellow-700">Confirm</Button>
        </div>
      </DialogWrapper>

    </motion.div>
  );
};

export default DeactivateAccount;