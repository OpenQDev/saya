import { Type } from "@google/genai";

export const return_result_array= {
  name: "return_result_array",
  description: "Returns the response from the sql query, where each item is an object with dynamic string keys and string values. Use this when the user's request can be directly fulfilled by providing a list of generic structured data.",
  parameters: {
      type: Type.OBJECT,
      properties: {
        sqlQueryUsed: {
          type: Type.STRING,
          description: "The sql query used to get the result",
        },
          items: { // You'll still need a named property for the array itself
              type: Type.ARRAY,
              items: { // Each item in the array
                  type: Type.OBJECT, // Each item is an object
                  // This is the key part:
                  properties: {
                      "*": {
                          type: Type.STRING
                      }
                  }
                  // You can optionally add "patternProperties" here if you have
                  // any patterns for the dynamic keys (e.g., "^[a-zA-Z_]+$")
                  // but for truly unknown keys, additionalProperties is sufficient.
                  // If you wanted to *disallow* any other properties beyond what's
                  // matched by 'properties' or 'patternProperties', you'd set
                  // additionalProperties: false. But here we *want* dynamic keys.
              }
          }
      },
      required: ["items", "sqlQueryUsed"] // The array itself is required
  }
}
 export const getInfoAboutAnyPotentialGithubData = {
    name: "getInfoAboutAnyPotentialGithubData",
    description: "Get information about any potential github data semds a sql query that doesn't have any arugments (you must embed anything that would be an argument)",
    parameters: {
      type: Type.OBJECT,
      properties: {
        sqlQuery: {
          type: Type.STRING,
          description:
            "The SQL query to execute on the gitguru postgres database to learn about the github data",
        },
      },
      required: [ "sqlQuery"],
    },
  }

  // You could add another tool here, for example:
  // getWeather: { ... }
