"use client"
import { DeviceSettings, useCall, VideoPreview } from '@stream-io/video-react-sdk'
import React, { useEffect, useState } from 'react'
import { toast } from 'sonner';
import { Button } from './ui/button';

const MeetingSetUp = ({ setIsSetUpComplete }: { setIsSetUpComplete: (value: boolean) => void}) => {
    const [isMicCamTogggleOn, setisMicCamTogggleOn] = useState(false);
    const call = useCall();
    if(!call) toast.warning('Call must be used within the Stream Component')
    useEffect(() => {
        if(isMicCamTogggleOn){
            call?.camera.disable();
            call?.microphone.disable();
        }else{
            call?.camera.enable();
            call?.microphone.enable();
        }
    }, [isMicCamTogggleOn, call?.camera, call?.microphone])
  return (
    <div className="flex h-screen w-full flex-col items-center justify-center gap-3 text-white">
        <h1 className="text-2xl font-bold">Set Up</h1>
        <VideoPreview/>
        <div className="flex h-16 items-center justify gap-3">
            <label htmlFor="toggle" className="flex items-center justify-center gap-2 font-medium">
            <input type='checkbox' checked={isMicCamTogggleOn} onChange={(e) => setisMicCamTogggleOn(e.target.checked)}/>
                Join with Microphone and Camera Off
            </label>
            <DeviceSettings/>
        </div>
        <Button onClick={() => {call?.join(); setIsSetUpComplete(true)}} className='rounded-md bg-green-700 px-4 py-2.5'>Join Meeting</Button>
    </div>
  )
}

export default MeetingSetUp