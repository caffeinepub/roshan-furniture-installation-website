import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface BookingRequest {
    contactInfo: string;
    additionalRequests: string;
    name: string;
    preferredDateTime: Time;
    submissionTime: Time;
    roomType: string;
}
export type Time = bigint;
export interface backendInterface {
    getAllBookings(): Promise<Array<BookingRequest>>;
    submitBookingRequest(name: string, contactInfo: string, preferredDateTime: Time, roomType: string, additionalRequests: string): Promise<void>;
}
