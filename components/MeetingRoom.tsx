import { cn } from '@/lib/utils';
import { CallControls, CallingState, CallParticipantsList, CallStatsButton, PaginatedGridLayout, SpeakerLayout, useCallStateHooks } from '@stream-io/video-react-sdk';
import React, { useState } from 'react'
import { Button } from "@/components/ui/button"
import { DropdownMenu, DropdownMenuContent, DropdownMenuGroup, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { LayoutList, Users } from 'lucide-react';
import { useSearchParams } from 'next/navigation';
import EndCallButton from './EndCallButton';
import Loader from './Loader';

type CallLayoutType = 'grid' | 'speaker-left' | 'speaker-right';
const MeetingRoom = () => {
  const searchParams = useSearchParams();
  const isPersonalRoom = !!searchParams.get('personal');
  const [layout, setLayout] = useState<CallLayoutType>('speaker-left');
  const [partispant, setPartispant] = useState(false);
  const { useCallCallingState } = useCallStateHooks();
    // for more detail about types of CallingState see: https://getstream.io/video/docs/react/ui-cookbook/ringing-call/#incoming-call-panel
  const callingState = useCallCallingState();

  if (callingState !== CallingState.JOINED) return <Loader />;

  const CallLayout = () => {
    switch (layout) {
      case 'grid':
      return <PaginatedGridLayout/>
        case 'speaker-right':
        return <SpeakerLayout participantsBarPosition="left"/>
        default:
        return <SpeakerLayout participantsBarPosition="right"/>
        break;
    }
  }
  return (
    <section className="relative h-screen w-full overflow-hidden pt-4 text-white">
      <div className="relative flex size-full items-center justify-center">
        <div className="flex size-full max-w-[1000px] items-center">
            <CallLayout/>
        </div>
        <div className={cn('h-[cal(100vh-86px)] hidden', {'show-block': setPartispant })}>
            <CallParticipantsList onClose={() => setPartispant(false)}/>
        </div>
      </div>
      <div className="fixed bottom-0 flex w-full item-center justify-center gap-5 flex-wrap">
        <CallControls/>
        <DropdownMenu>
          <div className="flex items-center">
              <DropdownMenuTrigger className='cursor-pointer rounded-2xl bg-[#19232d] px-4 py-2 hover: bg-[#4c535b]'>
                <LayoutList size={20} className='text-white'/>
              </DropdownMenuTrigger>
          </div>
      <DropdownMenuContent className='border-dark-1 bg-dark text-white'>
        {['grid', 'speaker-left', 'speaker-right'].map((item, index) => [
          <div key={index}>
              <DropdownMenuItem>
                  {item}
              </DropdownMenuItem>
              <DropdownMenuSeparator className='border-dark-1'/>
          </div>
        ])}
      </DropdownMenuContent>
</DropdownMenu>
      <CallStatsButton/>
      <Button onClick={() => setPartispant((prev) => !prev)}>
        <div className="cursor-pointer rounded-2xl bg-[#19232d] px-4 py-2 hover: bg-[#4c535b]">
          <Users size={20} className='text-white'/>
        </div>
      </Button>
      {!isPersonalRoom && <EndCallButton/>}
      </div>
    </section>
  )
}

export default MeetingRoom