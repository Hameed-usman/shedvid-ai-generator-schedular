import { Check } from "lucide-react";
import { cn } from "@/lib/utils";

interface CreationStepperProps {
    activeStep: number;
}

export default function CreationStepper({ activeStep }: CreationStepperProps) {
    const steps = [
        { number: 1, label: "Niche" },
        { number: 2, label: "Voice" },
        { number: 3, label: "Music" },
        { number: 4, label: "Visuals" },
        { number: 4, label: "Visuals" },
        { number: 5, label: "Captions" },
        { number: 6, label: "Details" },
    ];

    return (
        <div className="w-full mb-10">
            <div className="flex justify-between items-center relative">
                {/* Progress Line Background */}
                <div className="absolute top-1/2 left-0 w-full h-1 bg-slate-800 -z-10 transform -translate-y-1/2 rounded-full" />

                {/* Active Progress Line */}
                <div
                    className="absolute top-1/2 left-0 h-1 bg-indigo-500 -z-10 transform -translate-y-1/2 rounded-full transition-all duration-500 ease-in-out"
                    style={{ width: `${((activeStep - 1) / (steps.length - 1)) * 100}%` }}
                />

                {steps.map((step) => {
                    const isCompleted = activeStep > step.number;
                    const isActive = activeStep === step.number;

                    return (
                        <div key={step.number} className="flex flex-col items-center group">
                            <div
                                className={cn(
                                    "w-10 h-10 rounded-full flex items-center justify-center border-2 transition-all duration-300 relative bg-slate-950",
                                    isActive ? "border-indigo-500 shadow-[0_0_15px_rgba(99,102,241,0.5)] scale-110" :
                                        isCompleted ? "border-emerald-500 bg-emerald-500 text-white" : "border-slate-700 text-slate-500"
                                )}
                            >
                                {isCompleted ? (
                                    <Check className="w-6 h-6 animate-in zoom-in duration-300" />
                                ) : (
                                    <span className={cn("font-bold text-sm", isActive && "text-indigo-400")}>{step.number}</span>
                                )}

                                {/* Pulse effect for active step */}
                                {isActive && (
                                    <div className="absolute inset-0 rounded-full bg-indigo-500/20 animate-ping" />
                                )}
                            </div>
                            <span className={cn(
                                "mt-2 text-xs font-medium transition-colors duration-300",
                                isActive ? "text-white" : isCompleted ? "text-emerald-400" : "text-slate-600"
                            )}>
                                {step.label}
                            </span>
                        </div>
                    );
                })}
            </div>
        </div>
    );
}
