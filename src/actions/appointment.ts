"use server";

import { z } from "zod";
// import { Resend } from "resend"; // Uncomment when key is available
import { after } from "next/server";

// Schema
const bookingSchema = z.object({
    name: z.string().min(2, "Name must be at least 2 characters"),
    phone: z.string().min(10, "Phone number is required"),
    service: z.string().min(1, "Please select a service"),
    preferredDate: z.string().date("Invalid date"),
    preferredTime: z.string().min(1, "Time is required"),
});

export type BookingState = {
    success: boolean;
    message: string;
    errors?: {
        [key: string]: string[];
    };
};

export async function createBooking(prevState: BookingState, formData: FormData): Promise<BookingState> {
    const rawData = {
        name: formData.get("name"),
        phone: formData.get("phone"),
        service: formData.get("service"),
        preferredDate: formData.get("preferredDate"),
        preferredTime: formData.get("preferredTime"),
    };

    const validatedFields = bookingSchema.safeParse(rawData);

    if (!validatedFields.success) {
        return {
            success: false,
            message: "Validation failed",
            errors: validatedFields.error.flatten().fieldErrors,
        };
    }

    // Logic: Send email via Resend
    // Using 'after' to keep response fast
    after(async () => {
        console.log("Sending email in background...", validatedFields.data);
        // const resend = new Resend(process.env.RESEND_API_KEY);
        // await resend.emails.send({ ... });
        await new Promise((resolve) => setTimeout(resolve, 500)); // Mock delay
        console.log("Email sent!");
    });

    return {
        success: true,
        message: "Appointment request received! We will confirm shortly.",
    };
}
