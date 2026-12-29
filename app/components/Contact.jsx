'use client';

import Image from 'next/image';
import { assets } from '@/assets/assets'
import React, { useState, useEffect } from 'react'
import emailjs from '@emailjs/browser';

const Contact = () => {

    const [result, setResult] = useState("");

    useEffect(() => {
        emailjs.init("s5O64YEgOYt_XEJH-");
    }, []);

    const onSubmit = async (event) => {
        event.preventDefault();
        setResult("Sending....");

        try {
            const userName = event.target.name.value;
            const userEmail = event.target.email.value;
            const userMessage = event.target.message.value;

            const formData = {
                to_email: "thanhtanphan011022@gmail.com",
                from_name: userName,
                from_email: userEmail,
                message: userMessage,
                source: "Portfolio",
                email_subject: `[Portfolio] Message from ${userName} (${userEmail})`
            };

            const response = await emailjs.send(
                "service_fmx67j2",
                "template_cr9b1xl",
                formData
            );

            if (response.status === 200) {
                setResult("✓ Message sent successfully!");
                event.target.reset();
                setTimeout(() => setResult(""), 5000);
            }
        } catch (error) {
            console.error("Error:", error);
            setResult("❌ Failed to send message. Please try again.");
        }
    };

    return (
        <div
            id='contact' className='w-full px-[6%] lg:px-[12%] py-10 scroll-mt-20 bg-[url("/footer-bg-color.png")] bg-no-repeat bg-center bg-[length:90%_auto] dark:bg-none '>
            <h4
                className='text-center mb-2 text-lg font-Ovo'>
                Connect with me
            </h4>
            <h2
                className='text-center text-4xl sm:text-5xl'>
                Get in touch
            </h2>

            <p
                className='text-center max-w-2xl mx-auto mt-5 mb-12 font-Ovo'>
                I'd love to hear from you! If you have any question, comments, or feedback, please use the form below.
            </p>
            <form
                onSubmit={onSubmit} className='max-w-2xl mx-auto'>
                <div className='grid grid-cols-auto gap-6 mt-10 mb-8'>

                    <input
                        name='name' type="text" placeholder='Enter your name' required className='flex-1 p-3 outline-none border-[0.5px] border-gray-400 rounded-md bg-white dark:bg-darkHover/30 dark:border-white/90' />

                    <input
                        name='email' type="text" placeholder='Enter your email' required className='flex-1 p-3 outline-none border-[0.5px] border-gray-400 rounded-md bg-white dark:bg-darkHover/30 dark:border-white/90' />
                </div>
                <textarea
                    name='message' rows={6} placeholder='Enter your message' required className='w-full p-4 outline-none border-[0.5px] border-gray-400 rounded-md bg-white mb-6 dark:bg-darkHover/30 dark:border-white/90' >

                </textarea>
                <button
                    type='submit' className='py-3 px-8 w-max flex items-center justify-between gap-2 bg-black/80 text-white rounded-full mx-auto hover:bg-black duration-500 dark:bg-transparent dark:border-[0.5px] dark:hover:bg-darkHover'>
                    Submit now <Image src={assets.right_arrow_white} alt='' className='w-4' />
                </button>

                <p className='text-center mt-4 text-sm'>
                    {result}
                </p>
            </form>
        </div>
    )
}

export default Contact
