import { Button } from "@/components/ui/button";
import { ArrowLeft, ArrowRight } from "lucide-react";

interface CreationBottomBarProps {
    onNext: () => void;
    onBack?: () => void;
    nextDisabled?: boolean;
    nextLabel?: string;
    backVisible?: boolean;
}

export default function CreationBottomBar({
    onNext,
    onBack,
    nextDisabled = false,
    nextLabel = "Continue",
    backVisible = true,
}: CreationBottomBarProps) {
    return (
        <div className="flex justify-between items-center mt-10 pt-6 border-t border-slate-800">
            {backVisible && onBack ? (
                <Button
                    variant="ghost"
                    onClick={onBack}
                    className="text-slate-400 hover:text-white hover:bg-slate-800"
                >
                    <ArrowLeft className="mr-2 h-4 w-4" /> Back
                </Button>
            ) : (
                <div />
            )}
            <Button
                onClick={onNext}
                disabled={nextDisabled}
                className="bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-500 hover:to-violet-500 text-white min-w-[140px]"
            >
                {nextLabel} <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
        </div>
    );
}
