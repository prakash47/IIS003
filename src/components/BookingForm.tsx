"use client";

import { useActionState } from "react";
import { createBooking, BookingState } from "@/actions/appointment";

const initialState: BookingState = {
    success: false,
    message: "",
};

export default function BookingForm() {
    const [state, formAction, isPending] = useActionState(createBooking, initialState);

    return (
        <div className="card bg-base-100 shadow-2xl max-w-lg mx-auto border border-base-200">
            <div className="card-body p-8">
                <h2 className="card-title justify-center text-3xl mb-8 font-serif text-primary">Book Your Visit</h2>

                {state.success ? (
                    <div role="alert" className="alert alert-success">
                        <svg xmlns="http://www.w3.org/2000/svg" className="stroke-current shrink-0 h-6 w-6" fill="none" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                        <span>{state.message}</span>
                    </div>
                ) : (
                    <form action={formAction} className="space-y-6">
                        {state.message && !state.success && (
                            <div role="alert" className="alert alert-error text-sm py-2">
                                <span>{state.message}</span>
                            </div>
                        )}

                        <div className="form-control">
                            <label className="label cursor-pointer justify-start gap-2 mb-2">
                                <span className="label-text font-semibold text-base">Name</span>
                            </label>
                            <input name="name" type="text" placeholder="John Doe" className="input input-bordered w-full input-lg" required />
                            {state.errors?.name && <span className="text-error text-xs mt-1">{state.errors.name[0]}</span>}
                        </div>

                        <div className="form-control">
                            <label className="label cursor-pointer justify-start gap-2 mb-2">
                                <span className="label-text font-semibold text-base">Phone</span>
                            </label>
                            <input name="phone" type="tel" placeholder="(555) 123-4567" className="input input-bordered w-full input-lg" required />
                            {state.errors?.phone && <span className="text-error text-xs mt-1">{state.errors.phone[0]}</span>}
                        </div>

                        <div className="form-control">
                            <label className="label cursor-pointer justify-start gap-2 mb-2">
                                <span className="label-text font-semibold text-base">Service</span>
                            </label>
                            <select name="service" className="select select-bordered w-full select-lg" defaultValue="" required>
                                <option value="" disabled>Select a service</option>
                                <option value="Haircut">Classic Haircut ($30)</option>
                                <option value="Beard">Beard Trim ($20)</option>
                                <option value="Shave">Royal Shave ($35)</option>
                                <option value="Combo">Gentleman's Package ($55)</option>
                            </select>
                            {state.errors?.service && <span className="text-error text-xs mt-1">{state.errors.service[0]}</span>}
                        </div>

                        <div className="grid grid-cols-2 gap-6">
                            <div className="form-control">
                                <label className="label cursor-pointer justify-start gap-2 mb-2">
                                    <span className="label-text font-semibold text-base">Date</span>
                                </label>
                                <input name="preferredDate" type="date" className="input input-bordered w-full input-lg" required />
                                {state.errors?.preferredDate && <span className="text-error text-xs mt-1">{state.errors.preferredDate[0]}</span>}
                            </div>
                            <div className="form-control">
                                <label className="label cursor-pointer justify-start gap-2 mb-2">
                                    <span className="label-text font-semibold text-base">Time</span>
                                </label>
                                <input name="preferredTime" type="time" className="input input-bordered w-full input-lg" required />
                                {state.errors?.preferredTime && <span className="text-error text-xs mt-1">{state.errors.preferredTime[0]}</span>}
                            </div>
                        </div>

                        <div className="form-control mt-8">
                            <button className="btn btn-primary btn-lg w-full text-lg shadow-xl hover:shadow-2xl hover:scale-[1.02] transition-all" disabled={isPending}>
                                {isPending ? <span className="loading loading-spinner"></span> : "Confirm Booking"}
                            </button>
                        </div>
                    </form>
                )}
            </div>
        </div>
    );
}
