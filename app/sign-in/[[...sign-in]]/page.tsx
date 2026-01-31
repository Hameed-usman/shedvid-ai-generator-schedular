import { SignIn } from "@clerk/nextjs";

export default function SignInPage() {
    return (
        <div className="flex items-center justify-center min-h-screen bg-[#030014]">
            <SignIn
                appearance={{
                    elements: {
                        formButtonPrimary: 'bg-purple-600 hover:bg-purple-700 text-sm normal-case',
                        card: 'bg-[#1a1a2e] border border-white/10',
                        headerTitle: 'text-white',
                        headerSubtitle: 'text-gray-400',
                        socialButtonsBlockButton: 'bg-white/5 border-white/10 text-white hover:bg-white/10',
                        socialButtonsBlockButtonText: 'text-white',
                        dividerLine: 'bg-white/10',
                        dividerText: 'text-gray-400',
                        formFieldLabel: 'text-gray-300',
                        formFieldInput: 'bg-black/50 border-white/10 text-white',
                        footerActionText: 'text-gray-400',
                        footerActionLink: 'text-purple-400 hover:text-purple-300'
                    }
                }}
                routing="path"
                path="/sign-in"
            />
        </div>
    );
}
