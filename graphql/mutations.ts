import { request, gql } from "graphql-request";

const HYGRAPH_ENDPOINT = "https://ap-south-1.cdn.hygraph.com/content/cml6qs41e01ql07w6bjlfunky/master";

export const createBooking = async (bookingData: any) => {
  const mutation = gql`
    mutation CreateBooking(
      $carName: String!,
      $pickUpLocation: String!,
      $pickUpDate: Date!,
      $dropOffDate: Date!,
      $pickUpTime: String!,
      $dropOffTime: String!,
      $contactNumber: String!,
      $carRefId: ID!
    ) {
      createBooking(data: {
        carName: $carName,
        pickUpLocation: $pickUpLocation,
        pickUpDate: $pickUpDate,
        dropOffDate: $dropOffDate,
        pickUpTime: $pickUpTime,
        dropOffTime: $dropOffTime,
        contactNumber: $contactNumber,
        carRef: { connect: { id: $carRefId } }
      }) {
        id
        carName
      }
    }
  `;

  const result = await request(HYGRAPH_ENDPOINT, mutation, bookingData);
  return result;
};
