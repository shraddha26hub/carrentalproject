import { NextRequest, NextResponse } from "next/server";
import { request, gql } from "graphql-request";

const HYGRAPH_ENDPOINT =
  "https://ap-south-1.cdn.hygraph.com/content/cml6qs41e01ql07w6bjlfunky/master";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const {
      carName,
      pickUpLocation,
      pickUpDate,
      dropOffDate,
      pickUpTime,
      dropOffTime,
      contactNumber,
      carRefId,
    } = body;

    const CREATE_BOOKING_MUTATION = gql`
      mutation CreateBooking(
        $carName: String!
        $pickUpLocation: String!
        $pickUpDate: Date!
        $dropOffDate: Date!
        $pickUpTime: String!
        $dropOffTime: String!
        $contactNumber: String!
        $carRefId: ID!
      ) {
        createBooking(
          data: {
            carName: $carName
            pickUpLocation: $pickUpLocation
            pickUpDate: $pickUpDate
            dropOffDate: $dropOffDate
            pickUpTime: $pickUpTime
            dropOffTime: $dropOffTime
            contactNumber: $contactNumber
            carRef: { connect: { id: $carRefId } }
          }
        ) {
          id
          carName
        }
      }
    `;

    const result = await request(HYGRAPH_ENDPOINT, CREATE_BOOKING_MUTATION, {
      carName,
      pickUpLocation,
      pickUpDate,
      dropOffDate,
      pickUpTime,
      dropOffTime,
      contactNumber,
      carRefId,
    }, {
      Authorization: `Bearer ${process.env.HYGRAPH_TOKEN}`,
    });

    return NextResponse.json(result);
  } catch (error: any) {
    console.error("Failed to submit booking:", error.response || error);
    return NextResponse.json(
      { error: error.message || error },
      { status: 500 }
    );
  }
}
