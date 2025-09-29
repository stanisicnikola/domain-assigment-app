import { z } from "zod";

export const domainSchema = z.string().refine(
  (val) => {
    const domainRegex =
      /^(?!:\/\/)([a-zA-Z0-9-_]+\.)*[a-zA-Z0-9][a-zA-Z0-9-_]+\.[a-zA-Z]{2,11}?$/;
    return domainRegex.test(val);
  },
  { message: "Invalid domain format. Domain should be in format: example.com" }
);
