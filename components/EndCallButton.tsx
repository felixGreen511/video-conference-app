"use client"
import { useCall, useCallStateHooks } from '@stream-io/video-react-sdk'
import React from 'react'
import { Button } from './ui/button';
import { useRouter } from 'next/navigation';

const EndCallButton = () => {
    //Redirect to the Home Page
    const router = useRouter();
    //Get the current user call
    const call = useCall();
    //use the partispant call
    const { useLocalParticipant } = useCallStateHooks();
    const localPartispant = useLocalParticipant;
    const meetingOwner = localPartispant && call?.state.createdBy && localPartispant.name === call.state.createdBy.id;
    if(!meetingOwner) return null;

  return (
    <Button onClick={async () => { await call.endCall(); router.push('/')}} className='bg-red-500'>
        End All Calls
    </Button>
  )
}

export default EndCallButton