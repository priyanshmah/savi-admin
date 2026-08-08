import React, { useState } from "react";
import { Settings, Save, Shield, Key, Building, Percent } from "lucide-react";
import { Card, CardHeader } from "../components/ui/Card";
import { Button } from "../components/ui/Button";
import { Input, Select, Textarea } from "../components/ui/Input";
import { Toast } from "../components/ui/Toast";

export function SettingsPage() {
  const [toast, setToast] = useState(null);
  const [settings, setSettings] = useState({
    storeName: "SAVI Online Ethnic Wear",
    currency: "INR (₹)",
    gstNumber: "27AAAAA0000A1Z5",
    razorpayKey: "rzp_live_99210488219921",
    cloudinaryCloudName: "savi-online-assets",
    defaultGstPercent: 5,
    freeShippingThreshold: 2000,
  });

  const handleSave = (e) => {
    e.preventDefault();
    setToast({ type: "success", message: "Global store settings saved." });
  };

  return (
    <div className="space-y-6">
      {toast && <Toast toast={toast} onClose={() => setToast(null)} />}

      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold text-slate-100">Global Store Settings</h2>
          <p className="text-xs text-slate-400">Configure currency, Razorpay/Stripe API keys, GST rules & Cloudinary storage</p>
        </div>
      </div>

      <form onSubmit={handleSave} className="space-y-6">
        <Card space-y-4>
          <CardHeader title="Store Identity & Tax Compliance" subtitle="GSTIN and business credentials" />
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Input
              label="Store Registered Name"
              value={settings.storeName}
              onChange={(e) => setSettings({ ...settings, storeName: e.target.value })}
            />
            <Input
              label="GSTIN Tax Registration Number"
              value={settings.gstNumber}
              onChange={(e) => setSettings({ ...settings, gstNumber: e.target.value })}
            />
            <Input
              label="Default GST Rate (%)"
              type="number"
              value={settings.defaultGstPercent}
              onChange={(e) => setSettings({ ...settings, defaultGstPercent: Number(e.target.value) })}
            />
            <Input
              label="Free Shipping Cart Minimum (₹)"
              type="number"
              value={settings.freeShippingThreshold}
              onChange={(e) => setSettings({ ...settings, freeShippingThreshold: Number(e.target.value) })}
            />
          </div>
        </Card>

        <Card space-y-4>
          <CardHeader title="Third-Party Integrations & API Keys" subtitle="Razorpay, Stripe & Cloudinary configuration" />
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Input
              label="Razorpay API Key ID"
              value={settings.razorpayKey}
              onChange={(e) => setSettings({ ...settings, razorpayKey: e.target.value })}
            />
            <Input
              label="Cloudinary Cloud Name"
              value={settings.cloudinaryCloudName}
              onChange={(e) => setSettings({ ...settings, cloudinaryCloudName: e.target.value })}
            />
          </div>
        </Card>

        <div className="flex justify-end">
          <Button variant="primary" type="submit">
            <Save className="w-4 h-4" /> Save Store Configurations
          </Button>
        </div>
      </form>
    </div>
  );
}
