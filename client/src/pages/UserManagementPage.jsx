import React, { useState, useEffect } from "react";
import { ShieldCheck, Plus, UserCheck, Lock, Activity, Eye } from "lucide-react";
import { Card, CardHeader } from "../components/ui/Card";
import { Button } from "../components/ui/Button";
import { Badge } from "../components/ui/Badge";
import { Modal } from "../components/ui/Modal";
import { Input, Select } from "../components/ui/Input";
import { Toast } from "../components/ui/Toast";
import { apiRequest } from "../services/api";

export function UserManagementPage() {
  const [users, setUsers] = useState([]);
  const [logs, setLogs] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [toast, setToast] = useState(null);
  const [form, setForm] = useState({
    name: "",
    email: "",
    role: "Staff",
    department: "Merchandising",
    phone: "",
  });

  useEffect(() => {
    apiRequest("/users").then((res) => setUsers(res)).catch(() => {});
    apiRequest("/activity-logs").then((res) => setLogs(res)).catch(() => {});
  }, []);

  const handleCreateUser = (e) => {
    e.preventDefault();
    apiRequest("/users", "POST", form).then((newUser) => {
      setUsers([...users, newUser]);
      setIsModalOpen(false);
      setToast({ type: "success", message: `Team account created for ${newUser.name}` });
    });
  };

  return (
    <div className="space-y-6">
      {toast && <Toast toast={toast} onClose={() => setToast(null)} />}

      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold text-slate-100">Team RBAC Permissions & Audit Trail</h2>
          <p className="text-xs text-slate-400">Manage Admin, Manager, Staff & Support access levels and security logs</p>
        </div>
        <Button variant="primary" onClick={() => setIsModalOpen(true)}>
          <Plus className="w-4 h-4" /> Add Team Member
        </Button>
      </div>

      {/* Staff Accounts Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {users.map((u, idx) => (
          <Card key={u._id || idx} className="p-4 space-y-3">
            <div className="flex items-center gap-3">
              <img
                src={u.avatar || "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150"}
                alt={u.name}
                className="w-12 h-12 rounded-xl object-cover ring-2 ring-amber-500/30"
              />
              <div>
                <p className="font-bold text-xs text-slate-100">{u.name}</p>
                <p className="text-[10px] text-slate-400">{u.email}</p>
              </div>
            </div>
            <div className="flex items-center justify-between pt-2 border-t border-slate-800">
              <Badge variant="gold" className="text-[9px]">{u.role}</Badge>
              <span className="text-[10px] text-emerald-400 font-semibold">• Active</span>
            </div>
          </Card>
        ))}
      </div>

      {/* Activity Logs */}
      <Card>
        <CardHeader title="Security & Activity Audit Logs" subtitle="256-Bit Encrypted Audit Trail" />
        <div className="divide-y divide-slate-800">
          {logs.map((log, idx) => (
            <div key={log._id || idx} className="py-3 flex items-center justify-between text-xs">
              <div>
                <span className="font-bold text-amber-300">{log.userName}</span> ({log.userRole})
                <p className="text-slate-400">{log.details}</p>
              </div>
              <div className="text-right">
                <span className="font-mono text-[10px] text-slate-500">{log.ipAddress}</span>
                <p className="text-[9px] text-slate-400">{new Date(log.createdAt || Date.now()).toLocaleTimeString()}</p>
              </div>
            </div>
          ))}
        </div>
      </Card>

      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Add Staff Account">
        <form onSubmit={handleCreateUser} className="space-y-4">
          <Input
            label="Full Name"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            required
          />
          <Input
            label="Work Email"
            type="email"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            required
          />
          <Select
            label="Role Permission Level"
            value={form.role}
            onChange={(e) => setForm({ ...form, role: e.target.value })}
            options={["Admin", "Manager", "Staff", "Support"]}
          />
          <div className="flex justify-end gap-3 pt-4">
            <Button variant="secondary" onClick={() => setIsModalOpen(false)}>
              Cancel
            </Button>
            <Button variant="primary" type="submit">
              Grant Access
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
