"use client";

import { useState, useCallback } from 'react';

export default function SemiconductorParameterPage() {
    const [formData, setFormData] = useState({
        projectName: '',
        device: '',
        idlin: '',
        idsat: '',
        vgs: '',
        vds: '',
    });

    const [measurementFiles, setMeasurementFiles] = useState<File[]>([]);
    const [modelCardFiles, setModelCardFiles] = useState<File[]>([]);
    const [isDraggingMeasurement, setIsDraggingMeasurement] = useState(false);
    const [isDraggingModel, setIsDraggingModel] = useState(false);

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>, setFiles: React.Dispatch<React.SetStateAction<File[]>>) => {
        if (e.target.files) {
            setFiles(prev => [...prev, ...Array.from(e.target.files!)]);
        }
    };

    const removeFile = (index: number, setFiles: React.Dispatch<React.SetStateAction<File[]>>) => {
        setFiles(prev => prev.filter((_, i) => i !== index));
    };

    const onDragOver = (e: React.DragEvent, setIsDragging: (v: boolean) => void) => {
        e.preventDefault();
        setIsDragging(true);
    };

    const onDragLeave = (e: React.DragEvent, setIsDragging: (v: boolean) => void) => {
        e.preventDefault();
        setIsDragging(false);
    };

    const onDrop = (e: React.DragEvent, setFiles: React.Dispatch<React.SetStateAction<File[]>>, setIsDragging: (v: boolean) => void) => {
        e.preventDefault();
        setIsDragging(false);
        if (e.dataTransfer.files) {
            setFiles(prev => [...prev, ...Array.from(e.dataTransfer.files)]);
        }
    };

    const onSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        console.log('Submitting Form:', { formData, measurementFiles, modelCardFiles });

        try {
            const data = new FormData();
            Object.entries(formData).forEach(([key, value]) => data.append(key, value));
            measurementFiles.forEach(file => data.append('measurementFiles', file));
            modelCardFiles.forEach(file => data.append('modelCardFiles', file));

            const res = await fetch('/api/upload', {
                method: 'POST',
                body: data
            });

            if (!res.ok) {
                console.error("Upload failed", await res.text());
            } else {
                console.log("Upload success");
            }

        } catch (err) {
            console.error("Error submitting", err);
        }
    };

    return (
        <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950 text-zinc-900 dark:text-zinc-100 font-sans selection:bg-indigo-500/30">
            <div className="absolute inset-0 -z-10 h-full w-full bg-white dark:bg-black bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] dark:bg-[radial-gradient(#333_1px,transparent_1px)] [background-size:16px_16px]"></div>

            <main className="container mx-auto px-4 py-16 max-w-5xl">
                <div className="mb-12 text-center">
                    <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 bg-clip-text text-transparent pb-2">
                        Semiconductor Parameters
                    </h1>
                    <p className="mt-4 text-lg text-zinc-600 dark:text-zinc-400 max-w-2xl mx-auto">
                        Manage device specifications, input critical parameters, and upload measurement data efficiently.
                    </p>
                </div>

                <form onSubmit={onSubmit} className="space-y-10">
                    {/* Card: Parameters */}
                    <div className="bg-white/50 dark:bg-zinc-900/50 backdrop-blur-xl border border-zinc-200 dark:border-zinc-800 rounded-2xl p-8 shadow-sm transition-all hover:shadow-md">
                        <h2 className="text-2xl font-semibold mb-6 flex items-center gap-2">
                            <span className="w-1 h-6 bg-indigo-500 rounded-full"></span>
                            Device Configuration
                        </h2>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <InputField
                                label="Project Name"
                                name="projectName"
                                value={formData.projectName}
                                onChange={handleInputChange}
                                placeholder="e.g., Alpha-Gen1"
                            />
                            <InputField
                                label="Device"
                                name="device"
                                value={formData.device}
                                onChange={handleInputChange}
                                placeholder="e.g., NMOS-28nm"
                            />
                            <InputField
                                label={<span>I<sub>dlin</sub> (Linear Drain Current)</span>}
                                name="idlin"
                                value={formData.idlin}
                                onChange={handleInputChange}
                                placeholder="e.g., 1.5 mA"
                            />
                            <InputField
                                label={<span>I<sub>dsat</sub> (Saturation Drain Current)</span>}
                                name="idsat"
                                value={formData.idsat}
                                onChange={handleInputChange}
                                placeholder="e.g., 4.2 mA"
                            />
                            <InputField
                                label={<span>V<sub>gs</sub> (Gate-to-Source Voltage)</span>}
                                name="vgs"
                                value={formData.vgs}
                                onChange={handleInputChange}
                                placeholder="e.g., 0.8 V"
                            />
                            <InputField
                                label={<span>V<sub>ds</sub> (Drain-to-Source Voltage)</span>}
                                name="vds"
                                value={formData.vds}
                                onChange={handleInputChange}
                                placeholder="e.g., 1.2 V"
                            />
                        </div>
                    </div>

                    {/* Card: File Uploads */}
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                        <UploadZone
                            title="Measurement Data Files"
                            description="Upload raw measurement outputs (.csv, .dat)"
                            files={measurementFiles}
                            setFiles={setMeasurementFiles}
                            isDragging={isDraggingMeasurement}
                            setIsDragging={setIsDraggingMeasurement}
                            onDragOver={onDragOver}
                            onDragLeave={onDragLeave}
                            onDrop={onDrop}
                            removeFile={removeFile}
                            inputId="measurement-upload"
                        />
                        <UploadZone
                            title="Initial Model Card Files"
                            description="Upload SPICE model cards or initial parameters"
                            files={modelCardFiles}
                            setFiles={setModelCardFiles}
                            isDragging={isDraggingModel}
                            setIsDragging={setIsDraggingModel}
                            onDragOver={onDragOver}
                            onDragLeave={onDragLeave}
                            onDrop={onDrop}
                            removeFile={removeFile}
                            inputId="model-upload"
                        />
                    </div>

                    <div className="flex justify-end pt-6">
                        <button
                            type="submit"
                            className="group relative inline-flex h-12 items-center justify-center overflow-hidden rounded-full bg-zinc-900 dark:bg-white px-8 font-medium text-white dark:text-zinc-900 shadow-lg transition-all hover:bg-zinc-800 dark:hover:bg-zinc-200 hover:scale-[1.02] focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 dark:focus:ring-offset-zinc-900"
                        >
                            <span className="mr-2">Process Data</span>
                            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-4 h-4 transition-transform group-hover:translate-x-1">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3" />
                            </svg>
                        </button>
                    </div>
                </form>
            </main>
        </div>
    );
}

// Sub-components for cleaner code

function InputField({ label, name, value, onChange, placeholder }: {
    label: React.ReactNode,
    name: string,
    value: string,
    onChange: (e: React.ChangeEvent<HTMLInputElement>) => void,
    placeholder?: string
}) {
    return (
        <div className="group">
            <label htmlFor={name} className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-1.5 transition-colors group-focus-within:text-indigo-500">
                {label}
            </label>
            <input
                type="text"
                name={name}
                id={name}
                value={value}
                onChange={onChange}
                placeholder={placeholder}
                className="block w-full rounded-xl border border-zinc-300 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800/50 px-4 py-2.5 text-zinc-900 dark:text-zinc-100 placeholder-zinc-400 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 focus:outline-none transition-all"
            />
        </div>
    )
}

function UploadZone({ title, description, files, setFiles, isDragging, setIsDragging, onDragOver, onDragLeave, onDrop, removeFile, inputId }: any) {
    return (
        <div className="bg-white/50 dark:bg-zinc-900/50 backdrop-blur-xl border border-zinc-200 dark:border-zinc-800 rounded-2xl p-8 shadow-sm flex flex-col h-full transition-all hover:shadow-md">
            <h3 className="text-lg font-semibold mb-1 text-zinc-900 dark:text-zinc-100">{title}</h3>
            <p className="text-sm text-zinc-500 dark:text-zinc-400 mb-6">{description}</p>

            <div
                className={`flex-1 min-h-[160px] border-2 border-dashed rounded-xl flex flex-col items-center justify-center p-6 text-center transition-all cursor-pointer relative overflow-hidden
                    ${isDragging
                        ? 'border-indigo-500 bg-indigo-50/10 dark:bg-indigo-500/10 scale-[1.01]'
                        : 'border-zinc-300 dark:border-zinc-700 hover:border-zinc-400 dark:hover:border-zinc-600 hover:bg-zinc-50/50 dark:hover:bg-zinc-800/30'
                    }`}
                onDragOver={(e) => onDragOver(e, setIsDragging)}
                onDragLeave={(e) => onDragLeave(e, setIsDragging)}
                onDrop={(e) => onDrop(e, setFiles, setIsDragging)}
            >
                <input
                    type="file"
                    id={inputId}
                    multiple
                    className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                    onChange={(e) => {
                        if (e.target.files) {
                            setFiles((prev: any) => [...prev, ...Array.from(e.target.files!)]);
                            e.target.value = ''; // reset so same file can be selected again if needed
                        }
                    }}
                />

                <div className="pointer-events-none">
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={`w-10 h-10 mx-auto mb-3 transition-colors ${isDragging ? 'text-indigo-500' : 'text-zinc-400'}`}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M12 16.5V9.75m0 0 3 3m-3-3-3 3M6.75 19.5a4.5 4.5 0 0 1-1.41-8.775 5.25 5.25 0 0 1 10.233-2.33 3 3 0 0 1 3.758 3.848A3.752 3.752 0 0 1 18 19.5H6.75Z" />
                    </svg>
                    <p className="text-sm font-medium text-zinc-700 dark:text-zinc-300">
                        <span className="text-indigo-500">Click to upload</span> or drag and drop
                    </p>
                    <p className="text-xs text-zinc-500 mt-1">Supports multiple files</p>
                </div>
            </div>

            {/* File List */}
            {files.length > 0 && (
                <div className="mt-6 space-y-2 max-h-40 overflow-y-auto custom-scrollbar">
                    {files.map((file: File, idx: number) => (
                        <div key={idx} className="flex items-center justify-between p-3 bg-zinc-100 dark:bg-zinc-800 rounded-lg text-sm group">
                            <div className="flex items-center gap-3 overflow-hidden">
                                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-5 h-5 text-indigo-500 flex-shrink-0">
                                    <path fillRule="evenodd" d="M4.5 2A1.5 1.5 0 0 0 3 3.5v13A1.5 1.5 0 0 0 4.5 18h11a1.5 1.5 0 0 0 1.5-1.5V6.207a1.5 1.5 0 0 0-.44-1.06l-4.707-4.707a1.5 1.5 0 0 0-1.06-.44H4.5Zm9 3.5v2.25a.75.75 0 0 1-.75.75H10.5a.75.75 0 0 1 0-1.5h1.75V5h2.25Z" clipRule="evenodd" />
                                </svg>
                                <span className="truncate text-zinc-700 dark:text-zinc-300 font-medium">{file.name}</span>
                                <span className="text-zinc-400 text-xs flex-shrink-0">({(file.size / 1024).toFixed(1)} KB)</span>
                            </div>
                            <button
                                onClick={() => removeFile(idx, setFiles)}
                                className="p-1 hover:bg-zinc-200 dark:hover:bg-zinc-700 rounded-md transition-colors text-zinc-400 hover:text-red-500"
                            >
                                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-4 h-4">
                                    <path d="M6.28 5.22a.75.75 0 0 0-1.06 1.06L8.94 10l-3.72 3.72a.75.75 0 1 0 1.06 1.06L10 11.06l3.72 3.72a.75.75 0 1 0 1.06-1.06L11.06 10l3.72-3.72a.75.75 0 0 0-1.06-1.06L10 8.94 6.28 5.22Z" />
                                </svg>
                            </button>
                        </div>
                    ))}
                </div>
            )}
        </div>
    )
}
