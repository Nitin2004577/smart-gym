"use client";
import React from 'react'
import { SignInButton, SignedOut, SignedIn } from '@clerk/nextjs';
import { SignOutButton } from '@clerk/nextjs';


const HomePage = () => {
  return (
    <div>
       HomePage  
       <SignedOut>
         <SignInButton />
      </SignedOut>  
      <SignedIn>
        <SignOutButton />
       
      </SignedIn>
        
    </div>
  );
};


export default HomePage;