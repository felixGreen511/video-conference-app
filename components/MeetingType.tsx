"use client"
import Image from 'next/image'
import React, { useState } from 'react'
import HomeCard from './HomeCard'
import { useRouter } from 'next/navigation'
import MeetingModal from './MeetingModal'
import { useUser } from '@clerk/nextjs'
import { Call, useStreamVideoClient } from '@stream-io/video-react-sdk'
import { toast } from 'sonner'
import { Textarea } from './ui/textarea';
import ReactDatePicker from 'react-datepicker';


const MeetingType = () => {
    const router = useRouter();
    const [values, setValues ] = useState({
        dateTime: new Date(),
        description: '',
        link: ''
    });
    //Call Details
    const [callDetails, setCallDetails] = useState<Call>()
    const [meetingState, setMeetingState] = useState<'isScheduleMeeting' | 'isJoiningMeeting' | 'isInstantMeeting' | undefined>()
    //Get Active User
    const { user } = useUser();
    const client = useStreamVideoClient();
    const createMeeting = async () => {
    if(!user || !client) return;
    try {
        if(!values.dateTime){
            toast.warning('Please Select a Valid Date and Time for the Meeting');
            return;
        } 
        const id = crypto.randomUUID();
        const call = client.call('default', id)
        if(!call) throw new Error('Failed to Establish a Call')
            //Time when the Meeting Started
        const startMeeting = values.dateTime.toISOString() || new Date(Date.now()).toISOString();
        //Decription of the Meeting
        const description = values.description || 'Instant Meeting'; 
        await call.getOrCreate({
            data: {
                starts_at: startMeeting,
                custom: {
                    description
                }
            }
        });
        setCallDetails(call);
        if(!values.description){
            router.push(`/meeting/${call.id}`)
        }
        toast.success('Meeting Created Successfully. Joining Now...');
    } catch (error) {
        console.log('Error Creating a Call', error);
        toast.error('Failed to Create a Meeting. Please Try Again.')
    }
}
const meetingLink = `${process.env.NEXT_PUBLIC_BASE_URL}/meeting/${callDetails?.id}`;

  return (
    <section className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-4">
        <HomeCard
            img="/icons/add-meeting.svg"
            title="New Meeting"
            description="Start an instant Meeting"
            handleClick={() => setMeetingState('isInstantMeeting')}
            className="bg-purple-1"
        />
        <HomeCard
            img="/icons/schedule.svg"
            title="Schedule a Meeting"
            description="Plan a Meeting"
            handleClick={() => setMeetingState('isScheduleMeeting')}
            className="bg-orange-1"
        />
        <HomeCard
            img="/icons/recordings.svg"
            title="View Your Recordings"
            description="Check out your recordings"
            handleClick={() => router.push('/recordings')}
            className="bg-blue-1"
        />
        <HomeCard
            img="/icons/join-meeting.svg"
            title="Join Meeting"
            description="Start an instant Meeting"
            handleClick={() => setMeetingState('isJoiningMeeting')}
            className="bg-green-700"
        />
        {!callDetails ? (
            <MeetingModal
            isOpen={meetingState === 'isScheduleMeeting'}
            onClose={() => setMeetingState(undefined)}
            title="Create a VIdeo Meeting"
            handleClick={createMeeting}
        >
            <div className="flex flex-col gap-2 3">
                <label className='text-base text-normal laoding-[22px] text-sky-2'>Describe your Meeting</label>
                <Textarea className='border-none bg-dark-3 focus-visible:ring-0 focus-visible:ring-offset-0' 
                onChange={(e) => {
                    setValues({...values, description: e.target.value})
                }}/>
            </div>
            <div className="flex w-full flex-col gap-2.5">
                <label htmlFor="" className="text-base text-normal leading-[22px] text-sky-2">Select Date and Time of Meeting</label>
                <ReactDatePicker selected={values.dateTime} onChange={(date: any) => setValues({...values, dateTime: date!})} 
                showTimeSelect timeFormat="HH:mm" timeIntervals={15} timeCaption="time" dateFormat="MMM d, yyyy h:mm aa"
                className="w-full rounded bg-dark-3 p-2 focus:outline-none"
                />
            </div>
        </MeetingModal>
        ) : 
        <MeetingModal
            isOpen={meetingState === 'isScheduleMeeting'}
            onClose={() => setMeetingState(undefined)}
            title="Meeting Created"
            className="text-center"
            handleClick={() => {
                //navigator.clipboard.writeText(meetingLink)
                toast.info('Link copied')
            }}
            image='/icons/checked.svg'
            buttonIcon='icons/copy.svg'
            buttonText="Copy Meeting Link"
        />
        }
        <MeetingModal
            isOpen={meetingState === 'isInstantMeeting'}
            onClose={() => setMeetingState(undefined)}
            title="Start an Instant Meeting"
            className="text-center"
            buttonText="Start Meeting"
            handleClick={createMeeting}
        />
    </section>
  )
}

export default MeetingType