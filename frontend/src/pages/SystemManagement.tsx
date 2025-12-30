import React from 'react';
import { User, Lock, ChevronDown, Server, Globe, Users } from 'lucide-react';

const SystemManagement = () => {
    return (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 h-full overflow-hidden">

            {/* 左側欄位 (佔 4 等份) */}
            <div className="lg:col-span-4 flex flex-col gap-6 overflow-y-auto pr-2">

                {/* 1. User Profile Card */}
                <div className="bg-slate-800 rounded-2xl p-6 border border-slate-700 shadow-xl flex items-center gap-6">
                    <div className="w-24 h-24 rounded-full bg-slate-300 flex-shrink-0"></div>
                    <div className="flex flex-col gap-2 w-full">
                        <InfoRow label="Username" value="Abc" />
                        <InfoRow label="WorkID" value="123" />
                        <InfoRow label="Email" value="Abc123@gmail.com" small />
                        <InfoRow label="Role" value="Engineer" />
                    </div>
                </div>

                {/* 2. Edge System Status Card */}
                <div className="bg-slate-800 rounded-2xl p-6 border border-slate-700 shadow-xl">
                    <div className="flex justify-between items-center mb-6">
                        <h3 className="text-lg font-medium text-slate-200">Edge System Status : Normal</h3>
                        <div className="w-4 h-4 rounded-full bg-green-500 shadow-[0_0_8px_#22c55e]"></div>
                    </div>

                    <div className="space-y-6">
                        <div>
                            <div className="flex justify-between text-sm mb-2 text-slate-400">
                                <span>GPU Name</span>
                            </div>
                            <div className="flex justify-between text-sm mb-1 text-slate-300">
                                <span>Temperature</span>
                                <span>60°C</span>
                            </div>
                            <div className="flex justify-between text-sm mb-2 text-slate-300">
                                <span>Usage rate</span>
                                <span>38%</span>
                            </div>
                            {/* GPU Progress Bar */}
                            <div className="h-6 w-full bg-slate-700 rounded-full overflow-hidden relative">
                                <div className="absolute top-0 left-0 h-full bg-green-500 w-[38%] rounded-full"></div>
                            </div>
                        </div>

                        <div>
                            <div className="flex justify-between text-sm mb-2 text-slate-300">
                                <span>Vram Usage rate</span>
                                <span>66%</span>
                            </div>
                            {/* VRAM Progress Bar */}
                            <div className="h-6 w-full bg-slate-700 rounded-full overflow-hidden relative">
                                <div className="absolute top-0 left-0 h-full bg-yellow-400 w-[66%] rounded-full"></div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* 3. Settings Controls */}
                <div className="bg-slate-800 rounded-2xl p-6 border border-slate-700 shadow-xl space-y-4">
                    <ControlRow icon={<Globe className="w-4 h-4" />} label="Language" value="English" />
                    <ControlRow icon={<Users className="w-4 h-4" />} label="Switch user" value="Abc" />
                    <ControlRow icon={<Lock className="w-4 h-4" />} label="Manage Roles" value="Engineer" locked />
                </div>
            </div>

            {/* 右側欄位 (佔 8 等份) - 系統說明書 */}
            <div className="lg:col-span-8 bg-slate-800 rounded-2xl p-8 border border-slate-700 shadow-xl overflow-y-auto text-slate-300 text-sm leading-relaxed">
                <h2 className="text-xl font-bold text-white mb-6 border-b border-slate-700 pb-4">System Manual & Guidelines</h2>

                <div className="space-y-6">
                    <Section title="1. System Purpose">
                        This system is designed to monitor the operation of local AI inspection devices, including hardware status, model versions, user information, inspection parameter settings, and Edge service health.
                    </Section>

                    <Section title="2. Data Synchronization Frequency">
                        <ul className="list-disc pl-5 space-y-1 mt-2 text-slate-400">
                            <li>Edge device status: Refreshes every 3 seconds.</li>
                            <li>Anomalies (Offline / Overheating): Alerts are displayed within 1 second.</li>
                            <li>Settings changes: Take effect immediately upon the next inference.</li>
                        </ul>
                    </Section>

                    <Section title="3. Model Version Management">
                        <ul className="list-disc pl-5 space-y-1 mt-2 text-slate-400">
                            <li>The system supports switching between RF-DETR, VLM, and LLM.</li>
                            <li>Model updates must be performed by an Admin.</li>
                            <li>Model loading takes 5–10 seconds; slower speed during the initial inference is a normal phenomenon.</li>
                        </ul>
                    </Section>

                    <Section title="4. User Roles">
                        <ul className="list-disc pl-5 space-y-1 mt-2 text-slate-400">
                            <li><strong>Operator:</strong> View device status and information.</li>
                            <li><strong>Engineer:</strong> Modify inspection parameters and image settings.</li>
                            <li><strong>Admin:</strong> Manage users, switch models, and control system settings.</li>
                        </ul>
                    </Section>

                    <Section title="5. Edge Device Health Check">
                        The system detects and prompts for the following conditions:
                        <ul className="list-disc pl-5 space-y-1 mt-2 text-slate-400">
                            <li>GPU Overheating ({'>'} 80°C)</li>
                            <li>VRAM consistently {'>'} 90%</li>
                            <li>CPU at full load ({'>'} 95%)</li>
                            <li>Device Offline for more than 3 minutes</li>
                        </ul>
                    </Section>

                    <Section title="6. Common Operations">
                        <ul className="list-disc pl-5 space-y-1 mt-2 text-slate-400">
                            <li>Adjusting inspection thresholds</li>
                            <li>Enabling/Disabling cropped image saving</li>
                            <li>Switching model versions</li>
                            <li>Modifying camera exposure, gain, and white balance</li>
                        </ul>
                    </Section>

                    <Section title="7. Important Notices">
                        <ul className="list-disc pl-5 space-y-1 mt-2 text-slate-400">
                            <li>Avoid simultaneous heavy inspection loads when switching models.</li>
                            <li>If a device is Offline, please check the network, power supply, or restart the Edge device.</li>
                        </ul>
                    </Section>
                </div>
            </div>
        </div>
    );
};

// --- Helper Components ---

const InfoRow = ({ label, value, small }: { label: string, value: string, small?: boolean }) => (
    <div className="flex justify-between items-center w-full">
        <span className="text-slate-400 text-sm font-medium">{label}:</span>
        <span className={`text-slate-200 font-medium ${small ? 'text-xs' : 'text-sm'}`}>{value}</span>
    </div>
);

const ControlRow = ({ icon, label, value, locked }: { icon: any, label: string, value: string, locked?: boolean }) => (
    <div className="flex items-center justify-between bg-slate-900/50 p-1 rounded-full border border-slate-700">
        <div className="bg-black text-white px-4 py-2 rounded-full text-xs font-bold flex items-center gap-2 min-w-[140px]">
            {icon}
            {label}
        </div>
        <div className="flex-1 flex justify-end px-4 items-center gap-2">
            <span className="text-slate-300 text-sm font-medium">{value}</span>
            {locked ? <Lock className="w-3 h-3 text-slate-500" /> : <ChevronDown className="w-3 h-3 text-slate-400" />}
        </div>
    </div>
);

const Section = ({ title, children }: { title: string, children: React.ReactNode }) => (
    <div>
        <h3 className="text-slate-200 font-bold mb-2 text-base">{title}</h3>
        <div className="text-slate-400 pl-2">{children}</div>
    </div>
);

export default SystemManagement;