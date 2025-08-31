'use client';

import { authClient } from "@/lib/auth-client"

export default function SignInPage() {
    const handleLogin = async () => {
        await authClient.signIn.social({
            provider: 'spotify',
        })
    }
    return (
        <div>
            <button onClick={handleLogin}>
                Logar com spotify
            </button>
        </div>
    )
}