import request, { gql } from "graphql-request";

export const getCarsList = async () => {
  const query = gql`
    query CarLists {
      carLists {
        id
        name
        price
        carAvg
        carType
        carBrand
        image {
          url
        }
            carLocation { locationName }
      }
    }
  `;

  const result = await request(
    "https://ap-south-1.cdn.hygraph.com/content/cml6qs41e01ql07w6bjlfunky/master", // ✅ correct endpoint
    query
  );

  return result;
};
