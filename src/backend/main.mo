import Time "mo:core/Time";
import List "mo:core/List";
import Runtime "mo:core/Runtime";

actor {
  let bookingRequests = List.empty<BookingRequest>();
  let dayInNanos : Int = 86_400_000_000_000;

  type BookingRequest = {
    name : Text;
    contactInfo : Text;
    preferredDateTime : Time.Time;
    roomType : Text;
    additionalRequests : Text;
    submissionTime : Time.Time;
  };

  public shared ({ caller }) func submitBookingRequest(
    name : Text,
    contactInfo : Text,
    preferredDateTime : Time.Time,
    roomType : Text,
    additionalRequests : Text,
  ) : async () {
    let currentTime = Time.now();
    if (preferredDateTime < currentTime + dayInNanos) {
      Runtime.trap(
        "Preferred booking time must be at least 24 hours from now. Cannot submit booking."
      );
    };

    let newRequest : BookingRequest = {
      name;
      contactInfo;
      preferredDateTime;
      roomType;
      additionalRequests;
      submissionTime = currentTime;
    };

    bookingRequests.add(newRequest);
  };

  public query ({ caller }) func getAllBookings() : async [BookingRequest] {
    bookingRequests.toArray();
  };
};
