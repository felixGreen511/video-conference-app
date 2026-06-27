"use server"

import { currentUser } from "@clerk/nextjs/server";
import { StreamClient } from "@stream-io/node-sdk";

const apiKey = process.env.NEXT_PUBLIC_STREAM_API_KEY;
const apiSecret = process.env.STREAM_API_SECTET_KEY;

export const tokenProvider = async () => {
    const user = await currentUser();
    if(!user) throw new Error('User is not Logged In...');
    if(!apiKey) throw new Error('No API KEY Found');
    if(!apiSecret) throw new Error('No API SECRET Found');

    const streamClient = new StreamClient(apiKey, apiSecret);
    const exp = Math.round(new Date().getTime() / 1000) + (60 * 60); // Token valid for 1 hour
    const issued = Math.floor(Date.now() / 1000) - 60; // Issued 1 minute ago to account for clock skew
    const token = streamClient.createToken(user.id, exp, issued);
    return token;
}