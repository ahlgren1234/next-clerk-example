"use client"

import { Show, SignInButton, SignUpButton, UserButton, useUser } from '@clerk/nextjs';
import React from 'react'

const Navbar = () => {
    const {user, isSignedIn} = useUser();

    return (
        <div className='p-5 border-b border-neutral-100 flex items-center gap-2 justify-between shadow-md'>
            <div className='text-xl font-bold text-neutral-800'>
                Clerk Authentication
            </div>
            <Show when="signed-out">
                <div className='flex items-center gap-2'>
                    <div className='border px-4 py-1 rounded-md cursor-pointer bg-black text-white hover:bg-neutral-800 transition'>
                        <SignInButton />
                    </div>
                    <div className='border px-4 py-1 rounded-md cursor-pointer border-neutral-900 hover:bg-neutral-100 text-neutral-800'>
                        <SignUpButton />
                    </div>
                </div>
            </Show>
            <Show when="signed-in">
                <div className='flex gap-2 items-center'>
                    <div>
                        { user?.fullName}
                    </div>
                    <UserButton
                        appearance={{
                            elements: {
                                avatarBox: {
                                    height: 36,
                                    width: 36,
                                }
                            }
                        }}
                    />
                </div>
                </Show>
        </div>
    )
}

export default Navbar