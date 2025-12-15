import BookingForm from "@/components/BookingForm";

export const metadata = {
    title: "Book Appointment - The Dapper Scissor",
};

export default function BookPage() {
    return (
        <div className="container mx-auto px-4">
            <div className="text-center mb-8">
                <h1 className="text-4xl font-bold font-serif mb-4">Book Your Appointment</h1>
                <p className="max-w-xl mx-auto text-gray-600">
                    Select your preferred time and service below. We'll send you a confirmation email shortly.
                </p>
            </div>
            <BookingForm />
        </div>
    );
}
